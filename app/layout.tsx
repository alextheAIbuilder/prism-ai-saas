import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prism AI — See Through the Noise",
  description:
    "Prism AI transforms raw data into crystal-clear intelligence. Real-time analytics, AI predictions, and actionable insights — all in one platform.",
  keywords: ["AI analytics", "data intelligence", "predictive analytics", "business intelligence"],
  openGraph: {
    title: "Prism AI — See Through the Noise",
    description: "Transform raw data into crystal-clear intelligence with AI-powered analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#08070E] text-slate-200 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
