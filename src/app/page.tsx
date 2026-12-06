import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SaganaShowcaseSection } from "@/components/sections/SaganaShowcaseSection";
import { getPortraitPhotos } from "@/lib/photos";

export default function HomePage() {
  const photos = getPortraitPhotos();

  return (
    <>
      <HeroSection photos={photos} />
      <SaganaShowcaseSection />
      <CapabilitiesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
