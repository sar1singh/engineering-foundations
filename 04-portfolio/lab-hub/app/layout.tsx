import { Geist, Geist_Mono } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata = { title: "SarwanLabs", description: "Software architecture case studies, labs, and engineering notes." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable} ${display.variable}`}>
      <body>
        <header className="site-header"><div className="wrap header-inner">
          <a className="brand" href="/">SarwanLabs</a>
          <nav><a href="/work">Work</a><a href="/about">About</a><a href="/architecture">Architecture</a><a href="/writing">Writing</a><a href="/contact">Contact</a></nav>
          <span className="status">Local build</span>
        </div></header>
        <main>{children}</main>
        <footer><div className="wrap"><span>© 2026 SarwanLabs</span><span>Portfolio · demos · learning</span></div></footer>
      </body>
    </html>
  );
}
