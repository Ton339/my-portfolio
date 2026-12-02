import type { Metadata } from "next";
import { Geist, Geist_Mono, Anton } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.sithachad.site"),
  alternates: { canonical: "/" },
  title: "Sithachad Krachaisri | Business Analyst & Developer",
  description:
    "Portfolio of Sithachad Krachaisri, a Full-Stack Developer and Business Analyst in web development, database optimization, and UX/UI design.",
  keywords: [
    "Sithachad Krachaisri",
    "Full-Stack Developer",
    "Business Analyst",
    "Software Engineer",
    "Next.js",
    "NestJS",
    "Laravel",
    "Portfolio",
  ],
  authors: [{ name: "Sithachad Krachaisri" }],
  openGraph: {
    title: "Sithachad Krachaisri | Business Analyst & Developer",
    description:
      "Versatile Full-Stack Developer and Business Analyst with experience in Next.js, NestJS, Laravel, and UX/UI Design.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sithachad Krachaisri | Business Analyst & Developer",
    description:
      "Versatile Full-Stack Developer and Business Analyst with experience in Next.js, NestJS, Laravel, and UX/UI Design.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://portfolio.sithachad.site/#person",
      name: "Sithachad Krachaisri",
      alternateName: "สิษฐเชษฐ์ กระจายศรี",
      image: "https://portfolio.sithachad.site/portrait.webp",
      url: "https://portfolio.sithachad.site",
      jobTitle: "Business Analyst & Full-Stack Developer",
      sameAs: [
        "https://github.com/Ton339",
        "https://www.linkedin.com/in/sithachad-krachaisri-654574411/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://portfolio.sithachad.site/#website",
      url: "https://portfolio.sithachad.site",
      name: "Sithachad Krachaisri | Portfolio",
      author: { "@id": "https://portfolio.sithachad.site/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
        {process.env.NODE_ENV === "production" && <SpeedInsights />}
      </body>
    </html>
  );
}
