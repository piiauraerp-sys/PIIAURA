import type { Metadata } from "next";
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import { softwareApplicationJsonLd } from "@/lib/json-ld";
import { DemoModalProvider } from "@/components/providers/DemoModalProvider";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.piiaura.com"),
  title: {
    default: "Pii Aura | School and College ERP Software in India",
    template: "%s | Pii Aura ERP",
  },
  description:
    "Pii Aura is India's unified ERP for schools and colleges — covering admissions, attendance, fee collection, exams, HR, payroll, and parent communication. One platform. Every operation.",
  keywords: [
    "school ERP software India",
    "college ERP system India",
    "education management software",
    "school management system India",
    "fee management software school",
    "attendance management software school",
    "ERP for educational institutions",
    "school software Hyderabad",
    "online admission management software",
    "school payroll software",
    "parent communication app school",
    "educational ERP Telangana",
    "best ERP for CBSE schools India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.piiaura.com",
    siteName: "Pii Aura ERP",
    title: "Pii Aura | School and College ERP Software in India",
    description:
      "Pii Aura is India's unified ERP for schools and colleges — covering admissions, attendance, fee collection, exams, HR, payroll, and parent communication. One platform. Every operation.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pii Aura ERP — School and College Management Software India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pii Aura | School and College ERP Software in India",
    description:
      "Pii Aura is India's unified ERP for schools and colleges — covering admissions, attendance, fee collection, exams, HR, payroll, and parent communication.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "https://www.piiaura.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplicationJsonLd),
          }}
        />
      </head>
      <body className="min-h-full bg-[#DDE3D8] font-sans text-[#1C2352]">
        <DemoModalProvider>{children}</DemoModalProvider>
      </body>
    </html>
  );
}
