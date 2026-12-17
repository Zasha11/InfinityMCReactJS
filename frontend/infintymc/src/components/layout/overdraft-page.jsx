import { OverdraftConsiderations } from "../services/overdraft/overdraft-considerations";
import { OverdraftGuidance } from "../services/overdraft/overdraft-guidance";
import { OverdraftHero } from "../services/overdraft/overdraft-hero";
import { OverdraftQuestions } from "../services/overdraft/overdraft-questions";
export default function OverdraftPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <OverdraftHero />
      <OverdraftConsiderations />
      <OverdraftGuidance />
      <OverdraftQuestions />
    </main>
  );
}
