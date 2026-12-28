import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import LegalContact from "@/components/legal/LegalContact";
import LegalSections from "@/components/legal/LegalSections";
import { privacyPolicySections } from "@/content/privacy-policy";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description:
    "تعرف على سياسة الخصوصية لمنصة أنا مُنْتِج: البيانات التي نجمعها، وكيفية استخدامها وحمايتها ومشاركتها، وحقوقك كمستخدم.",
  openGraph: {
    title: "سياسة الخصوصية - أنا مُنْتِج",
    description:
      "البيانات التي نجمعها، وكيفية استخدامها وحمايتها ومشاركتها، وحقوقك كمستخدم.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <HeroSection
        title="سياسة الخصوصية لمنصة أنا مُنْتِج"
        className="mb-0 sm:mb-0 lg:mb-0"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 max-w-4xl">
        <LegalSections
          sections={privacyPolicySections}
          contact={<LegalContact />}
        />
      </div>
    </>
  );
}
