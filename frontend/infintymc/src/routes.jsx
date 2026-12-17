import {
  NewsEventsPage,
  ArchiveEntryPage,
  ReadingRoomPage,
  ReadingCategoryPage,
  ReadingArticlePage,
} from "./pages";
import {
  newsPages,
  readingCategoryPages,
  readingArticlePages,
} from "./lib/archive-pages";
import {
  RegisterBusinessPage,
  IncorporateCompanyPage,
  RestructureCompanyPage,
  FranchiseBusinessPage,
  DissolveBusinessPage,
  CompanySearchPage,
  IncorporationResourcePage,
  FranchiseAnswerPage,
  UpdateAccountsPage,
  TaxReturnPage,
  AccountingSystemPage,
  StockControlPage,
  LogoDesignPage,
  TrademarkPage,
  CopyrightPage,
  PatentPage,
  FranchisorPage,
  CompanyLoanPage,
  OverdraftPage,
  SmeGrantsPage,
  BusinessLicencesPage,
  GovernmentRegistrationPage,
  DoingBusinessMalaysiaPage,
  MalaysiaCompanyPage,
  ForeignBranchPage,
  ManufacturingSarawakPage,
  ScoreInvestmentsPage,
  Mm2hPage,
  NiceClassificationPage,
  TrademarkResourcePage,
  FranchisorAnswerPage,
} from "./pages";
import HomePage from "./components/layout/home-page";
import ServicesPage from "./components/layout/services-page";
import { ServiceCategoryPage } from "./components/layout/service-category-page";

import { serviceCategories } from "./lib/service-categories";
import {
  incorporationBaseHref,
  incorporationPages,
} from "./lib/incorporation-pages";
import { franchiseBaseHref, franchiseAnswers } from "./lib/franchise-reading";
import { pageMetadata } from "./lib/page-metadata";

import {
  trademarkBaseHref,
  trademarkResourcePages,
} from "./lib/trademark-reading";
import {
  franchisorBaseHref,
  franchisorAnswers,
} from "./lib/franchisor-reading";

