import NewTechLabHero from "@/components/tech-lab-setup/NewTechLabHero"
import PartnerWithUs from "@/components/tech-lab-setup/PartnerWithUs"
import HowWeBuild from "@/components/tech-lab-setup/HowWeBuild"
import HowWeDoIt from "@/components/tech-lab-setup/HowWeDoIt"
import RealProof from "@/components/tech-lab-setup/RealProof"
import RobotSection from "@/components/tech-lab-setup/RobotSection"
import ProgramStages from "@/components/tech-lab-setup/ProgramStages"
import CurriculumDifferent from "@/components/tech-lab-setup/CurriculumDifferent"
import CorePrinciples from "@/components/tech-lab-setup/CorePrinciples"
import WhatToExpect from "@/components/tech-lab-setup/WhatToExpect"
import GentleLearning from "@/components/tech-lab-setup/GentleLearning"
import ReachUsSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"

export default function TechLabSetupPage() {
    return (
        <main className="pt-20">
            <NewTechLabHero />
            {/* <PartnerWithUs />
            <HowWeBuild />
            <HowWeDoIt />
            <RealProof />
            <RobotSection />
            <ProgramStages />
            <CurriculumDifferent />
            <CorePrinciples />
            <WhatToExpect />
            <GentleLearning />
            <ReachUsSection /> */}
            <Footer />
        </main>
    )
}
