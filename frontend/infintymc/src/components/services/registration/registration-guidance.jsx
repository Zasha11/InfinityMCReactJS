import { SectionHeading } from "../../ui/section-heading";
import { registrationGuidance } from "../../../lib/business-registration";
export function RegistrationGuidance() {
  return (
    <section
      aria-labelledby="guidance-heading"
      className="border-y border-[#e9e0d5] bg-[#faf6ef]"
    >
      <div className="mx-auto grid max-w-360 gap-10 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          id="guidance-heading"
          eyebrow="BEFORE YOU REGISTER"
          title="Your location matters."
          description="Confirm the registration requirements for the place where your business will operate."
        />
        <div className="space-y-5 text-sm leading-7 text-[#78685c]">
          <p>
            For SSM business registration in Peninsular Malaysia and Labuan,
            owners and partners must be Malaysian citizens or permanent
            residents aged 18 or above.
          </p>
          <p>
            Business registration arrangements in Sabah and Sarawak differ. Tell
            us your intended location so we can help you identify the relevant
            registration route and any business licences you may need.
          </p>
          <p>
            Registration is one part of getting started. Keep appropriate
            business records and confirm the tax, licensing and ongoing
            obligations that apply to your activities.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-gold-border pt-5 font-semibold text-[#980e0d]">
            <a
              href={registrationGuidance.ssm}
              className="underline underline-offset-4"
            >
              SSM registration guidance (PDF)
            </a>
            <a
              href={registrationGuidance.malaysia}
              className="underline underline-offset-4"
            >
              Malaysia government guidance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
