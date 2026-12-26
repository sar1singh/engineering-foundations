import Link from "next/link";
import { navigation } from "@/lib/navigation";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          SarwanLabs
        </Link>
        <nav className="site-nav" aria-label="Main">
          {navigation.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
