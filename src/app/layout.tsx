import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Script from "next/script";

const rubik = Rubik({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Theban Legion Family | اسرة الكتيبة الطيبية بالقاهرة",
  description:
    "اسرة الكتيبة الطيبية بالقاهرة - ابناء ايبارشية الاقصر داخل القاهرة، فرع من خدمة الشباب المركزية تحت اشراف القس باڤلي انور",
  openGraph: {
    title: "Theban Legion Family",
    description:
      "اسرة الكتيبة الطيبية بالقاهرة - ابناء ايبارشية الاقصر داخل القاهرة",
    url: "http://tlf.rf.gd",
    siteName: "Theban Legion Family",
    images: [
      {
        url: "/assets/family-photo.jpg",
        width: 1200,
        height: 630,
        alt: "Theban Legion Family",
      },
    ],
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@theban_legion",
    title: "Theban Legion Family",
    description: "اسرة الكتيبة الطيبية بالقاهرة",
    images: ["/assets/family-photo.jpg"],
  },
  icons: {
    icon: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={rubik.variable}>
      <head>
        <Script
          src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
          strategy="afterInteractive"
        />
        <Script id="onesignal-init" strategy="afterInteractive">
          {`
            window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function(OneSignal) {
    await OneSignal.init({
      appId: "0f563f6a-d416-4839-82bf-bdf786d95288",
    });
  });
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
