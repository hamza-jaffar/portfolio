import type { ReactNode } from "react";
import Content from "../components/content";
import InfoSideBar from "../components/info-side-bar";
import Navigator from "../components/navigator";
import ThemeToggle from "../components/theme-toggle";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#about" aria-label="Portfolio home">
          PORTFOLIO
        </a>
        <ThemeToggle />
      </header>
      <div className="portfolio-layout">
        <InfoSideBar />
        <Content>{children}</Content>
        <Navigator />
      </div>
    </div>
  );
}
