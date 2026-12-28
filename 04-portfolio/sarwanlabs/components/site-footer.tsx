import Link from "next/link";
import { utilityNavigation } from "@/lib/navigation";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>SarwanLabs — architecture, build, and evidence</span>
        <nav className="footer-nav" aria-label="Footer">
          {utilityNavigation.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}