import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { ProblemsImpact } from "@/components/home/ProblemsImpact";
import { FreeOffer } from "@/components/FreeOffer";
import { ServicesBento } from "@/components/home/ServicesBento";
import { Lab } from "@/components/home/Lab";
import { StackDiagram } from "@/components/home/StackDiagram";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { WhyCiylo } from "@/components/home/WhyCiylo";
import { Testimonials } from "@/components/home/Testimonials";
import { HardwareProof } from "@/components/hardware/HardwareProof";
import { HardwareRail } from "@/components/hardware/HardwareRail";
import { CiylotronsTeaser } from "@/components/home/CiylotronsTeaser";
import { Industries } from "@/components/home/Industries";
import { ContactSection } from "@/components/home/ContactSection";
import { JoinUsBand } from "@/components/home/JoinUsBand";
import { existsSync } from "node:fs";
import { join } from "node:path";

// Background footage slot: drop a muted loop at public/video/hero.mp4
const heroVideo = existsSync(join(process.cwd(), "public/video/hero.mp4")) ? "/video/hero.mp4" : undefined;

export const metadata: Metadata = {
  title: { absolute: "Ciylo: Hardware Product Development, PCB Design & Firmware | Embedded, IoT & Software" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero video={heroVideo} />
      <HardwareRail />
      <Statement />
      <FreeOffer />
      <StackDiagram />
      <Lab />
      <ServicesBento />
      <Process />
      <HardwareProof />
      <Testimonials limit={6} />
      <SelectedWork />
      <ProblemsImpact />
      <WhyCiylo />
      <Industries />
      <CiylotronsTeaser />
      <ContactSection />
      <JoinUsBand />
    </>
  );
}
