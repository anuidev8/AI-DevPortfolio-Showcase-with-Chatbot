import type { Metadata, Viewport } from "next";
import { pageMetadata } from "@/lib/seo";

const base = pageMetadata({
  title: "AI After Hours: Rooftop Podcast Edition",
  description:
    "4 voces, 1 noche. Los speakers de AI After Hours en Medellín muestran su trabajo, workflows y herramientas de IA. 9 de diciembre, Rooftop La Rock.",
  path: "/post/ai-after-hours-rooftop-podcast-edition",
  type: "article",
  locale: "es_CO",
});
const image = { url: "/events/rooftop-edition/og.jpg", width: 1200, height: 676, alt: "AI After Hours, Rooftop Podcast Edition" };

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [image] },
  twitter: { ...base.twitter, images: [image.url] },
};

export const viewport: Viewport = { themeColor: "#08061f" };

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
