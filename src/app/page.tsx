import { HeroSection } from '@/components/hero-section';
import { SectorsSection } from '@/components/sectors-section';
import { AboutUsSection } from '@/components/about-us-section';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <SectorsSection />
      <AboutUsSection />
      <ContactSection />
    </>
  );
}
