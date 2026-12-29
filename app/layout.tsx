import type { Metadata, Viewport } from "next";
import { Quicksand, Poppins } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";
import { cn } from "@/lib/utils";
import Footer from "./navbar/Footer";
import MobileDock from "./navbar/mobile-dock";
import Navbar from "./navbar";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import Script from "next/script";
import SoundListener from "./components/SoundListener";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saketh-kusuma.vercel.app"),

  applicationName: "Saketh Kusuma Portfolio",

  title: {
    default: "Saketh Kusuma | Software Developer | React, Next.js & Java",
    template: "%s | Saketh Kusuma",
  },

  description:
    "Portfolio of Saketh Kusuma, a Software Developer specializing in React, Next.js, Java, Node.js, MongoDB, and AWS. Explore projects, technical blogs, and software engineering expertise.",

  keywords: [
    "Saketh Kusuma",
    "Software Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Java Developer",
    "Node.js",
    "MongoDB",
    "AWS",
    "TypeScript",
    "JavaScript",
    "Portfolio",
    "Web Developer",
  ],

  authors: [
    {
      name: "Saketh Kusuma",
      url: "https://saketh-kusuma.vercel.app",
    },
  ],

  creator: "Saketh Kusuma",

  publisher: "Saketh Kusuma",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Saketh Kusuma | Software Developer",
    description:
      "Portfolio showcasing projects, blogs, and software engineering expertise.",
    url: "https://saketh-kusuma.vercel.app",
    siteName: "Saketh Kusuma Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Saketh Kusuma Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Saketh Kusuma | Software Developer",
    description:
      "Portfolio showcasing projects, blogs, and software engineering expertise.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE",
  //   other: {
  //     "msvalidate.01": "YOUR_BING_VERIFICATION_CODE",
  //   },
  // },

  category: "technology",
};

/* `viewportFit: "cover"` is what makes `env(safe-area-inset-*)` resolve to real
   values — without it the mobile dock sits under the iOS home indicator. */
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        suppressHydrationWarning
        data-scroll-behavior="smooth"
        className={cn(
          "h-full",
          "antialiased",
          quicksand.className,
          quicksand.variable,
          poppins.variable,
        )}
      >
        {/* The bottom padding reserves room for the fixed mobile dock. It lives on
            <body> rather than <main> so the space is added *after* the footer —
            padding on <main> only shifts its own content and still leaves the
            footer (and, on a page too short to scroll, a form's submit button)
            sitting underneath the dock. */}
        <body
          className={cn(
            "relative min-h-full flex flex-col bg-background",
            "pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-0",
          )}
        >
          <Script
            id="schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Person",
                    name: "Saketh Kusuma",
                    url: "https://saketh-kusuma.vercel.app",
                    image: "https://saketh-kusuma.vercel.app/avatar-hero2.jpeg",
                    jobTitle: "Software Developer",
                    sameAs: [
                      "https://github.com/Saketh-Kusuma",
                      "https://www.linkedin.com/in/saketh-kusuma/",
                    ],
                  },
                  {
                    "@type": "WebSite",
                    name: "Saketh Kusuma Portfolio",
                    url: "https://saketh-kusuma.vercel.app",
                    description:
                      "Portfolio showcasing projects, blogs, and software engineering expertise.",
                  },
                ],
              }),
            }}
          />
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <Navbar />

            <main className="flex-1 flex flex-col w-full">{children}</main>

            <Footer />

            <MobileDock />

            <Toaster
              position="bottom-right"
              richColors
              mobileOffset={{ bottom: "6rem" }}
            />
          </ThemeProvider>
          <SoundListener />
        </body>
      </html>
    </ViewTransitions>
  );
}
