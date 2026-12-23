import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import ThemeToggle from "./components/theme-toggle";
import InfoSideBar from "./components/info-side-bar";
import Content from "./components/content";
import Navigator from "./components/navigator";
import CursorCompanion from "./components/cursor-companion";
import BackgroundSnake from "./components/background-snake";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hamza Jaffar | Portfolio",
  description: "Portfolio of Hamza Jaffar, a full-stack web developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BackgroundSnake />
        <CursorCompanion />
        <div className="site-shell">
          <header className="site-header">
            <Link className="wordmark" href="/" aria-label="Portfolio home">
              Hamza Jaffar
            </Link>
            <ThemeToggle />
          </header>
          <div className="portfolio-layout">
            <InfoSideBar />
            <Content>{children}</Content>
            <Navigator />
          </div>
        </div>
      </body>
    </html>
  );
}
