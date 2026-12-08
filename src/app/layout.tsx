import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { SmoothScrollProvider } from "@/components/animations/smooth-scroll-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { SkipLink } from "@/components/ui/skip-link";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mohamed Shafee M — Full-Stack Developer & AI Engineer",
    template: "%s | Mohamed Shafee M",
  },
  description:
    "Independent Full-Stack Developer and AI Engineer based in Chennai, building modern web applications, intelligent software, SaaS products, and practical business solutions.",
  openGraph: {
    title: "Mohamed Shafee M — Full-Stack Developer & AI Engineer",
    description:
      "Independent Full-Stack Developer and AI Engineer based in Chennai, building modern web applications, intelligent software, SaaS products, and practical business solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Mohamed Shafee M",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Shafee M — Full-Stack Developer & AI Engineer",
    description:
      "Independent Full-Stack Developer and AI Engineer based in Chennai, building modern web applications, intelligent software, SaaS products, and practical business solutions.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090D1A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SkipLink />
        <SmoothScrollProvider>
          <SiteHeader />
          <main id="main-content" className="min-w-0 flex-1 overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
