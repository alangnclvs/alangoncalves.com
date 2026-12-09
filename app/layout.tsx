import type { Metadata } from "next";
import { SiteFooter } from "@/components/site_footer";
import { SiteHeader } from "@/components/site_header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alan Gonçalves · AI Engineer",
  description:
    "AI Engineer with three years in backend and AI engineering. I build LLM applications: agent workflows, RAG over internal knowledge, and LLM tracing for cost and latency.",
  icons: {
    icon: "/assets/mark/favicon-32.png",
    apple: "/assets/mark/favicon-180.png",
  },
};

// Runs before the first paint: applies the light theme only if Alan's visitor chose it on the switch.
// Dark is the default and the OS setting is never read.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* The design system: tokens, fonts, the star, the torn rule and the page texture. It lives in public/ so its relative url()s keep working.
            React 19 hoists and orders this tag (precedence), the way the Next.js CSS guide allows for external stylesheets. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/tokens.css" precedence="default" />
        <link rel="preload" href="/fonts/ArchivoDisplay-Black.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="page">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
