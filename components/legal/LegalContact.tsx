import Link from "next/link";
import { officialContact } from "@/content/contact";

const linkClass = "text-primary underline underline-offset-4";

export default function LegalContact() {
  const { email, website, customerService } = officialContact;

  if (!email && !website && !customerService) {
    return (
      <Link href="/contact" className={linkClass}>
        صفحة تواصل معنا
      </Link>
    );
  }

  return (
    <ul className="list-disc pr-5 sm:pr-6 space-y-2">
      {email && (
        <li>
          البريد الإلكتروني:{" "}
          <a href={`mailto:${email}`} dir="ltr" className={linkClass}>
            {email}
          </a>
        </li>
      )}
      {website && (
        <li>
          الموقع الإلكتروني:{" "}
          <a href={website} dir="ltr" className={linkClass}>
            {website}
          </a>
        </li>
      )}
      {customerService && (
        <li>
          خدمة العملاء: <bdi>{customerService}</bdi>
        </li>
      )}
    </ul>
  );
}
