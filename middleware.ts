import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Handle /framework query redirects to clean dedicated /SchoolsOS/ routes (no query params)
  if (pathname === "/framework") {
    const section = searchParams.get("section") || searchParams.get("tab");
    if (section) {
      const lower = section.toLowerCase();
      if (lower.includes("poll") || lower.includes("polls")) {
        return NextResponse.redirect(new URL("/SchoolsOS/poll", request.url), 307);
      }
      if (lower.includes("circular") || lower.includes("message") || lower.includes("messaging")) {
        return NextResponse.redirect(new URL("/SchoolsOS/circular-messages", request.url), 307);
      }
      if (lower.includes("progress") || lower.includes("course")) {
        return NextResponse.redirect(new URL("/SchoolsOS/course-progress", request.url), 307);
      }
      if (lower.includes("self")) {
        return NextResponse.redirect(new URL("/SchoolsOS/self-attendance", request.url), 307);
      }
      if (lower.includes("bus") || lower.includes("transport")) {
        return NextResponse.redirect(new URL("/SchoolsOS/transport-bus-attendance", request.url), 307);
      }
      if (lower.includes("profile") || lower.includes("settings") || lower.includes("account")) {
        return NextResponse.redirect(new URL("/SchoolsOS/profile-settings", request.url), 307);
      }
      if (lower.includes("attendance")) {
        return NextResponse.redirect(new URL("/SchoolsOS/student-attendance", request.url), 307);
      }
      if (lower.includes("diary") || lower.includes("teacher-diary")) {
        return NextResponse.redirect(new URL("/SchoolsOS/teacher-diary", request.url), 307);
      }
      if (lower.includes("mark")) {
        return NextResponse.redirect(new URL("/SchoolsOS/marks-entry-on-the-go", request.url), 307);
      }
      if (lower.includes("report") || lower.includes("card")) {
        return NextResponse.redirect(new URL("/SchoolsOS/digital-report-cards", request.url), 307);
      }
      if (lower.includes("event") || lower.includes("holiday")) {
        return NextResponse.redirect(new URL("/SchoolsOS/events-holidays", request.url), 307);
      }
      if (lower.includes("leave")) {
        return NextResponse.redirect(new URL("/SchoolsOS/leave-management", request.url), 307);
      }
      if (lower.includes("student") && (lower.includes("management") || !lower.includes("attendance"))) {
        return NextResponse.redirect(new URL("/SchoolsOS/student-management", request.url), 307);
      }
      if (lower.includes("timetable") || lower.includes("time-table") || lower.includes("time table")) {
        return NextResponse.redirect(new URL("/SchoolsOS/time-table", request.url), 307);
      }
      if (lower.includes("dashboard")) {
        return NextResponse.redirect(new URL("/SchoolsOS/dashboard", request.url), 307);
      }
    }
  }

  // If someone lands on dedicated /SchoolsOS/ routes with legacy query parameters, strip them cleanly
  if (pathname === "/SchoolsOS/poll" && request.nextUrl.search) {
    return NextResponse.redirect(new URL("/SchoolsOS/poll", request.url), 307);
  }
  if (pathname === "/SchoolsOS/circular-messages" && request.nextUrl.search) {
    return NextResponse.redirect(new URL("/SchoolsOS/circular-messages", request.url), 307);
  }
  if (pathname === "/SchoolsOS/teacher-diary" && request.nextUrl.search) {
    return NextResponse.redirect(new URL("/SchoolsOS/teacher-diary", request.url), 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/framework",
    "/SchoolsOS/poll",
    "/SchoolsOS/circular-messages",
    "/SchoolsOS/teacher-diary",
  ],
};
