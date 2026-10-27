import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Rate limiting in-memory storage (Sliding window per IP)
interface RateLimitRecord {
    count: number;
    resetTime: number;
}
const rateLimitMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute window
const MAX_REQUESTS_PER_WINDOW = 5; // Max 5 submissions per minute

function isRateLimited(ip: string): boolean {
    const now = Date.now();

    // Clean up old entries periodically to prevent memory growth
    if (rateLimitMap.size > 1000) {
        for (const [key, value] of rateLimitMap.entries()) {
            if (value.resetTime < now) {
                rateLimitMap.delete(key);
            }
        }
    }

    const record = rateLimitMap.get(ip);
    if (!record || record.resetTime < now) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
        return false;
    }

    if (record.count >= MAX_REQUESTS_PER_WINDOW) {
        return true;
    }

    record.count += 1;
    return false;
}

// Helper to escape HTML characters in user input to prevent injection
function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Remove newlines and carriage returns to prevent SMTP header injection
function sanitizeHeader(str: string): string {
    return str.replace(/[\r\n\t]/g, " ").trim();
}

// Standard RFC-compliant email validation
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export async function POST(req: NextRequest) {
    try {
        // 1. IP Rate Limiting
        const forwarded = req.headers.get("x-forwarded-for");
        const clientIp = forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") || "unknown";

        if (isRateLimited(clientIp)) {
            console.warn(`[Contact API] Rate limit exceeded for IP: ${clientIp}`);
            return NextResponse.json(
                {
                    success: false,
                    error: "Too many submissions. Please wait a minute before trying again.",
                },
                { status: 429 }
            );
        }

        const body = await req.json();

        if (!body || typeof body !== "object") {
            return NextResponse.json(
                { success: false, error: "Invalid form submission." },
                { status: 400 }
            );
        }

        // 2. Spam Honeypot Check (bots automatically fill invisible inputs)
        if (body.website_url_hp || body._gotcha) {
            console.log(`[Contact API] Honeypot triggered by bot from IP: ${clientIp}`);
            // Return fake success to deceive spambots without sending email
            return NextResponse.json(
                { success: true, message: "Your message has been sent successfully." },
                { status: 200 }
            );
        }

        // 3. Normalize & Sanitize Input Fields
        const rawName = body.name || body.fullname || body.full_name || "Not provided";
        const rawEmail = body.officialemail || body.email || "";
        const rawPhone = body.phoneno || body.phone || body.contactnumber || "Not provided";
        const rawInstitution = body.institutionname || body.institution || body.school || "Not provided";
        const rawDesignation = body.designation || body.role || "Not provided";
        const rawInterest = body.iminterestedin || body.interestedin || body.interest || "Not specified";
        const rawMessage = body.message || body.comments || "No message provided";

        const name = sanitizeHeader(String(rawName)).slice(0, 100);
        const email = sanitizeHeader(String(rawEmail)).slice(0, 150);
        const phone = sanitizeHeader(String(rawPhone)).slice(0, 35);
        const institution = sanitizeHeader(String(rawInstitution)).slice(0, 150);
        const designation = sanitizeHeader(String(rawDesignation)).slice(0, 100);
        const interest = sanitizeHeader(String(rawInterest)).slice(0, 100);
        const message = String(rawMessage).slice(0, 3000);

        // 4. Strict Validation
        if (!email || !EMAIL_REGEX.test(email)) {
            return NextResponse.json(
                { success: false, error: "Please enter a valid official email address." },
                { status: 400 }
            );
        }

        if (!name || name === "Not provided" || name.trim().length < 2) {
            return NextResponse.json(
                { success: false, error: "Please provide your full name." },
                { status: 400 }
            );
        }

        // Phone Number Validation
        const phoneDigits = phone.replace(/\D/g, "");
        if (!phone || phone === "Not provided" || phone.trim() === "") {
            return NextResponse.json(
                { success: false, error: "Please enter your contact phone number." },
                { status: 400 }
            );
        }

        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            return NextResponse.json(
                { success: false, error: "Please enter a valid phone number with 10 to 15 digits." },
                { status: 400 }
            );
        }

        if (/^(\d)\1{9,}$/.test(phoneDigits)) {
            return NextResponse.json(
                { success: false, error: "Please enter a valid active phone number (repeated digits are not accepted)." },
                { status: 400 }
            );
        }

        if (!/^[+]?[0-9\s\-()]{10,25}$/.test(phone)) {
            return NextResponse.json(
                { success: false, error: "Phone number contains invalid characters." },
                { status: 400 }
            );
        }

        // 5. SMTP Configuration
        const host = process.env.SMTP_HOST || "smtp.gmail.com";
        const port = parseInt(process.env.SMTP_PORT || "465", 10);
        const secure = process.env.SMTP_SECURE === "true" || port === 465;
        const user = process.env.SMTP_USER || "info@schoolforschools.ai";
        const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
        const toEmail = process.env.SMTP_TO_EMAIL || "info@schoolforschools.ai";

        if (!user || !pass) {
            console.error("[Contact API] Server email configuration missing.");
            return NextResponse.json(
                { success: false, error: "Server email configuration is missing." },
                { status: 500 }
            );
        }

        const transporter = nodemailer.createTransport({
            host,
            port,
            secure,
            auth: {
                user,
                pass,
            },
        });

        // Collect any additional fields submitted by dynamic forms
        const knownKeys = new Set([
            "name", "fullname", "full_name",
            "officialemail", "email",
            "phoneno", "phone", "contactnumber",
            "institutionname", "institution", "school",
            "designation", "role",
            "iminterestedin", "interestedin", "interest",
            "message", "comments",
            "website_url_hp", "_gotcha"
        ]);

        const additionalFields = Object.entries(body)
            .filter(([k]) => !knownKeys.has(k.toLowerCase()))
            .map(([k, v]) => `<tr><td style="padding: 8px 12px; font-weight: 600; color: #555; text-transform: capitalize; border-bottom: 1px solid #eee;">${escapeHtml(sanitizeHeader(k))}</td><td style="padding: 8px 12px; color: #222; border-bottom: 1px solid #eee;">${escapeHtml(sanitizeHeader(String(v || "-")))}</td></tr>`)
            .join("");

        const submissionDate = new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "full",
            timeStyle: "short",
        });

        // 6. Admin Notification Email Template
        const adminHtmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Expert Consultation Inquiry</title>
