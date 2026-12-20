import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { cdnFallbackScript } from "./asset";
import { GTM_ADS_ID, GTM_ID, revealScript, trackingScript } from "./analytics";
import "./globals.css";

const satoshi = localFont({src: [{path: "./fonts/Satoshi-400.woff2", weight: "400"}, {path: "./fonts/Satoshi-500.woff2", weight: "500"}, {path: "./fonts/Satoshi-700.woff2", weight: "700"}, {path: "./fonts/Satoshi-900.woff2", weight: "900"}], display: "swap", variable: "--font-satoshi"});

const siteUrl = "https://amirraza.me";
const shareTitle = "Amir Raza | Shopify & Performance Marketing";
const shareDescription = "Shopify store design, Meta, Google and TikTok Ads, and conversion optimization for ecommerce brands. Book a free strategy call.";
const shareImage = {
  url: "/og/amir-raza-brand-card.jpg",
  width: 1200,
  height: 630,
  alt: "Amir Raza, Shopify and performance marketing specialist, on a white and lavender background.",
};

export const metadata: Metadata = {
  verification: { other: { "p:domain_verify": "370d967fe312cf1b3791c50b9e7bf7f5" } },
  metadataBase: new URL(siteUrl),
  title: { default: "Amir Raza | Shopify Expert & Meta Ads Specialist in Pakistan", template: "%s | Amir Raza" },
  description: "Shopify expert and Meta Ads specialist in Karachi: 6,369 verified purchases at 4.65X average ROAS and 30 stores built. Free consultation.",
  applicationName: "Amir Raza",
  category: "Ecommerce marketing",
  formatDetection: { telephone: false, email: false, address: false },
  keywords: ["Amir Raza", "Shopify expert Pakistan", "Shopify developer Karachi", "ecommerce consultant Pakistan", "TikTok ads Pakistan", "Google Ads expert Pakistan", "WooCommerce developer Pakistan", "Meta Ads manager", "performance marketing Karachi", "Shopify store development", "Daraz store management", "ecommerce growth Pakistan", "Facebook Ads agency Pakistan"],
  authors: [{ name: "Amir Raza", url: siteUrl }],
  creator: "Amir Raza",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Amir Raza",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
  other: { "geo.region": "PK-SD", "geo.placename": "Karachi", "geo.position": "24.8607;67.0011", ICBM: "24.8607, 67.0011" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Amir Raza",
  alternateName: ["amirraza.me", "Amir Raza Shopify Expert"],
  description: "Shopify stores, Meta, Google and TikTok ads, CRO and Daraz management for ecommerce brands.",
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#business` },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#business`,
  name: "Amir Raza",
  alternateName: ["amirraza.me", "Amir Raza — Shopify Expert & Performance Marketing"],
  description: "Shopify development, Meta & Google performance marketing, and Daraz store management for ecommerce brands in Pakistan and worldwide.",
  url: siteUrl,
  image: `${siteUrl}/images/amir-raza.webp`,
  logo: `${siteUrl}/icon.png`,
  telephone: "+923030786960",
  email: "contact@amirraza.com",
  priceRange: "Price on consultation",
  currenciesAccepted: "PKR, USD",
  knowsLanguage: ["English", "Urdu"],
  knowsAbout: ["Shopify", "WooCommerce", "Meta Ads", "Facebook Ads", "Instagram Ads", "Google Ads", "TikTok Ads", "Conversion Rate Optimization", "Daraz", "Ecommerce strategy"],
  hasOfferCatalog: { "@id": `${siteUrl}/services#catalog` },
  hasMap: "https://www.google.com/maps/place/?q=place_id:ChIJhaf5HKTFlYcRx8az6AGTklE",
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+923030786960", email: "contact@amirraza.com", availableLanguage: ["English", "Urdu"], url: "https://wa.me/923030786960" },
  geo: { "@type": "GeoCoordinates", latitude: 24.8607, longitude: 67.0011 },
  areaServed: [
    { "@type": "Country", name: "Pakistan" },
    { "@type": "City", name: "Karachi" },
    { "@type": "City", name: "Lahore" },
    { "@type": "City", name: "Islamabad" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Place", name: "Worldwide" },
  ],
  serviceType: ["Shopify Development", "WooCommerce Development", "Meta Ads Management", "Google Ads Management", "TikTok Ads Management", "Google Business Profile Optimization", "Conversion Rate Optimization", "Ad Creatives & Brand Design", "Ecommerce Strategy", "Daraz Store Management"],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "23:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "18:00", closes: "23:00" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressRegion: "Sindh", postalCode: "75300", addressCountry: "PK" },
  founder: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Amir Raza",
    givenName: "Amir",
    familyName: "Raza",
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
    jobTitle: "Shopify CRO & Performance Marketing Specialist",
    image: `${siteUrl}/images/amir-raza.webp`,
    knowsAbout: ["Shopify", "Meta Ads", "Google Ads", "TikTok Ads", "Conversion Rate Optimization", "Ecommerce"],
    url: siteUrl,
    sameAs: [
      "https://www.linkedin.com/in/iamamirraza",
      "https://www.instagram.com/amirraza.me/",
      "https://www.facebook.com/amirraza.me/",
      "https://www.threads.com/@amirraza.me",
      "https://www.pinterest.com/iamamirraza",
    ],
  },
  sameAs: [
    "https://www.linkedin.com/in/iamamirraza",
    "https://www.instagram.com/amirraza.me/",
    "https://www.facebook.com/amirraza.me/",
    "https://www.threads.com/@amirraza.me",
    "https://www.pinterest.com/iamamirraza",
    "https://share.google/30YLIZf7WbFRDufaM",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Shopify & E-commerce Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Meta & Google Performance Marketing" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Daraz Store Management" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Conversion Rate Optimization" } },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={satoshi.variable} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: trackingScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        {GTM_ID && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>}
        {/* No second gtm.js event here: the container replays the one above, so page views fire once. */}
        {GTM_ADS_ID && <Script id="gtm-ads" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ADS_ID}`} />}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: cdnFallbackScript }} />
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className="antialiased">
        {GTM_ID && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>}
        {GTM_ADS_ID && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ADS_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>}
        {children}
        {/* Microsoft Clarity (heatmaps and session recordings), loaded after the page is interactive */}
        <Script id="ms-clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zi63a5kjni");`}</Script>
      </body>
    </html>
  );
}
