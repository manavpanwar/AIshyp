import { buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Culture & Careers @ AI Shyp | Life, Engineering Values & Open Roles",
  description:
    "Explore life at AI Shyp: our high-ownership engineering culture, core values, team perks, and open career roles building India's white-label logistics OS.",
  path: "/culture",
  images: ["/aishiplogo.png"],
});

export default function CultureLayout({ children }) {
  return children;
}

