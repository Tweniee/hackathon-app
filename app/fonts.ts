// src/app/fonts.ts
import localFont from "next/font/local";

export const etihadAlits = localFont({
  src: [
    {
      path: "../public/fonts/EtihadAlits/etihadaltis-text_v3-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/EtihadAlits/EtihadAltis-Medium_V3.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/EtihadAlits/EtihadAltis-Bold_V3.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-etihad-alits",
  display: "swap",
});