const corporateCategory = serviceCategories[0];
const detailPages = [
  ["register-business", RegisterBusinessPage],
  ["incorporate-company", IncorporateCompanyPage],
  ["restructure-company", RestructureCompanyPage],
  ["franchise-business", FranchiseBusinessPage],
  ["dissolve-business", DissolveBusinessPage],
  ["company-search", CompanySearchPage],
];
export const routes = [
  {
    path: "/",
    element: <HomePage />,
    title: "Infinity | Management Consultants",
    description:
      "Corporate secretarial and business consulting support in Malaysia.",
  },
  { path: "/services", element: <ServicesPage />, ...pageMetadata.services },
  ...serviceCategories.map((category) => ({
    path: category.href,
    element: <ServiceCategoryPage category={category} />,
    title: category.label + " | Infinity Management Consultants",
    description: category.description,
  })),
  ...detailPages.map(([slug, Page]) => ({
    path: `${corporateCategory.href}/${slug}`,
    element: <Page />,
    ...pageMetadata[slug],
  })),
  ...incorporationPages.map(({ slug, title }) => ({
    path: `${incorporationBaseHref}/${slug}`,
    element: <IncorporationResourcePage slug={slug} />,
    title: `${title} | Infinity Management Consultants`,
    description: pageMetadata["incorporate-company"].description,
  })),
  ...franchiseAnswers.map(({ slug, question }) => ({
    path: `${franchiseBaseHref}/${slug}`,
    element: <FranchiseAnswerPage slug={slug} />,
    title: `${question} | Infinity Management Consultants`,
    description: pageMetadata["franchise-business"].description,
  })),
  {
    path: "/services/accounts-taxation/update-accounts",
    element: <UpdateAccountsPage />,
    ...pageMetadata["update-accounts"],
  },
  {
    path: "/services/accounts-taxation/tax-return",
    element: <TaxReturnPage />,
    ...pageMetadata["tax-return"],
  },
  {
    path: "/services/accounts-taxation/accounting-system",
    element: <AccountingSystemPage />,
    ...pageMetadata["accounting-system"],
  },
  {
    path: "/services/accounts-taxation/stock-control",
    element: <StockControlPage />,
    ...pageMetadata["stock-control"],
  },
  {
    path: "/services/intellectual-property/logo-design",
    element: <LogoDesignPage />,
    ...pageMetadata["logo-design"],
  },
  {
    path: "/services/intellectual-property/trademark",
    element: <TrademarkPage />,
    ...pageMetadata["trademark"],
  },
  {
    path: "/services/intellectual-property/copyright",
    element: <CopyrightPage />,
    ...pageMetadata["copyright"],
  },
  {
    path: "/services/intellectual-property/patent",
    element: <PatentPage />,
    ...pageMetadata["patent"],
  },
  {
    path: "/services/intellectual-property/franchisor",
    element: <FranchisorPage />,
    ...pageMetadata["franchisor"],
  },
  {
    path: "/services/loan-licensing/company-loan",
    element: <CompanyLoanPage />,
    ...pageMetadata["company-loan"],
  },
  {
    path: "/services/loan-licensing/overdraft",
    element: <OverdraftPage />,
    ...pageMetadata["overdraft"],
  },
  {
    path: "/services/loan-licensing/sme-grant",
    element: <SmeGrantsPage />,
    ...pageMetadata["sme-grants"],
  },
  {
    path: "/services/loan-licensing/business-licenses",
    element: <BusinessLicencesPage />,
    ...pageMetadata["business-licences"],
  },
  {
    path: "/services/loan-licensing/government-registration",
    element: <GovernmentRegistrationPage />,
    ...pageMetadata["government-registration"],
  },
  {
    path: "/services/international/doing-business-malaysia",
    element: <DoingBusinessMalaysiaPage />,
    ...pageMetadata["doing-business-malaysia"],
  },
  {
    path: "/services/international/malaysia-company",
    element: <MalaysiaCompanyPage />,
    ...pageMetadata["malaysia-company"],
  },
  {
    path: "/services/international/foreign-branch",
    element: <ForeignBranchPage />,
    ...pageMetadata["foreign-branch"],
  },
  {
    path: "/services/international/manufacturing-sarawak",
    element: <ManufacturingSarawakPage />,
    ...pageMetadata["manufacturing-sarawak"],
  },
  {
    path: "/services/international/score-investments",
    element: <ScoreInvestmentsPage />,
    ...pageMetadata["score-investments"],
  },
  {
    path: "/services/international/malaysia-my-second-home",
    element: <Mm2hPage />,
    ...pageMetadata["malaysia-my-second-home"],
  },
  {
    path: "/services/intellectual-property/trademark/nice-classification",
    element: <NiceClassificationPage />,
    ...pageMetadata["nice-classification"],
  },
  ...trademarkResourcePages.map(({ slug, question }) => ({
    path: trademarkBaseHref + "/" + slug,
    element: <TrademarkResourcePage slug={slug} />,
    title: question + " | Infinity Management Consultants",
    description: pageMetadata.trademark.description,
  })),
  ...franchisorAnswers.map(({ slug, question }) => ({
    path: franchisorBaseHref + "/" + slug,
    element: <FranchisorAnswerPage slug={slug} />,
    title: question + " | Infinity Management Consultants",
    description: pageMetadata.franchisor.description,
  })),
  {
    path: "/news-events",
    element: <NewsEventsPage />,
    ...{
      title: "News & events | Infinity Management Consultants",
      description:
        "Explore Infinity’s archive of press coverage, advertising campaigns, conferences and team activities from 2006 to 2013.",
    },
  },
  {
    path: "/reading-room",
    element: <ReadingRoomPage />,
    ...{
      title: "Reading Room | Infinity Management Consultants",
      description:
        "Explore Infinity's Reading Room: archived articles on intellectual property, finance, marketing, human resources and management.",
    },
  },
  ...newsPages.map(({ slug, title, summary }) => ({
    path: "/news-events/" + slug,
    element: <ArchiveEntryPage slug={slug} />,
    title: title + " | Infinity Management Consultants",
    description: summary,
  })),
  ...readingCategoryPages.map(({ slug, title, description }) => ({
    path: "/reading-room/" + slug,
    element: <ReadingCategoryPage slug={slug} />,
    title: title + " | Reading Room | Infinity",
    description,
  })),
  ...readingArticlePages.map(({ category, slug, title, description }) => ({
    path: "/reading-room/" + category + "/" + slug,
    element: <ReadingArticlePage categorySlug={category} slug={slug} />,
    title: title + " | Infinity Reading Room",
    description,
  })),
];