</head>
<body style="margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f7f8; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08); border: 1px solid #eaeaea;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #F48120 0%, #e06d0b 100%); padding: 24px 28px; text-align: left;">
            <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: -0.3px;">
                School For Schools
            </h1>
            <p style="margin: 6px 0 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">
                New "Connect With Our Expert" Form Submission
            </p>
        </div>

        <!-- Body -->
        <div style="padding: 28px;">
            <p style="margin-top: 0; font-size: 15px; color: #555; line-height: 1.5;">
                You have received a new consultation request submitted from the website contact page.
            </p>

            <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
                <tbody>
                    <tr style="background-color: #fafafa;">
                        <td style="padding: 10px 14px; font-weight: 600; color: #555; width: 35%; border-bottom: 1px solid #eee;">Name</td>
                        <td style="padding: 10px 14px; color: #111; font-weight: 600; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 14px; font-weight: 600; color: #555; border-bottom: 1px solid #eee;">Official Email</td>
                        <td style="padding: 10px 14px; color: #111; border-bottom: 1px solid #eee;">
                            <a href="mailto:${escapeHtml(email)}" style="color: #F48120; text-decoration: none;">${escapeHtml(email)}</a>
                        </td>
                    </tr>
                    <tr style="background-color: #fafafa;">
                        <td style="padding: 10px 14px; font-weight: 600; color: #555; border-bottom: 1px solid #eee;">Phone Number</td>
                        <td style="padding: 10px 14px; color: #111; border-bottom: 1px solid #eee;">
                            <a href="tel:${escapeHtml(phone)}" style="color: #333; text-decoration: none;">${escapeHtml(phone)}</a>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 14px; font-weight: 600; color: #555; border-bottom: 1px solid #eee;">Institution Name</td>
                        <td style="padding: 10px 14px; color: #111; border-bottom: 1px solid #eee;">${escapeHtml(institution)}</td>
                    </tr>
                    <tr style="background-color: #fafafa;">
                        <td style="padding: 10px 14px; font-weight: 600; color: #555; border-bottom: 1px solid #eee;">Designation</td>
                        <td style="padding: 10px 14px; color: #111; border-bottom: 1px solid #eee;">${escapeHtml(designation)}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 14px; font-weight: 600; color: #555; border-bottom: 1px solid #eee;">Interested In</td>
                        <td style="padding: 10px 14px; color: #111; border-bottom: 1px solid #eee;">
                            <span style="background-color: #FFF2E8; color: #D46B08; padding: 3px 8px; border-radius: 4px; font-weight: 600; font-size: 12px; display: inline-block;">
                                ${escapeHtml(interest)}
                            </span>
                        </td>
                    </tr>
                    ${additionalFields}
                </tbody>
            </table>

            <!-- Message Block -->
            <div style="margin-top: 24px; padding: 16px; background-color: #F8F9FA; border-left: 4px solid #F48120; border-radius: 4px;">
                <h3 style="margin: 0 0 8px 0; font-size: 14px; color: #444; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Message</h3>
                <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #222; white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>

            <!-- Footer Meta -->
            <p style="margin-top: 24px; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 14px;">
                Submitted on: <strong>${submissionDate} (IST)</strong><br />
                Direct reply to this email will respond to: <strong>${escapeHtml(email)}</strong>
            </p>
        </div>
    </div>
