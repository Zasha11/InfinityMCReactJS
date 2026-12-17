import { Link } from "../../ui/link";
export function ReadingSections({ sections }) {
  return sections.map(
    ({ heading, paragraphs, items, ordered, links }, index) => {
      const List = ordered ? "ol" : "ul";
      return (
        <div key={index} className="space-y-3">
          {heading && (
            <h2 className="font-semibold text-[#38251b]">{heading}</h2>
          )}
          {paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {items && (
            <List
              className={`${ordered ? "list-decimal" : "list-disc"} space-y-3 pl-6 marker:text-gold-dark`}
            >
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          )}
          {links && (
            <div className="flex flex-col items-start gap-2 text-sm">
              {links.map(({ label, href }) =>
                href.startsWith("/") ? (
                  <Link
                    key={href}
                    href={href}
                    className="font-semibold text-[#980e0d] underline underline-offset-4"
                  >
                    {label}
                  </Link>
                ) : (
                  <a
                    key={href}
                    href={href}
                    className="font-semibold text-[#980e0d] underline underline-offset-4"
                  >
                    {label}
                  </a>
                ),
              )}
            </div>
          )}
        </div>
      );
    },
  );
}
