import TechLabHero from "@/components/tech-lab-setup/TechLabHero"
import PartnerWithUs from "@/components/tech-lab-setup/PartnerWithUs"
import HowWeBuild from "@/components/tech-lab-setup/HowWeBuild"
import HowWeDoIt from "@/components/tech-lab-setup/HowWeDoIt"

export default function TechLabSetupPage() {
    return (
        <main className="pt-20">
            <TechLabHero />
            <PartnerWithUs />
            <HowWeBuild />
            <HowWeDoIt />
        </main>
    )
}

