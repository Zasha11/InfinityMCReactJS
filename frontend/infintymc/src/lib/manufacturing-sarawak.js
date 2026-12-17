export const manufacturingSarawakEnquiryHref =
  "mailto:sec.imconsultants@gmail.com?subject=Manufacturing%20in%20Sarawak%20enquiry";
export const manufacturingSarawakContents = [
  ["overview", "Manufacturing in Sarawak"],
  ["procedure", "Application procedure"],
  ["documents", "Documents required"],
  ["approvals", "Other approvals & authorities"],
  ["resources", "Current official resources"],
];
export const manufacturingSarawakRoutes = [
  {
    title: "ICC form route for smaller projects",
    description:
      "The original guide directs smaller projects to the ICC form procedure, using the RM2.5 million shareholders' funds and 75 full-time employee benchmarks to distinguish project scale.",
    form: "ICC application form",
    recipients: [
      "The Secretary, Industrial Coordination Committee (ICC), Ministry of Industrial Development, Kuching.",
    ],
    copies: ["The Director, MIDA Sarawak."],
  },
  {
    title: "ICA application route for larger projects",
    description:
      "The source directs projects with shareholders' funds of RM2.5 million or above, or 75 or more full-time employees, to the ICA application procedure.",
    form: "ICA application form",
    recipients: [
      "The Director General, MIDA, Kuala Lumpur; or",
      "The Director, MIDA Sarawak.",
    ],
    copies: [
      "The Secretary, Industrial Coordination Committee (ICC), Ministry of Industrial Development, Kuching.",
    ],
  },
];
export const manufacturingSarawakDocuments = [
  {
    title: "Sendirian Berhad / Berhad companies",
    points: [
      "Company registration or incorporation certificate.",
      "Memorandum and Articles of Association.",
      "Form 24 and the latest Forms 32A and 49, together with shareholder and director backgrounds.",
      "Land title deed.",
      "Brochures or information about machinery, products, raw materials and markets.",
      "Other documents directly relevant to the project and company.",
    ],
  },
  {
    title: "Sole proprietorships / enterprises",
    points: [
      "Business registration under the Business Names Ordinance (Cap. 64).",
      "Business, Professions and Trading Licensing Ordinance: Borang 1, Sections 5, 23 and 24(2).",
      "Land title deed.",
      "Borang C (PUSAKA), Pind. 1/92.",
      "Other documents directly relevant to the project.",
    ],
  },
];
export const manufacturingSarawakAuthorities = [
  {
    authority: "Ministry of Planning & Resources Management",
    subject: "Land matters.",
  },
  {
    authority: "Department of Environment",
    subject: "Environmental requirements.",
  },
  {
    authority: "Department of Occupational Safety and Health",
    subject: "Machinery layout and types of machinery.",
  },
  {
    authority: "Local / City Councils and Fire Department",
    subject: "Building plans and the relevant building or fire approvals.",
  },
  {
    authority: "Department of Forest",
    subject: "Operating permits for wood-based industries.",
  },
  {
    authority: "Sarawak Timber Industry Development Corporation",
    subject: "Requirements for wood-based industries.",
  },
  {
    authority: "Department of Medical Services & Health",
    subject: "Health and sanitation for food production.",
  },
  {
    authority: "State Veterinary Authority (SVA)",
    subject: "Veterinary requirements where applicable to the project.",
  },
  {
    authority: "Other relevant government authorities",
    subject:
      "Additional requirements specific to the proposed industry or establishment.",
  },
];
export const manufacturingSarawakResources = {
  mintred: "https://mintred.sarawak.gov.my/web/subpage/webpage_view/133",
  mida: "https://www.mida.gov.my/setting-up-content/approvals-and-licensing/",
  applications:
    "https://investmalaysia.mida.gov.my/eip/MainFlow.InvestMalaysia.aspx",
  environment: "https://www.nreb.gov.my/web/subpage/webpage_view/160",
};
