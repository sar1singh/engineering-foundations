import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>SarwanLabs — architecture, build, and evidence</span>
        <span>
          <Link href="/contact">Contact</Link> · <Link href="/resume">Resume</Link>
        </span>
      </div>
    </footer>
  );
}
