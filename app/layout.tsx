import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "মাদরাসাতুদ দাওয়াহ | বালিকা ও মহিলা শাখা | আমিনবাজার, ঢাকা",
  description:
    "মাদরাসাতুদ দাওয়াহ — দ্বীনি ও জাগতিক শিক্ষার একটি নির্ভরযোগ্য সমন্বিত মডেল। কওমি নেসাব, স্কুল সিলেবাস এবং কম্পিউটার প্রশিক্ষণ। আমিনবাজার, ঢাকায় অবস্থিত।",
  keywords: "মাদরাসাতুদ দাওয়াহ, মহিলা মাদরাসা, দ্বীনি শিক্ষা, আমিনবাজার, ঢাকা, হিফজ, নুরানী",
  openGraph: {
    title: "মাদরাসাতুদ দাওয়াহ | বালিকা ও মহিলা শাখা",
    description: "দ্বীনি ও জাগতিক শিক্ষার একটি নির্ভরযোগ্য সমন্বিত মডেল",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
