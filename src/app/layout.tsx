import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Professional Geo Tech Services (PGT) | Leading GIS & Surveying",
  description: "PGT is a premier provider of comprehensive Geographic Information Systems (GIS), land surveying, and architecture/engineering solutions across Saudi Arabia and the UAE.",
  keywords: "GIS, Land Surveying, Topographic Surveys, BIM Modeling, Remote Sensing, PGT, Professional Geo Tech",
};

import GlobalBackground from "@/components/GlobalBackground";
import ChatbotWidget from "@/components/ChatbotWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GlobalBackground />
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}
