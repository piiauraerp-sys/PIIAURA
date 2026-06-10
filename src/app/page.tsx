import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { ModulesGrid } from "@/components/ModulesGrid";
import { Roles } from "@/components/Roles";
import { InstitutionTypes } from "@/components/InstitutionTypes";
import { StatsBar } from "@/components/StatsBar";
import { TrustBadges } from "@/components/TrustBadges";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <ModulesGrid />
        <Roles />
        <InstitutionTypes />
        <StatsBar />
        <TrustBadges />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
