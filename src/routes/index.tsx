import { createFileRoute } from "@tanstack/react-router";
import { DimensionExperience } from "@/components/DimensionExperience";
import { nether } from "@/lib/dimensions";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Nether.dev — Oltre i blocchi" },
      {
        name: "description",
        content:
          "Un portfolio cinematografico che non si visita: si attraversa. Esperienze web premium forgiate blocco dopo blocco.",
      },
      { property: "og:title", content: "Nether.dev — Oltre i blocchi" },
      {
        property: "og:description",
        content: "Forgiato come nessun altro. Entra nel lato premium del web.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=VT323&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
});

function Index() {
  return <DimensionExperience content={nether} />;
}
