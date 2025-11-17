import type { Metadata } from "next";
import Head from "next/head";
import "./globals.css";

import Header from "../components/header";
import Footer from "../components/footer";
import AnalyticsLoader from "@/components/AnalyticsLoader";
import Script from "next/script";

import { Inter, Nunito, Aldrich } from "next/font/google";

// Load fonts with CSS variables for Tailwind
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  preload: true,
});

const aldrich = Aldrich({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-aldrich",
  display: "swap",
  preload: true,
});

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}
export const metadata: Metadata = {
  title: "NOW UI/UX Design Agency",
  description:
    "Professional UI/UX design services that drive business growth and user satisfaction.",
  keywords:
    "UI design, UX design, user experience, user interface, web design, mobile app design, digital agency",
  authors: [{ name: "NOW Design Agency" }],
  openGraph: {
    title: "NOW UI/UX Design Agency",
    description: "Professional UI/UX design services that drive business growth",
    type: "website",
  },
  verification: {
    google: "X_sqoeuc2t2BCACs_oGcvxe_BEgN-K7hANBTYKmtTAI", // ✅ Your code here
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${nunito.variable} ${aldrich.variable}`}
    >
      <Head>
        {/* Google Search Console meta tag */}
        {/* <meta name="google-site-verification" content="X_sqoeuc2t2BCACs_oGcvxe_BEgN-K7hANBTYKmtTAI" /> */}
 
            <Script id="facebook-pixel" strategy="afterInteractive">
               {`!function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1043016977634960');
              fbq('track', 'PageView');`}
                </Script>
         
        
      </Head>
      <body className="font-inter">
         <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1043016977634960&ev=PageView&noscript=1"
          />
        </noscript>
        {/* Google Tag Manager (noscript) */}
       <AnalyticsLoader />
        {/* Page Layout */}
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
