import { ORG_ID, SITE_URL } from "~~/content/site";

type Node = Record<string, unknown>;

/** Adds schema.org nodes to the page as one @graph. Nodes link to the
 *  organisation and website declared in app.vue by their @id. */
export function useSchema(nodes: Node[]) {
  useHead({
    script: [{ type: "application/ld+json", innerHTML: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }) }],
  });
}

export const abs = (path: string) => new URL(path, SITE_URL).toString();
export const orgRef = { "@id": ORG_ID };

export function breadcrumbNode(items: { name: string; to: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.to) })),
  };
}

export function faqNode(faqs: { question: string; answer: string }[]): Node {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** Title, description and a 1200×630 share image for a page. */
export function usePageSeo(o: { title: string; description: string; image?: string; absoluteTitle?: boolean }) {
  const image = abs(o.image ?? "/og/default.png");
  useSeoMeta({
    title: o.title,
    titleTemplate: o.absoluteTitle ? "%s" : undefined,
    description: o.description,
    ogTitle: o.title,
    ogDescription: o.description,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: o.title,
    twitterCard: "summary_large_image",
    twitterImage: image,
  });
}