</body>
</html>
        `.trim();

        const adminTextContent = `
New "Connect With Our Expert" Form Submission
------------------------------------------------
Name: ${name}
Official Email: ${email}
Phone: ${phone}
Institution Name: ${institution}
Designation: ${designation}
Interested In: ${interest}

Message:
${message}

Submitted on: ${submissionDate} (IST)
        `.trim();

        // Send admin notification email
        await transporter.sendMail({
            from: `"School For Schools" <${user}>`,
            to: toEmail,
            replyTo: email,
            subject: `New Inquiry: Connect With Our Expert - ${name}`,
            text: adminTextContent,
            html: adminHtmlContent,
        });

        console.log(`[Contact API] Inquiry successfully delivered to ${toEmail} from ${email}`);

        // 7. Auto-responder Confirmation to the Visitor (Non-blocking)
        try {
            const visitorSubject = "Thank you for reaching out to School For Schools";
            const visitorHtml = `
<!DOCTYPE html>
<html>
<body style="margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f7f8; color: #333;">
    <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); border: 1px solid #eaeaea;">
        <div style="background: linear-gradient(135deg, #F48120 0%, #e06d0b 100%); padding: 24px 28px; text-align: left;">
            <h1 style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 700;">School For Schools</h1>
            <p style="margin: 4px 0 0 0; color: rgba(255,255,255,0.9); font-size: 13px;">We've received your inquiry</p>
        </div>
        <div style="padding: 28px; font-size: 15px; line-height: 1.6; color: #444;">
            <p style="margin-top: 0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
            <p>Thank you for reaching out to <strong>School For Schools</strong>. We have successfully received your inquiry regarding <strong>${escapeHtml(interest)}</strong>.</p>
            <p>A member of our educational advisory team is reviewing your requirements and will connect with you via phone or official email within 24 business hours.</p>
            <div style="margin: 20px 0; padding: 14px 18px; background-color: #FFF7F0; border-left: 3px solid #F48120; border-radius: 4px; font-size: 13px; color: #666;">
                <strong>Summary of your inquiry:</strong><br />
                Institution: ${escapeHtml(institution)}<br />
                Designation: ${escapeHtml(designation)}<br />
                Contact Phone: ${escapeHtml(phone)}
            </div>
            <p>If you have any immediate questions, feel free to reply directly to this email or call us directly.</p>
            <p style="margin-bottom: 0;">Warm regards,<br /><strong>The School For Schools Team</strong><br /><a href="https://schoolforschools.ai" style="color: #F48120; text-decoration: none;">schoolforschools.ai</a></p>
        </div>
    </div>
</body>
</html>
            `.trim();

            await transporter.sendMail({
                from: `"School For Schools" <${user}>`,
                to: email,
                subject: visitorSubject,
                text: `Dear ${name},\n\nThank you for reaching out to School For Schools. We have received your inquiry and an expert will get in touch with you shortly.\n\nWarm regards,\nThe School For Schools Team\nhttps://schoolforschools.ai`,
                html: visitorHtml,
            });
            console.log(`[Contact API] Auto-responder confirmation sent to ${email}`);
        } catch (autoErr) {
            // Log but don't fail the primary submission if visitor confirmation cannot be sent
            console.warn("[Contact API] Auto-responder email could not be sent:", autoErr);
        }

        return NextResponse.json(
            { success: true, message: "Your message has been sent successfully." },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("[Contact API] Error sending contact email via SMTP:", error);
        return NextResponse.json(
            {
                success: false,
                error: error?.message || "Failed to send email. Please try again later.",
            },
            { status: 500 }
        );
    }
}
