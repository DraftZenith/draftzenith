import { createFileRoute } from "@tanstack/react-router";
import { BookTranslationPage } from "./services.$slug";

export const Route = createFileRoute("/book-translation")({
  head: () => ({
    meta: [
      { title: "Book Translation | Human-Led Translation for Authors | Draft Zenith" },
      { name: "description", content: "Human-led book translation from any language into any language. Protect your voice, meaning and manuscript privacy with a carefully scoped translation project." },
      { property: "og:title", content: "Book Translation | Draft Zenith" },
      { property: "og:description", content: "Your story can travel into another language without losing your voice. Human translation, manuscript confidentiality and a clear quote before work begins." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://draftzenith.authorbloomcircle.workers.dev/book-translation" }],
  }),
  component: BookTranslationPage,
});
