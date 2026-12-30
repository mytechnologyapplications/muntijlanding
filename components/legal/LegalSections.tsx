import { ReactNode } from "react";
import { LegalBlock, LegalListItem, LegalSection } from "@/types/legal";

const textClass =
  "text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed";

function ListItem({ item }: Readonly<{ item: LegalListItem }>) {
  return (
    <li className={textClass}>
      {typeof item === "string" ? (
        item
      ) : (
        <>
          <strong className="text-gray-900">{item.term}:</strong> {item.text}
        </>
      )}
    </li>
  );
}

function Block({
  block,
  contact,
}: Readonly<{ block: LegalBlock; contact: ReactNode }>) {
  switch (block.type) {
    case "paragraph":
      return <p className={textClass}>{block.text}</p>;
    case "subheading":
      return (
        <h3 className="text-base sm:text-lg lg:text-xl font-semibold pt-2 sm:pt-4">
          {block.text}
        </h3>
      );
    case "bullets":
      return (
        <ul className="list-disc pr-5 sm:pr-6 space-y-2">
          {block.items.map((item, index) => (
            <ListItem key={index} item={item} />
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol className="list-[arabic-indic] pr-8 sm:pr-10 space-y-2">
          {block.items.map((item, index) => (
            <ListItem key={index} item={item} />
          ))}
        </ol>
      );
    case "contact":
      return <div className={textClass}>{contact}</div>;
  }
}

export default function LegalSections({
  sections,
  contact,
}: Readonly<{ sections: LegalSection[]; contact?: ReactNode }>) {
  return (
    <>
      <nav
        aria-label="محتويات الصفحة"
        className="rounded-xl border bg-gray-50 p-4 sm:p-6 mb-8 sm:mb-12"
      >
        <p className="font-semibold mb-3">محتويات الصفحة</p>
        <ul className="grid gap-2 md:grid-cols-2 md:gap-x-8">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-gray-600 hover:text-primary text-sm sm:text-base"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-10 sm:space-y-12">
        {sections.map(({ id, title, blocks }) => (
          <section
            key={id}
            id={id}
            className="scroll-mt-36 space-y-3 sm:space-y-4"
          >
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary">
              {title}
            </h2>
            {blocks.map((block, index) => (
              <Block key={index} block={block} contact={contact} />
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
