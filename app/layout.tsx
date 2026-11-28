import type { Metadata, Viewport } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/jost";
import "@fontsource/tiro-devanagari-hindi/400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Teena & Hitesh · 02.12.2026",
  description: "Teena Babani weds Hitesh Harplani. Join us in Jodhpur for the celebration.",
  openGraph: { title: "Teena & Hitesh · 02.12.2026", description: "You are warmly invited to our wedding.", images: ["/photos/arch2.jpg"] },
};
export const viewport: Viewport = { themeColor: "#6e1626" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
