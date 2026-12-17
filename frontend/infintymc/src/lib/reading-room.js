import { archiveImages } from "./archive-images";
const businessNewsImage = archiveImages["reading-room/business-news.jpg"];
const intellectualPropertyImage =
  archiveImages["reading-room/intellectual-property.jpg"];
const financeImage = archiveImages["reading-room/finance.jpg"];
const marketingImage = archiveImages["reading-room/marketing.jpg"];
const humanResourcesImage = archiveImages["reading-room/human-resources.jpg"];
const managementImage = archiveImages["reading-room/management.jpg"];
import articles from "./reading-room-articles.json";
export const readingRoomHref = "/reading-room";
export const readingCategories = [
  {
    slug: "business-news",
    title: "Latest Business News",
    description:
      "News and developments from the business community. This section is ready for future additions to the collection.",
    image: businessNewsImage,
  },
  {
    slug: "intellectual-property",
    title: "Intellectual Property",
    description:
      "Ideas, identities and creative work: explore intellectual property, logo design and the creative industry.",
    image: intellectualPropertyImage,
  },
  {
    slug: "finance",
    title: "Finance",
    description:
      "Perspectives on business accounts, outsourcing, cost management and taxation.",
    image: financeImage,
  },
  {
    slug: "marketing",
    title: "Marketing",
    description:
      "Communicate benefits, understand buyers and build better customer relationships.",
    image: marketingImage,
  },
  {
    slug: "human-resources",
    title: "Human Resources",
    description:
      "Archived perspectives on employment relationships and listening to customers.",
    image: humanResourcesImage,
  },
  {
    slug: "management",
    title: "Management",
    description:
      "Business fundamentals, organisation, teamwork, location planning and succession.",
    image: managementImage,
  },
];
export const readingArticles = articles;
export function articlesForCategory(category) {
  return readingArticles.filter((article) => article.category === category);
}
export function readingArticleHref(article) {
  return `${readingRoomHref}/${article.category}/${article.slug}`;
}
export function readingMinutes(article) {
  return Math.max(1, Math.ceil(article.wordCount / 200));
}
