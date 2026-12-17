import { BusinessStructures } from "../services/registration/business-structures";
import { RegistrationGuidance } from "../services/registration/registration-guidance";
import { RegistrationHero } from "../services/registration/registration-hero";
import { RegistrationQuestions } from "../services/registration/registration-questions";
export default function RegisterBusinessPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <RegistrationHero />
      <BusinessStructures />
      <RegistrationGuidance />
      <RegistrationQuestions />
    </main>
  );
}
