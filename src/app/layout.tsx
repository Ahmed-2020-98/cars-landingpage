import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مركز عالم المركبات الجديدة | صيانة السيارات الألمانية",
  description:
    "مركز متخصص في صيانة السيارات الألمانية والأوروبية الفاخرة في الرياض. خدمات صيانة شاملة مع فريق فني محترف وقطع غيار أصلية. مرسيدس، بي ام دبليو، أودي، بورشه.",
  keywords: [
    "صيانة سيارات",
    "سيارات ألمانية",
    "مرسيدس",
    "بي ام دبليو",
    "أودي",
    "بورشه",
    "صيانة سيارات الرياض",
    "مركز صيانة",
    "قطع غيار أصلية",
  ],
  openGraph: {
    title: "مركز عالم المركبات الجديدة | صيانة السيارات الألمانية",
    description:
      "مركز متخصص في صيانة السيارات الألمانية والأوروبية الفاخرة في الرياض",
    locale: "ar_SA",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-cairo antialiased">{children}</body>
    </html>
  );
}
