import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

const Problem = dynamic(() => import("@/components/Problem").then((mod) => mod.Problem));
const ModulesGrid = dynamic(() => import("@/components/ModulesGrid").then((mod) => mod.ModulesGrid));
const Roles = dynamic(() => import("@/components/Roles").then((mod) => mod.Roles));
const InstitutionTypes = dynamic(() => import("@/components/InstitutionTypes").then((mod) => mod.InstitutionTypes));
const Collaboration = dynamic(() => import("@/components/Collaboration").then((mod) => mod.Collaboration));
const StatsBar = dynamic(() => import("@/components/StatsBar").then((mod) => mod.StatsBar));
const TrustBadges = dynamic(() => import("@/components/TrustBadges").then((mod) => mod.TrustBadges));
const CTA = dynamic(() => import("@/components/CTA").then((mod) => mod.CTA));
const Footer = dynamic(() => import("@/components/Footer").then((mod) => mod.Footer));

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
        <Collaboration />
        <StatsBar />
        <TrustBadges />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
