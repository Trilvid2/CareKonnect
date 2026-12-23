import { CaregiverCta, CareTypes, HowItWorks, Reassurance, Verification, WhatsAppSection } from './landing/InfoSections';
import { Faq, Testimonials } from './landing/CommunitySections';
import { HeroSection, SearchAndTrust } from './landing/HeroSection';
import { WaitlistSection } from './landing/WaitlistSection';

export default function Landing() {
  return (
    <>
      <HeroSection />
      <SearchAndTrust />
      <HowItWorks />
      <CareTypes />
      <Verification />
      <Reassurance />
      <WhatsAppSection />
      <CaregiverCta />
      <Testimonials />
      <Faq />
      <WaitlistSection />
    </>
  );
}