export function MalaysiaCompanySection({ id, number, title, children }) {
  return (
    <section
      id={`company-${id}`}
      aria-labelledby={`company-${id}-heading`}
      className="scroll-mt-8 border-b border-[#e9e0d5] py-10 first:pt-0 sm:py-14"
    >
      <p className="mb-6 text-xs font-semibold tracking-widest text-gold-dark">
        {number}
      </p>
      <h2
        id={`company-${id}-heading`}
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
