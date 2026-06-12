import type { Metadata } from "next";
import { Fraunces, Inter, Parisienne } from "next/font/google";
import "./globals.css";

// Fallback serif (closest free match to Fragment Serif).
// The real Fragment Serif is loaded via @font-face in globals.css
// once the font files are placed in public/fonts/ — see public/fonts/README.md
const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

// Cursive accent font (agent name on the home page)
const script = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Abraham Estates | Real Estate in Trinidad & Tobago",
  description:
    "Find your next home in Trinidad & Tobago with David Abraham. Properties for sale and rent across Port of Spain, Chaguanas, San Fernando and beyond.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${script.variable}`}
    >
      <body className="bg-ink text-cream font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
