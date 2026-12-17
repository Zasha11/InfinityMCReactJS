import { NiceClassificationContent } from "../services/trademark/nice-classification-content";
export default function NiceClassificationPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:rounded-[3px] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-gold-dark [&_a:focus-visible]:outline-offset-4"
    >
      <NiceClassificationContent />
    </main>
  );
}
