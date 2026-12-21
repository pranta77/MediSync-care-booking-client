
import AboutHero from "@/components/about/AboutHero";
import AdvisoryTeam from "@/components/about/AdvisoryTeam";
import ClinicalStandards from "@/components/about/ClinicalStandards";
import MissionVision from "@/components/about/MissionVision";
import PartnerClinics from "@/components/about/PartnerClinics";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <MissionVision/>
      <AdvisoryTeam/>
      <PartnerClinics/>
      <ClinicalStandards/>
    </main>
  );
}
