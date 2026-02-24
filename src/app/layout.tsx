import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// PP Neue Montreal Book font configuration
// Using OTF files from public/fonts/
const neueMontreal = localFont({
  src: [
    {
      path: "../../public/fonts/ppneuemontreal-book.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
  display: "swap",
});

// PP Neue Montreal Bold font configuration
const neueMontrealBold = localFont({
  src: [
    {
      path: "../../public/fonts/ppneuemontreal-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal-bold",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Butterfly Studio",
  description: "Professional web studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${neueMontreal.variable} ${neueMontrealBold.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }",
          }}
        />
      </head>
      <body
        className="antialiased"
        style={{ margin: 0, padding: 0 }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
