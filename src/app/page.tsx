import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import SelectedWork from "@/components/home/SelectedWork";
import VenturesTeaser from "@/components/home/VenturesTeaser";
import StudioTeaser from "@/components/home/StudioTeaser";
import ContactBand from "@/components/home/ContactBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <SelectedWork />
      <VenturesTeaser />
      <StudioTeaser />
      <ContactBand />
    </>
  );
}
