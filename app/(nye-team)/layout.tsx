import type { Metadata } from "next";
import { Comfortaa, Fuzzy_Bubbles, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "@phosphor-icons/web/regular/style.css";
import "../(nye)/_design/tokens.css";
import "../(nye)/_design/components.css";
import { EVENT_NAME } from "../(nye)/event";

// The recruitment pages for the New Year's Eve Gala: /nye/sales for the phone team and
// /nye/partners for community partners. They share the Event Page's design system (Casino Night)
// but have their own root layout so the Meta Pixel never loads here: recruits stay out of the
// ticket ad audiences, and nothing typed into the signup forms can reach Meta. The pages are
// unlisted: no search indexing, and /nye doesn't link to them.

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const comfortaa = Comfortaa({ subsets: ["latin"], variable: "--font-comfortaa" });
const fuzzyBubbles = Fuzzy_Bubbles({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-fuzzy-bubbles",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://events.onehouseproject.com"),
  title: `${EVENT_NAME} | One House Project`,
  robots: { index: false, follow: false },
};

export default function NyeTeamLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${comfortaa.variable} ${fuzzyBubbles.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
