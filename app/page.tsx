import { HeroSection } from "@/components/sections/hero-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { SocialProofSection } from "@/components/sections/social-proof-section";
import { FAQSection } from "@/components/sections/faq-section";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full">
      <HeroSection />
      <BenefitsSection />
      <SocialProofSection />
      <FAQSection />
    </main>
  );
}
