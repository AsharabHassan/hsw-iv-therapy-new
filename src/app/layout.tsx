import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://glasgowlongevity.co.uk"),
  title: "IV Therapy London | Harley Street IV Drip Clinic · Harley Street Wellness",
  description:
    "Physician-led IV therapy at our Harley Street (W1G) and Chancery Lane (EC1N) clinics in Central London, plus Glasgow. GMC-registered doctors. NAD+, Glutathione, Immunity & Beauty IV drips. From £299.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "IV Therapy London | Harley Street IV Drip Clinic",
    description:
      "Physician-led IV therapy at Harley Street & Chancery Lane, London. GMC-registered doctors. NAD+, Glutathione, Immunity & Beauty IV drips.",
    type: "website",
    siteName: "Harley Street Wellness",
    locale: "en_GB",
    url: "https://glasgowlongevity.co.uk",
  },
  twitter: {
    card: "summary_large_image",
    title: "IV Therapy London | Harley Street IV Drip Clinic",
    description:
      "Physician-led IV therapy at Harley Street & Chancery Lane, London. GMC-registered doctors.",
  },
  robots: { index: true, follow: true },
  other: {
    "geo.region": "GB-LND",
    "geo.placename": "London, Harley Street",
    "geo.position": "51.5207;-0.1472",
    ICBM: "51.5207, -0.1472",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MWJLN63T');`,
          }}
        />
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["MedicalClinic", "LocalBusiness"],
              "@id": "https://glasgowlongevity.co.uk/#clinic",
              name: "Harley Street Wellness",
              url: "https://glasgowlongevity.co.uk",
              description:
                "Physician-led IV therapy and longevity medicine clinic with locations on Harley Street and Chancery Lane in London, plus Glasgow. GMC-registered doctors, 1,200+ patients treated since 2015.",
              image:
                "https://glasgowlongevity.co.uk/images/clinic/harley-street-exterior.png",
              logo: "https://glasgowlongevity.co.uk/logo.png",
              telephone: "+442046283137",
              foundingDate: "2015",
              priceRange: "££££",
              medicalSpecialty: ["IV Therapy", "Longevity Medicine"],
              areaServed: [
                { "@type": "City", name: "London" },
                { "@type": "City", name: "Glasgow" },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "200",
                bestRating: "5",
                worstRating: "1",
              },
              location: [
                {
                  "@type": "MedicalClinic",
                  "@id": "https://glasgowlongevity.co.uk/#harley-street",
                  name: "Harley Street Wellness — Harley Street",
                  telephone: "+442046283137",
                  image:
                    "https://glasgowlongevity.co.uk/images/clinic/harley-street-exterior.png",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "10 Harley Street",
                    addressLocality: "London",
                    addressRegion: "Greater London",
                    postalCode: "W1G 9PF",
                    addressCountry: "GB",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 51.5207,
                    longitude: -0.1472,
                  },
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                      ],
                      opens: "09:00",
                      closes: "18:00",
                    },
                  ],
                },
                {
                  "@type": "MedicalClinic",
                  "@id": "https://glasgowlongevity.co.uk/#chancery-lane",
                  name: "Harley Street Wellness — Chancery Lane",
                  telephone: "+442046283137",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "1-5 Portpool Lane",
                    addressLocality: "London",
                    addressRegion: "Greater London",
                    postalCode: "EC1N 7UU",
                    addressCountry: "GB",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 51.5195,
                    longitude: -0.1105,
                  },
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                      ],
                      opens: "09:00",
                      closes: "18:00",
                    },
                  ],
                },
                {
                  "@type": "MedicalClinic",
                  "@id": "https://glasgowlongevity.co.uk/#glasgow",
                  name: "Harley Street Wellness — Glasgow",
                  telephone: "+441414888985",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "154 Clyde Street",
                    addressLocality: "Glasgow",
                    addressRegion: "Scotland",
                    postalCode: "G1 4EX",
                    addressCountry: "GB",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 55.856,
                    longitude: -4.2538,
                  },
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                      ],
                      opens: "09:00",
                      closes: "18:00",
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${inter.variable} bg-white text-navy font-body antialiased`}
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MWJLN63T"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1613661453278984');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1613661453278984&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
