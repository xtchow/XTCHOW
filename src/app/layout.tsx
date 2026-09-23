import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarah Chow | Software Engineer",
  description: "Senior Software Engineer building performant web and mobile applications",
  icons: {
    icon: "/images/onion.png",
    apple: "/images/onion.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // In construction mode the site chrome is hidden — nav links would only
  // lead back to the same placeholder.
  const constructionMode = process.env.CONSTRUCTION_MODE === "true";

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${robotoMono.variable}`}>
        <ThemeProvider>
          {!constructionMode && <Header />}
          <div className="flex-1">{children}</div>
          {!constructionMode && <Footer />}
        </ThemeProvider>
      </body>
    </html>
  );
}
