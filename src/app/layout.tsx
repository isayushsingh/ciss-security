import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Inter has no Devanagari glyphs, so Hindi text falls through to this font.
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Runs before first paint: enables reveal animations, sets <html lang>, and
// sends returning visitors who chose Hindi from "/" straight to "/hi".
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var p=location.pathname;var hi=p==='/hi'||p.indexOf('/hi/')===0;d.lang=hi?'hi':'en';if(p==='/'&&localStorage.getItem('ciss-lang')==='hi'){location.replace('/hi'+location.hash);}}catch(e){}})();`;

export const viewport: Viewport = {
  themeColor: "#f6f6f3",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cisskanpur.vercel.app"),
  title: {
    default: "Civil Industrial Security Services (CISS) Kanpur",
    template: "%s | CISS Kanpur",
  },
  description:
    "Leading security guard services in Kanpur offering armed guards, VIP protection, industrial security, and event management. Trusted by 100+ clients since 2004.",
  keywords: [
    "security guards kanpur",
    "armed security services",
    "industrial security agency",
    "VIP protection kanpur",
    "CISS security",
    "private security company uttar pradesh",
    "security agency near me",
  ],
  authors: [{ name: "CISS Kanpur" }],
  creator: "CISS Kanpur",
  publisher: "CISS Kanpur",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Civil Industrial Security Services (CISS) Kanpur",
    description: "Uncompromising security solutions led by Ex-Defense personnel. Armed guards, industrial safety, and VIP protection.",
    url: "https://cisskanpur.vercel.app",
    siteName: "CISS Kanpur",
    images: [
      {
        url: "/assets/header.jpg",
        width: 1024,
        height: 576,
        alt: "CISS Security Guards",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CISS Kanpur - Premier Security Services",
    description: "Elite security personnel and industrial surveillance in Kanpur.",
    images: ["/assets/header.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${devanagari.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <meta name="google-site-verification" content="ysvLfo78wGtT_a5QiZouJ83_gU3DFz2UqNEoZgT96T4" />
      </head>
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
