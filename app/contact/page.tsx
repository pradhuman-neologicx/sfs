"use client";

import ContactForm from "@/components/contact/ContactForm";
import MapSection from "@/components/contact/MapSection";
import SupportSection from "@/components/contact/SupportSection";
import Footer from "@/components/new-home/footer";

export default function ContactPage() {
    return (
        <div className="flex flex-col">
            <main className="min-h-[818px] pt-[64px] flex flex-col lg:flex-row bg-[#FAFAF9]">
                <ContactForm />
                <MapSection />
            </main>
            <SupportSection />
            <Footer />
        </div>
    );
}
