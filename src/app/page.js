import Main from "./components/Main";
import { buildPageMetadata, getSpeakableSchema } from "../lib/seo";
import { buildFaqSchema, faqItems } from "../data/faq";

export const metadata = buildPageMetadata({
  title: "White Label Logistics Portal India | 0% Commission",
  description:
    "Launch white-label shipping aggregator software on your domain in 5 mins with 14+ courier APIs, WhatsApp NDR, T+1 COD remittance, and 0% split.",
  path: "/",
  images: ["/og-banner.png"],
});

export default function Home() {
  const homeFaqSchema = buildFaqSchema(faqItems.slice(0, 4));
  const speakableSchema = getSpeakableSchema(["#geo-direct-answer", ".geo-speakable"]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <Main />
    </>
  );
}
