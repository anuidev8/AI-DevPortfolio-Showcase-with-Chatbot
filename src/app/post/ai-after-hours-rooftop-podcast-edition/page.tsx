import localFont from "next/font/local";
import RooftopPresentation from "@/components/rooftop-presentation/RooftopPresentation";

// Montserrat matches the speaker posters; Inter is the body copy; Barlow Condensed sets the roles on the cover.
const display = localFont({ src: "../../fonts/Montserrat.ttf", weight: "100 900", variable: "--deck-display" });
const body = localFont({ src: "../../fonts/Inter.woff2", weight: "100 900", variable: "--deck-body" });
const condensed = localFont({ src: "../../fonts/BarlowCondensed-700.woff2", weight: "700", variable: "--deck-cond" });

export default function AiAfterHoursRooftopPage() {
  return <RooftopPresentation fontClassName={`${display.variable} ${body.variable} ${condensed.variable}`} />;
}
