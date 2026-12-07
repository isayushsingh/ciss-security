import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { dictionaries } from "@/i18n/dictionaries";
import { SITE_URL } from "@/i18n/config";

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

const { meta } = dictionaries.en;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: meta.title,
    template: "%s | CISS Kanpur",
  },
  description: meta.description,
  applicationName: "CISS Kanpur",
  keywords: [
    "security guard services in Kanpur",
    "security agency in Kanpur",
    "security guards Kanpur",
    "PSARA licensed security agency",
    "armed security guards Kanpur",
    "lady security guards Kanpur",
    "bouncers in Kanpur",
    "industrial security Kanpur",
    "security company Kidwai Nagar",
    "private security agency Uttar Pradesh",
    "सिक्योरिटी गार्ड कानपुर",
    "सुरक्षा एजेंसी कानपुर",
  ],
  authors: [{ name: "Civil Industrial Security Services" }],
  creator: "Civil Industrial Security Services",
  publisher: "Civil Industrial Security Services",
  category: "business",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: SITE_URL,
    siteName: "CISS Kanpur",
    images: [
      {
        url: "/assets/header.jpg",
        width: 1024,
        height: 576,
        alt: "CISS security guards, Kanpur",
      },
    ],
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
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
  // Location hints for search engines.
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Kanpur",
    "geo.position": "26.427924;80.324010",
    ICBM: "26.427924, 80.324010",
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
        {children}
      </body>
    </html>
  );
}
