import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ctrl Space — AI-Powered E-Commerce Web Development",
  description:
    "We build high-converting e-commerce websites integrated with custom AI support chatbots. Turn traffic into revenue with lightning-fast storefronts and 24/7 automated customer service.",
  keywords:
    "e-commerce web development, AI chatbot, custom AI support, high-converting websites, Shopify development, conversion optimization",
  authors: [{ name: "Ctrl Space" }],
  openGraph: {
    title: "Ctrl Space — AI-Powered E-Commerce Development",
    description:
      "Turn traffic into revenue with lightning-fast design and 24/7 automated customer service.",
    url: "https://ctrl-space.in",
    siteName: "Ctrl Space",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ctrl Space — AI-Powered E-Commerce Development",
    description:
      "Turn traffic into revenue with lightning-fast design and 24/7 automated customer service.",
  },
  metadataBase: new URL("https://ctrl-space.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
