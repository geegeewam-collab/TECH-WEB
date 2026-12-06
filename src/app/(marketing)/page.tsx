import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import SelectedWork from "@/components/home/SelectedWork";
import VenturesTeaser from "@/components/home/VenturesTeaser";
import StudioTeaser from "@/components/home/StudioTeaser";
import ContactBand from "@/components/home/ContactBand";
import { getHomeContent, getFeaturedProjects, getVentures } from "@/lib/content";

// Re-check Supabase every 60s so admin edits show up without a redeploy.
export const revalidate = 60;

export default async function HomePage() {
  const [home, featuredProjects, ventures] = await Promise.all([
    getHomeContent(),
    getFeaturedProjects(),
    getVentures(),
  ]);

  return (
    <>
      <Hero hero={home.hero} />
      <WhatWeDo whatWeDo={home.whatWeDo} />
      <SelectedWork featuredProjects={featuredProjects} />
      <VenturesTeaser
        venturesTeaser={home.venturesTeaser}
        ventures={ventures}
      />
      <StudioTeaser studioTeaser={home.studioTeaser} />
      <ContactBand contactBand={home.contactBand} />
    </>
  );
}
