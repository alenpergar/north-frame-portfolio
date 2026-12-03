import { Geist, Geist_Mono, Hedvig_Letters_Serif, Host_Grotesk } from "next/font/google";

// Dark Plate: Hedvig Letters Serif for headlines and prices, Host Grotesk for
// everything read or pressed. latin-ext carries the Slovene characters.
export const hedvig = Hedvig_Letters_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-hedvig",
  display: "swap",
});

export const host = Host_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-host",
  display: "swap",
});

// Used only by older components that no page imports;
// not preloaded, so public pages do not download them.
export const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
  preload: false,
});

export const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const fontVariables = [hedvig, host, geist, geistMono].map((f) => f.variable).join(" ");
