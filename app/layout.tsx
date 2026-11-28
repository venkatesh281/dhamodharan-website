import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Dhamodharan (தாமோதரன்) | Pure Mara Chekku Coconut Oil & Farm Produce",
  description:
    "100% Pure Cold-Pressed Mara Chekku Coconut Oil, Fresh Coconuts, Bananas, Banana Leaves & Saplings direct from our farms.",
  keywords: [
    "Mara Chekku Oil",
    "Wood Pressed Coconut Oil",
    "Cold Pressed Oil",
    "Tamil Nadu Farm",
    "Dhamodharan",
    "தாமோதரன்",
    "மரச்செக்கு எண்ணெய்",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#111815] overflow-x-hidden antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
