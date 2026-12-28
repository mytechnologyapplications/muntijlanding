import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import LegalContact from "@/components/legal/LegalContact";
import LegalSections from "@/components/legal/LegalSections";
import { termsSections } from "@/content/terms";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description:
    "اطلع على شروط وأحكام استخدام منصة أنا مُنْتِج للتسوق والتوصيل، بما في ذلك الدفع والتوصيل والإلغاء والاسترجاع.",
  openGraph: {
    title: "الشروط والأحكام - أنا مُنْتِج",
    description: "اطلع على شروط وأحكام استخدام منصة أنا مُنْتِج للتسوق والتوصيل",
  },
};

export default function TermsPage() {
  return (
    <>
      <HeroSection
        title="الشروط والأحكام لمنصة أنا مُنْتِج"
        className="mb-0 sm:mb-0 lg:mb-0"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 max-w-4xl">
        <LegalSections sections={termsSections} contact={<LegalContact />} />
      </div>
    </>
  );
}
