import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { ProblemStrip } from "@/components/ProblemStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StyleVision } from "@/components/StyleVision";
import { VirtualTour } from "@/components/VirtualTour";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProblemStrip />
        <Features />
        <VirtualTour />
        <StyleVision />
        <Pricing />
        <WaitlistForm />
      </main>
      <SiteFooter />
    </>
  );
}
