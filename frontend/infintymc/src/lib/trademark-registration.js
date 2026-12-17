import { niceClassificationHref } from "./nice-classification";
import { trademarkBaseHref } from "./trademark-reading";
export const trademarkEnquiryHref =
  "mailto:sec.imconsultants@gmail.com?subject=Trademark%20registration%20enquiry";
export const trademarkFunctions = [
  {
    title: "Origin function",
    description:
      "Identifies the source of goods or services and the trader responsible for them.",
  },
  {
    title: "Choosing function",
    description:
      "Helps consumers distinguish and select goods or services when shopping.",
  },
  {
    title: "Quality function",
    description:
      "Connects a familiar mark with the quality consumers associate with it.",
  },
  {
    title: "Marketing function",
    description:
      "Supports advertising, promotion and consistent recognition of the business.",
  },
  {
    title: "Economic function",
    description:
      "An established trademark can be a valuable business asset, including through licensing or franchising.",
  },
];
export const trademarkBenefits = [
  "Build recognition, information, loyalty and value around a company or household brand.",
  "Develop an asset that can be licensed or used in franchising.",
  "Obtain the registered rights to use the mark in trade and pursue infringement action against unauthorised use, within the scope of the law.",
  "Identify the business's goods or services through the exclusive rights granted in the relevant territory.",
  "Challenge unauthorised use of the mark or a similar sign where the legal requirements are met. The source discusses domain names, company names and, in some circumstances, dissimilar goods or services; these are not automatic rights over every use.",
  "Generate income by licensing rights to third parties.",
  "Create a recognisable image and identity around the product or service.",
];
export { trademarkReading } from "./trademark-reading";
export const trademarkResources = {
  original: trademarkBaseHref,
  originalClasses: niceClassificationHref,
  application: "https://www.myipo.gov.my/applying-for-a-trademark/",
  basics: "https://www.myipo.gov.my/trademark-basics-2/",
};
