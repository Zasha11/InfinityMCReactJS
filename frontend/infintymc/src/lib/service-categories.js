import {
  Building2,
  Calculator,
  Fingerprint,
  Globe2,
  Landmark,
} from "lucide-react";

export const serviceCategories = [
  {
    label: "Corporate Secretarial",
    description: "Set up, manage and structure your business with confidence.",
    icon: Building2,
    href: "/services/corporate-secretarial",
    image: {
      src: "/images/services/corporate-secretarial.jpg",
      alt: "Business professionals reviewing documents and reference books at a desk",
    },
    children: [
      {
        label: "Register your Business",
        href: "/services/corporate-secretarial/register-business",
      },
      {
        label: "Incorporate your Company",
        href: "/services/corporate-secretarial/incorporate-company",
      },
      {
        label: "Restructure your Company",
        href: "/services/corporate-secretarial/restructure-company",
      },
      {
        label: "Start a Franchise Business",
        href: "/services/corporate-secretarial/franchise-business",
      },
      {
        label: "Dissolve a Business",
        href: "/services/corporate-secretarial/dissolve-business",
      },
      {
        label: "Search Other Company",
        href: "/services/corporate-secretarial/company-search",
      },
    ],
  },
  {
    label: "Accounts & Taxation",
    description:
      "Keep your finances organised and your tax obligations on track.",
    icon: Calculator,
    href: "/services/accounts-taxation",
    image: {
      src: "/images/services/accounts-taxation.jpg",
      alt: "Calculator and a hand holding a pen over financial records",
    },
    children: [
      {
        label: "Update your Accounts",
        href: "/services/accounts-taxation/update-accounts",
      },
      {
        label: "Submit your Tax Return",
        href: "/services/accounts-taxation/tax-return",
      },
      {
        label: "Set an Accounting System",
        href: "/services/accounts-taxation/accounting-system",
      },
      {
        label: "Set a Stock Control System",
        href: "/services/accounts-taxation/stock-control",
      },
    ],
  },
  {
    label: "Intellectual Property",
    description: "Build your brand and protect the ideas behind your business.",
    icon: Fingerprint,
    href: "/services/intellectual-property",
    image: {
      src: "/images/services/intellectual-property.avif",
      alt: "Intellectual property and trademark protection",
    },
    children: [
      {
        label: "Design your Logo",
        href: "/services/intellectual-property/logo-design",
      },
      {
        label: "Register your Trademark",
        href: "/services/intellectual-property/trademark",
      },
      {
        label: "Register your Copyright",
        href: "/services/intellectual-property/copyright",
      },
      {
        label: "Register your Patent & Others",
        href: "/services/intellectual-property/patent",
      },
      {
        label: "Prepare to be Franchisor",
        href: "/services/intellectual-property/franchisor",
      },
    ],
  },
  {
    label: "Loan & Licensing",
    description:
      "Explore funding and get the registrations your business needs.",
    icon: Landmark,
    href: "/services/loan-licensing",
    image: {
      src: "/images/services/loan-licensing.jpg",
      alt: "A person signing business documents at a desk",
    },
    children: [
      {
        label: "Get a Company Loan",
        href: "/services/loan-licensing/company-loan",
      },
      { label: "Get an Overdraft", href: "/services/loan-licensing/overdraft" },
      { label: "Get a SME Grant", href: "/services/loan-licensing/sme-grant" },
      {
        label: "Business Licenses",
        href: "/services/loan-licensing/business-licenses",
      },
      {
        label: "Government Registration",
        href: "/services/loan-licensing/government-registration",
      },
    ],
  },
  {
    label: "International Services",
    description:
      "Explore opportunities and establish your presence in Malaysia.",
    icon: Globe2,
    href: "/services/international",
    image: {
      src: "/images/services/international-business.png",
      alt: "Business figurines shaking hands on a map with the words International Business",
    },
    children: [
      {
        label: "Doing Business in Malaysia",
        href: "/services/international/doing-business-malaysia",
      },
      {
        label: "Register a Malaysia Company",
        href: "/services/international/malaysia-company",
      },
      {
        label: "Register a Foreign Branch",
        href: "/services/international/foreign-branch",
      },
      {
        label: "Manufacturing in Sarawak",
        href: "/services/international/manufacturing-sarawak",
      },
      {
        label: "SCORE Investments",
        href: "/services/international/score-investments",
      },
      {
        label: "Malaysia My 2nd Home",
        href: "/services/international/malaysia-my-second-home",
      },
    ],
  },
];
