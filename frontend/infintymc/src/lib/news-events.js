import { archiveImages } from "./archive-images";
const training2013 = archiveImages["news-events/press-training-2013.jpg"];
const workshop2013 = archiveImages["news-events/press-workshop-2013.jpg"];
const expansion2010 = archiveImages["news-events/press-expansion-2010.jpg"];
const entrepreneurship2009 =
  archiveImages["news-events/press-entrepreneurship-2009.jpg"];
const promotion2008 = archiveImages["news-events/press-promotion-2008.jpg"];
const franchising2008 = archiveImages["news-events/press-franchising-2008.jpg"];
const trademarks2007 = archiveImages["news-events/press-trademarks-2007.jpg"];
const business2006 = archiveImages["news-events/press-business-2006.jpg"];
const financeCampaign = archiveImages["news-events/advertisement-f2010.jpg"];
const stressCampaign = archiveImages["news-events/advertisement-s2010.jpg"];
const growthCampaign = archiveImages["news-events/advertisement-w2010.jpg"];
const servicesCampaign = archiveImages["news-events/advertisement-all08.jpg"];
const bestDealCampaign =
  archiveImages["news-events/advertisement-csbestdeal08.jpg"];
const secretarialCampaign =
  archiveImages["news-events/advertisement-csads08.jpg"];
const accountsCampaign = archiveImages["news-events/advertisement-atads08.jpg"];
const ipCampaign = archiveImages["news-events/advertisement-ipads08.jpg"];
const loansCampaign = archiveImages["news-events/advertisement-llads08.jpg"];
const chineseCampaign = archiveImages["news-events/advertisement-chinese.jpg"];
const christmas = archiveImages["news-events/event-christmas.jpg"];
const sarawakExpo = archiveImages["news-events/event-swakexpo.jpg"];
const birthday2009 = archiveImages["news-events/event-bday09.jpg"];
const seminars2009 = archiveImages["news-events/event-seminaratt.jpg"];
const creative = archiveImages["news-events/event-creative.jpg"];
const franchiseConference = archiveImages["news-events/event-15th.jpg"];
const ipDay = archiveImages["news-events/event-enip.jpg"];
const franchiseExhibition =
  archiveImages["news-events/event-msiafranchise.jpg"];
