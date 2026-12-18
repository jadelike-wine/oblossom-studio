import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Dock } from "@/components/Dock";
import { LangProvider } from "@/lib/i18n";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "OBlossom — Independent Digital Studio",
    template: "%s · OBlossom",
  },
  description:
    "OBlossom is an independent digital studio building AI applications, web products, SaaS MVPs and automation tooling — from idea to production.",
};

const themeInit = `(function(){try{var t=localStorage.getItem('oblossom-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className={`${outfit.variable} ${playfair.variable} font-sans antialiased`}>
        <div className="min-h-screen">
          <LangProvider>
            <Navbar />
            <main className="pt-16">{children}</main>
            <Footer />
            <Dock />
          </LangProvider>
        </div>
      </body>
    </html>
  );
}
