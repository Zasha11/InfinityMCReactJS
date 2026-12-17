export function Mm2hSection({ id, number, title, legacy = false, children }) {
  return (
    <section
      id={`mm2h-${id}`}
      aria-labelledby={`mm2h-${id}-heading`}
      className="scroll-mt-8 border-b border-[#e9e0d5] py-10 first:pt-0 sm:py-14"
    >
      <div className="mb-7 flex flex-wrap items-center gap-3">
        <span
          aria-hidden="true"
          className="text-xs font-semibold tracking-widest text-gold-dark"
        >
          {number}
        </span>
        {legacy && (
          <span className="rounded-full border border-gold-border bg-gold-soft px-3 py-1 text-[11px] font-semibold tracking-wide text-[#78603b]">
            LEGACY SOURCE DETAILS
          </span>
        )}
      </div>
      <h2
        id={`mm2h-${id}-heading`}
        className="mb-6 font-[Georgia,serif] text-3xl leading-tight sm:text-4xl"
      >
        {title}
      </h2>
      <div className="space-y-6 text-sm leading-7 text-[#78685c]">
        {children}
      </div>
    </section>
  );
}
export function Mm2hList({ items, ordered = false, alphabetical = false }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List
      className={`${ordered ? (alphabetical ? "list-[lower-alpha]" : "list-decimal") : "list-disc"} space-y-2 pl-5 marker:text-gold-dark`}
    >
      {items.map((item) => {
        const text = typeof item === "string" ? item : item.text;
        return (
          <li key={text}>
            {text}
            {typeof item !== "string" && (
              <div className="mt-2">
                <Mm2hList items={item.items} ordered={item.ordered} />
              </div>
            )}
          </li>
        );
      })}
    </List>
  );
}
