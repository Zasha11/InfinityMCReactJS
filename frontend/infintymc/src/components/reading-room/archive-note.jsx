import { Link } from "../ui/link";
export function ArchiveNote() {
  return (
    <aside
      aria-label="About this archive"
      className="border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
    >
      These articles are preserved from our original Reading Room, with their
      original source credits. Laws, tax rates, programmes and contact details
      may have changed since publication. For guidance on your circumstances,{" "}
      <Link
        href="/#location"
        className="font-semibold text-[#980e0d] underline underline-offset-4"
      >
        speak with our team
      </Link>
      .
    </aside>
  );
}