const smeBank = archiveImages["news-events/event-smebank.jpg"];
const manufacturingSeminar = archiveImages["news-events/event-seminar.jpg"];
const birthday2008 = archiveImages["news-events/event-bday08.jpg"];
export const newsBaseHref = "/news-events";
export const archiveCategories = [
  {
    id: "press",
    label: "Press coverage",
    description: "Stories from the business pages.",
    detail:
      "Newspaper coverage of our services, training and business milestones.",
  },
  {
    id: "campaigns",
    label: "Campaigns & advertisements",
    description: "A look back at our campaigns.",
    detail: "Original artwork from our business support and service campaigns.",
  },
  {
    id: "events",
    label: "Events & activities",
    description: "People, connections and shared moments.",
    detail:
      "Conferences, exhibitions, learning opportunities and life within the team.",
  },
];
export const newsEntries = [
  {
    slug: "imtc-ubs-workshop-2013",
    category: "press",
    title: "英菲培训中心与 SAGE UBS 联办 IMTC-UBS 工作坊",
    dateLabel: "1 July 2013",
    source: "See Hua Daily News",
    summary:
      "Chinese-language coverage of the IMTC-UBS workshops, covering accounting, personnel and stock control management.",
    image: workshop2013,
    imageAlt:
      "See Hua Daily News clipping about the IMTC-UBS workshops, with a photograph of Stella Chong.",
  },
  {
    slug: "imtc-ubs-management-courses",
    category: "press",
    title:
      "Infinity Management Training Centre offers special IMTC-UBS management courses",
    dateLabel: "18 June 2013",
    source: "The Borneo Post",
    summary:
      "A look back at the training centre’s accounting, personnel and stock control workshops and its practical approach to learning.",
    image: training2013,
    imageAlt:
      "Borneo Post newspaper clipping about IMTC-UBS management courses, featuring Stella Chong.",
  },
  {
    slug: "grants-for-expansion-2010",
    category: "press",
    title: "IMC utilises grants for expansion",
    dateLabel: "22 August 2010",
    source: "The Borneo Post · archive listing",
    summary:
      "The archive records this Borneo Post headline and publication date. The accompanying Mind Your Business campaign artwork is preserved here; a copy of the full newspaper article is not available in this collection.",
    image: expansion2010,
    imageAlt:
      "Stella Chong beside Infinity’s Mind Your Business Blue Ocean Campaign 2010 artwork.",
    imageCaption:
      "Campaign artwork accompanying the archive listing; this image is not a scan of the newspaper article.",
  },
  {
    slug: "entrepreneurship-skills-2009",
    category: "press",
    title: "Tingkatkan kemahiran dalam bidang keusahawanan bersama IMC",
    dateLabel: "27 February 2009",
    source: "The Borneo Post",
    summary:
      "Malay-language newspaper coverage of entrepreneurship skills and business support with IMC.",
    image: entrepreneurship2009,
    imageAlt:
      "Malay-language newspaper clipping about building entrepreneurship skills with IMC.",
  },
  {
    slug: "eighteen-month-promotion-2008",
    category: "press",
    title: "Infinity Management Consultants embarks on 18-month promotion",
    dateLabel: "1 October 2008",
    source: "The Borneo Post",
    summary:
      "An archived newspaper report on Infinity’s eighteen-month promotional campaign.",
    image: promotion2008,
    imageAlt:
      "Newspaper clipping announcing Infinity Management Consultants’ eighteen-month promotion.",
  },
  {
    slug: "franchising-opportunities-2008",
    category: "press",
    title: "Franchising offers huge opportunities",
    dateLabel: "28 September 2008",
    source: "The Borneo Post",
    summary:
      "Newspaper coverage exploring franchising as a route to business development.",
    image: franchising2008,
    imageAlt:
      "Borneo Post newspaper clipping titled Franchising offers huge opportunities.",
  },
  {
    slug: "trademark-services-2007",
    category: "press",
    title: "英菲商管顾问：为东马商家搭建商标注册桥梁",
    dateLabel: "28 May 2007",
    source: "International Times",
    summary:
      "Chinese-language coverage of local trademark registration support for businesses in East Malaysia.",
    image: trademarks2007,
    imageAlt:
      "International Times clipping about Infinity’s trademark registration services in East Malaysia.",
  },
  {
    slug: "business-support-2006",
    category: "press",
    title: "英菲商业管理顾问：为中小企业建造商海桥梁",
    dateLabel: "10 July 2006",
    source: "International Times",
    summary:
      "An early Chinese-language feature on Infinity Management Consultants and its support for small and medium enterprises.",
    image: business2006,
    imageAlt:
      "International Times newspaper feature about Infinity Management Consultants and small business support.",
  },
  {
    slug: "mind-your-business-finance",
    category: "campaigns",
    title: "Mind Your Business: stop frowning, start smiling",
    dateLabel: "2010",
    source: "Mind Your Business campaign",
    summary:
      "Archived campaign artwork introducing business loans, SME grants and debt restructuring support.",
    image: financeCampaign,
    imageAlt:
      "Mind Your Business 2010 advertisement with a yellow face and information about finance support.",
  },
  {
    slug: "mind-your-business-stress",
    category: "campaigns",
    title: "Mind Your Business: stop pressure, start relax",
    dateLabel: "2010",
    source: "Mind Your Business campaign",
    summary:
      "A second design from the campaign, focusing on business finance and reducing financial pressure.",
    image: stressCampaign,
    imageAlt:
      "Mind Your Business 2010 advertisement showing the word stress behind a red prohibition sign.",
  },
  {
    slug: "mind-your-business-growth",
    category: "campaigns",
    title: "Mind Your Business: stop worry, start anew",
    dateLabel: "2010",
    source: "Mind Your Business campaign",
    summary:
      "The campaign’s goldfish illustration presents a visual message about making room for business growth.",
    image: growthCampaign,
    imageAlt:
      "Mind Your Business 2010 advertisement showing a goldfish outgrowing its bowl.",
  },
  {
    slug: "business-services-campaign-2008",
    category: "campaigns",
    title: "Business support, from A to D",
    dateLabel: "2008",
    source: "Service campaign",
    summary:
      "An overview of the corporate secretarial, accounts and taxation, intellectual property, and loan and licensing services featured in the campaign.",
    image: servicesCampaign,
    imageAlt:
      "Burgundy campaign artwork displaying four business service divisions and a historical voucher promotion.",
  },
  {
    slug: "best-deal-campaign-2008",
    category: "campaigns",
    title: "Best Deal: business buying and selling",
    dateLabel: "2008",
    source: "Corporate secretarial campaign",
    summary:
      "An archived advertisement from the corporate secretarial service campaign.",
    image: bestDealCampaign,
    imageAlt:
      "Historical Best Deal advertisement for business buying and selling support.",
  },
  {
    slug: "corporate-secretarial-campaign-2008",
    category: "campaigns",
    title: "The first door to a world of opportunity",
    dateLabel: "2008",
    source: "Corporate secretarial campaign",
    summary:
      "Original promotional artwork for Infinity’s corporate secretarial services.",
    image: secretarialCampaign,
    imageAlt:
      "Archived corporate secretarial advertisement from the 2008 service campaign.",
  },
  {
    slug: "accounts-taxation-campaign-2008",
    category: "campaigns",
    title: "Accounts & taxation",
    dateLabel: "2008",
    source: "Accounts and taxation campaign",
    summary:
      "A historical advertisement for the accounts and taxation division.",
    image: accountsCampaign,
    imageAlt: "Archived accounts and taxation service advertisement.",
  },
  {
    slug: "intellectual-property-campaign-2008",
    category: "campaigns",
    title: "Protect your trademark",
    dateLabel: "2008",
    source: "Intellectual property campaign",
    summary:
      "Promotional artwork highlighting the intellectual property division and trademark services.",
    image: ipCampaign,
    imageAlt:
      "Archived intellectual property advertisement featuring trademark protection.",
  },
  {
    slug: "loan-licensing-campaign-2008",
    category: "campaigns",
    title: "Loan & licensing",
    dateLabel: "2008",
    source: "Loan and licensing campaign",
    summary: "Original artwork from the loan and licensing service campaign.",
    image: loansCampaign,
    imageAlt:
      "Archived loan and licensing advertisement from the 2008 campaign.",
  },
  {
    slug: "chinese-language-service-campaign",
    category: "campaigns",
    title: "Business services: Chinese-language advertisement",
    dateLabel: "Undated",
    source: "Service campaign",
    summary:
      "A Chinese-language advertisement preserved in the company’s campaign collection.",
    image: chineseCampaign,
    imageAlt:
      "Chinese-language promotional artwork for Infinity Management Consultants’ business services.",
  },
  {
    slug: "christmas-eve-2009",
    category: "events",
    title: "Christmas Eve at the office",
    dateLabel: "2009",
    source: "Team activities",
    summary: "Photographs from the team’s Christmas Eve office party.",
    image: christmas,
    imageAlt: "Photo collage from Infinity’s 2009 Christmas Eve office party.",
  },
  {
    slug: "sarawak-franchise-expo-2009",
    category: "events",
    title: "Expo Franchise Sarawak",
    dateLabel: "29–31 October 2009",
    source: "Kuching Waterfront",
    summary:
      "A photo collection from Expo Franchise Sarawak at the Kuching Waterfront.",
    image: sarawakExpo,
    imageAlt:
      "Photo collage from Expo Franchise Sarawak at Kuching Waterfront in October 2009.",
  },
  {
    slug: "principal-birthday-2009",
    category: "events",
    title: "Celebrating our principal’s birthday",
    dateLabel: "2009",
    source: "Team activities",
    summary: "An in-house celebration with the Infinity team.",
    image: birthday2009,
    imageAlt:
      "Team photographs from the principal’s birthday celebration in 2009.",
  },
  {
    slug: "seminars-2009",
    category: "events",
    title: "Learning and connecting through seminars",
    dateLabel: "2009",
    source: "Seminars & professional development",
    summary: "Photographs collected from seminars attended during 2009.",
    image: seminars2009,
    imageAlt:
      "Collage documenting seminars attended by the Infinity team in 2009.",
  },
  {
    slug: "media-team-creativity",
    category: "events",
    title: "A little creativity from our media team",
    dateLabel: "2009 archive",
    source: "Team activities",
    summary:
      "A creatively edited photograph from the media team, included in the 2009 event collection.",
    image: creative,
    imageAlt: "Creative photo artwork produced by Infinity’s media team.",
  },
  {
    slug: "international-franchise-conference-2008",
    category: "events",
    title: "15th International Franchise Conference",
    dateLabel: "1–3 August 2008",
    source: "PWTC, Kuala Lumpur",
    summary:
      "Photographs from the fifteenth International Franchise Conference at PWTC.",
    image: franchiseConference,
    imageAlt:
      "Event photographs from the fifteenth International Franchise Conference at PWTC in 2008.",
  },
  {
    slug: "franchise-malaysia-exhibition-2008",
    category: "events",
    title: "Franchise Malaysia International Exhibition & Conference",
    dateLabel: "1–3 August 2008",
    source: "Franchise Malaysia",
    summary:
      "A look back at the Franchise Malaysia International Exhibition and Conference.",
    image: franchiseExhibition,
    imageAlt:
      "Photographs from the Franchise Malaysia International Exhibition and Conference in August 2008.",
  },
  {
    slug: "sarawak-manufacturing-seminar-2008",
    category: "events",
    title: "Sarawak Manufacturing Services Sector seminar",
    dateLabel: "17–18 July 2008",
    source: "Industry seminar",
    summary:
      "Photographs from the seminar on Sarawak’s manufacturing services sector.",
    image: manufacturingSeminar,
    imageAlt:
      "Photo collage from the Sarawak Manufacturing Services Sector seminar in July 2008.",
  },
  {
    slug: "sme-bank-marketing-programme-2008",
    category: "events",
    title: "Program Pemasaran SME Bank",
    dateLabel: "15 May 2008",
    source: "SME Bank programme",
    summary: "Photographs from SME Bank’s marketing programme.",
    image: smeBank,
    imageAlt: "Photographs from Program Pemasaran SME Bank in May 2008.",
  },
  {
    slug: "national-intellectual-property-day-2008",
    category: "events",
    title: "National Intellectual Property Day",
    dateLabel: "24–27 April 2008",
    source: "KLCC, Kuala Lumpur",
    summary:
      "A photo collection from National Intellectual Property Day at KLCC.",
    image: ipDay,
    imageAlt:
      "Photographs from National Intellectual Property Day at KLCC in April 2008.",
  },
  {
    slug: "principal-birthday-2008",
    category: "events",
    title: "A birthday celebration with the team",
    dateLabel: "2008",
    source: "Team activities",
    summary:
      "Memories from an in-house celebration of the principal’s birthday.",
    image: birthday2008,
    imageAlt:
      "Photo collage from the principal’s birthday celebration with the team in 2008.",
  },
];
export const featuredNews = newsEntries.find(
  ({ slug }) => slug === "imtc-ubs-management-courses",
);
