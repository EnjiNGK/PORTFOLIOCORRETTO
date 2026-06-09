import { createFileRoute } from "@tanstack/react-router";
import { DimensionExperience } from "@/components/DimensionExperience";
import { end } from "@/lib/dimensions";

export const Route = createFileRoute("/end")({
  component: EndPage,
  head: () => ({
    meta: [
      { title: "End.dev — Oltre il vuoto" },
      {
        name: "description",
        content:
          "Una dimensione parallela. Architetture cristalline sospese nel vuoto, lavori scolpiti tra silenzio e luce.",
      },
      { property: "og:title", content: "End.dev — Oltre il vuoto" },
      {
        property: "og:description",
        content: "Cristallino, sospeso, silenzioso. Il lato End del web premium.",
      },
    ],
  }),
});

function EndPage() {
  return <DimensionExperience content={end} />;
}
