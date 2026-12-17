import { ManufacturingSarawakContent } from "../services/manufacturing-sarawak/manufacturing-sarawak-content";
import { ManufacturingSarawakQuestions } from "../services/manufacturing-sarawak/manufacturing-sarawak-questions";
export default function ManufacturingSarawakPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <ManufacturingSarawakContent />
      <ManufacturingSarawakQuestions />
    </main>
  );
}
