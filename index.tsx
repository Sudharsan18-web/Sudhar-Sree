import { createFileRoute } from "@tanstack/react-router";
import { Game } from "../components/game/Game";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GALAXY STRIKE — Defend the galaxy" },
      {
        name: "description",
        content:
          "One ship. Endless enemies. Play GALAXY STRIKE, a neon arcade space shooter, on desktop or mobile.",
      },
      { property: "og:title", content: "GALAXY STRIKE — Defend the galaxy" },
      {
        property: "og:description",
        content: "Suit up. Strike back. Survive. A free, fast-paced arcade space shooter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Game,
});
