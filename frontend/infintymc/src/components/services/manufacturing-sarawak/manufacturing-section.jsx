export function ManufacturingSection({ id, number, title, children }) {
  return (
    <section
      id={`manufacturing-${id}`}
      aria-labelledby={`manufacturing-${id}-heading`}
      className="scroll-mt-8 border-b border-[#e9e0d5] py-10 first:pt-0 sm:py-14"
    >
      <p className="mb-6 text-xs font-semibold tracking-widest text-gold-dark">
        {number}
      </p>
      <h2
        id={`manufacturing-${id}-heading`}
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
export function ManufacturingList({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-gold-dark">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
