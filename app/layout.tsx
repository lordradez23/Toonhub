import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOONHUB – 3D Character Figurines",
  description:
    "Discover stunning hand-crafted 3D character figurines. The artwork is stunning, shipped fully prepared.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-darkreader-mode="disable" style={{ colorScheme: 'light' }}>
      <head>
        {/* Disable DarkReader browser extension */}
        <meta name="darkreader-lock" />
        <meta name="color-scheme" content="light only" />
        <meta name="theme-color" content="#F4845F" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ colorScheme: 'light', margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
