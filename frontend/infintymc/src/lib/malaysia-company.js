export const malaysiaCompanyEnquiryHref =
  "mailto:sec.imconsultants@gmail.com?subject=Malaysia%20company%20registration%20enquiry";
export const malaysiaCompanyResources = {
  ssm: "https://www.ssm.com.my/Pages/Register_Business_Company_LLP/Company/Starting_Company.aspx",
  tax: "https://www.hasil.gov.my/syarikat/pendaftaran-fail-cukai/",
  taxRates: "https://www.hasil.gov.my/syarikat/kadar-cukai-syarikat/",
  epf: "https://www.kwsp.gov.my/en/employer/responsibilities/registration",
  perkeso:
    "https://www.perkeso.gov.my/en/online/for-employer/assist-portal/guide.html",
};
export const malaysiaCompanyContents = [
  ["overview", "Registration requirements"],
  ["procedure", "Nine registration procedures"],
  ["resources", "Current official guidance"],
];
export const malaysiaCompanyLegacyFees = [
  ["Up to 100,000", "1,000"],
  ["100,001-500,000", "3,000"],
  ["500,001-1,000,000", "5,000"],
  ["1,000,001-5,000,000", "8,000"],
  ["5,000,001-10,000,000", "10,000"],
  ["10,000,001-25,000,000", "20,000"],
  ["25,000,001-50,000,000", "40,000"],
  ["50,000,001-100,000,000", "50,000"],
  ["100,000,001 and above", "70,000"],
];
export const malaysiaCompanyProcedures = [
  {
    number: 1,
    title: "Apply for company name availability",
    time: "1 day",
    cost: "Not stated",
    comments: [
      "The original procedure uses Form 13A to apply to the Companies Commission of Malaysia (CCM/SSM) for the proposed company name.",
    ],
  },
  {
    number: 2,
    title: "Stamp the company documents",
    time: "1 day",
    cost: "RM220",
    comments: [
      "Promoters stamp the Memorandum and Articles of Association at the Inland Revenue Board's Stamp Office.",
      "The original stamped copy is registered with CCM/SSM.",
      "The source gives RM100 each for the Memorandum and Articles, plus RM10 each for a second stamped set.",
    ],
  },
  {
    number: 3,
    title: "File the incorporation documents",
    time: "2 days",
    cost: "RM2,550 (source estimate)",
    feeScale: true,
    comments: [
      "The source requires filing and payment within three months of name reservation.",
      "Memorandum and Articles of Association and the declaration identified as Form 48A, prepared by a lawyer or company secretary.",
      "Particulars of two subscribers holding at least one RM1 share each.",
      "Particulars of at least two directors whose principal or sole residence is in Malaysia.",
      "Original Form 13A and a copy of the letter approving the company name.",
      "The address of the registered office.",
      "Form 6, the statutory declaration of compliance under the Companies Act 1965 and Companies Regulations, filed by the company secretary.",
      "The original guide states that Form 9, the incorporation certificate, would be issued within one to two working days after lodgement.",
    ],
  },
  {
    number: 4,
    title: "Make a company seal",
    time: "1 day",
    cost: "RM150",
    comments: ["The source gives an alternative of three days for RM100."],
  },
  {
    number: 5,
    title: "Purchase statutory and share certificate books",
    time: "2 days",
    cost: "RM200",
    comments: [
      "The source suggests purchasing these books from specialist stationery shops.",
    ],
  },
  {
    number: 6,
    title: "Register with the Income Tax Department",
    time: "1 day",
    cost: "Described as trivial",
    comments: [
      "Register the company with the Inland Revenue Board (IRB/HASiL).",
      "The legacy checklist names Form 9 (incorporation certificate) and Form 49 (directors, managers, secretaries and changes in particulars).",
      "The original page estimates four working days for an online tax reference number, or immediate allocation at an IRB counter.",
      "Its historical tax note gives companies with paid-up capital of RM2.5 million or less a 20% rate on the first RM500,000 of chargeable income, with the balance at the normal rate.",
      "That note also cites the 2008 corporate rate of 26% and a proposed reduction to 25% in subsequent years. These are historical figures, not current tax rates.",
    ],
  },
  {
    number: 7,
    title: "Register with the Employees Provident Fund (EPF)",
    time: "1 day",
    cost: "Not stated",
    comments: [
      "The original procedure asks promoters to register at an EPF branch with the relevant form and documents.",
      "It identifies downloadable Form KWSP 1 and describes registration as an offline procedure.",
      "It estimates immediate allocation of the registration number if there are no EPF system issues. Current EPF guidance also provides an online employer registration route for eligible SSM-registered companies.",
    ],
  },
  {
    number: 8,
    title: "Register with the Social Security Organisation (SOCSO)",
    time: "1 day",
    cost: "Not stated",
    comments: [
      "The legacy page describes compulsory registration and contributions for employees earning less than RM3,000 per month, whether permanent, temporary or casual. This historical wage figure must not be used to assess current coverage.",
      "The source describes an offline process using Form 1 (employer registration) and Form 2 (employee registration), downloadable from PERKESO.",
      "It estimates immediate allocation of the registration number at the counter. Check current registration and contribution requirements, including the PERKESO ASSIST service.",
    ],
  },
  {
    number: 9,
    title: "Notify the Inland Revenue Board of employees",
    time: "1 day",
    cost: "Not stated",
    comments: [
      "The original guide calls for an employer to provide the Director General of the Inland Revenue Board with a list of taxable employees when registering as an employer, and to update it when necessary. Confirm current employer notification and reporting requirements with HASiL.",
    ],
  },
];
