import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Edama — Bespoke Joinery & Interior Fit-Out, Muscat",
    template: "%s | Edama",
  },
  description: "Edama crafts bespoke kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman. CNC-cut MDF/MR-MDF precision meets artisanal finishing.",
  keywords: [
    "bespoke joinery",
    "custom kitchens",
    "bedroom joinery",
    "TV feature walls",
    "interior fit-out",
    "CNC cutting",
    "MDF",
    "MR-MDF",
    "Muscat",
    "Oman",
    "Edama",
  ],
  authors: [{ name: "Edama" }],
  creator: "Edama",
  publisher: "Edama",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_OM",
    url: "https://edama.om",
    siteName: "Edama",
    title: "Edama — Bespoke Joinery & Interior Fit-Out, Muscat",
    description: "Edama crafts bespoke kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman.",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Edama workshop craftsmanship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edama — Bespoke Joinery & Interior Fit-Out, Muscat",
    description: "Edama crafts bespoke kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman.",
    images: ["/og-default.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFBF7" },
    { media: "(prefers-color-scheme: dark)", color: "#141311" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PP+Neue+Montreal:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg font-body">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
