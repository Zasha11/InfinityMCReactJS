import { franchisorAnswers, franchisorBaseHref } from "./franchisor-reading";
export const franchisorEnquiryHref =
  "mailto:sec.imconsultants@gmail.com?subject=Franchisor%20preparation%20enquiry";
export const franchisorStages = [
  {
    title: "Franchise feasibility study",
    points: [
      "Agree the franchise blueprint.",
      "Agree the franchise financial model.",
      "Map the proposed territories.",
      "Begin the franchise prospectus and franchise website or websites.",
    ],
  },
  {
    title: "Franchise infrastructure development",
    points: [
      "Complete the franchise prospectus and website or websites.",
      "Complete the franchise income-maximisation model.",
      "Begin the franchise operations manual.",
      "Begin the franchise legal work.",
      "Start identifying and contacting potential franchisees where initial targets can be established, subject to applicable registration and offer requirements.",
    ],
  },
  {
    title: "Franchise recruitment",
    points: [
      "Complete the franchise operations manual.",
      "Complete the franchise legal contracts.",
      "Continue contact with potential franchisees in line with the applicable requirements.",
      "Prepare franchisee training programmes.",
      "Interview prospective franchisees.",
    ],
  },
  {
    title: "Launching & support",
    points: [
      "Launch the franchise.",
      "Organise franchise network meetings and conferences.",
      "Develop and implement local franchise marketing campaigns.",
      "Assist master franchisees with selling their franchises, subject to the relevant requirements.",
      "Plan for franchise exit arrangements.",
    ],
  },
];
export const foreignFranchisorStages = [
  {
    title: "Review & preparation",
    points: [
      "Check that the documents are complete.",
      "Compile the Letter of Intent and other relevant documents.",
    ],
  },
  {
    title: "Application",
    points: [
      "Ensure the application papers are complete.",
      "Forward the application to the Registrar of Franchises (ROF) for a decision.",
    ],
  },
  {
    title: "Registration",
    points: [
      "Follow up with the ROF.",
      "Obtain the notice of approval if the application is approved.",
    ],
  },
];
export const franchisorReading = franchisorAnswers.map(
  ({ slug, question }) => ({
    question,
    href: `${franchisorBaseHref}/${slug}`,
  }),
);
export const franchisorResources = {
  documents: "https://myfexv2.persadadigital.my/muat-turun-fail",
};
