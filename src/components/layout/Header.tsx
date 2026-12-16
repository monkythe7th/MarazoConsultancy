import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-brand">
          {siteConfig.name}
        </Link>
        <Navbar />
      </div>
    </header>
  );
}
