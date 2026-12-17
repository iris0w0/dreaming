
import type { Metadata } from "next";
import "./globals.css";
import { ogImages } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.snugspellstudio.se"),
  title: {
    default: "Snugspell Studio – Micro Crochet & Custom Crochet Characters, Stockholm",
    template: "%s · Snugspell Studio",
  },
  description:
    "Handmade micro crochet by Iris in Stockholm: custom crochet anime and game characters, tiny earrings and amigurumi.",
  applicationName: "Snugspell Studio",
  openGraph: {
    type: "website",
    siteName: "Snugspell Studio",
    images: ogImages,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=K2D:wght@100;400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
