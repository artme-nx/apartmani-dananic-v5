import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Units } from "@/components/sections/units";
import { Amenities } from "@/components/sections/amenities";
import { Location } from "@/components/sections/location";
import { Gallery } from "@/components/sections/gallery";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />
      <main>
        <Hero />
        <Intro />
        <Units />
        <Amenities />
        <Location />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
