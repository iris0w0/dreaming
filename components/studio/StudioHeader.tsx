import Link from "next/link";
import { ArrowUpRight, FileText, Home, Sparkles, Store } from "lucide-react";

const links = [
  { href: "/", label: "Studio", icon: Home },
  { href: "/studio/shop", label: "Shop", icon: Store },
  { href: "/studio/policies", label: "Policies", icon: FileText },
];

export default function StudioHeader() {
  return (
    <header className="studio-header">
      <Link className="studio-wordmark" href="/" aria-label="Snugspell Studio home">
        <span className="studio-mark" aria-hidden="true"><Sparkles size={18} /></span>
        <span>Snugspell Studio</span>
      </Link>
      <nav className="studio-nav" aria-label="Studio navigation">
        {links.map(({ href, label, icon: Icon }) => (
          <Link href={href} key={href} aria-label={label}>
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <Link className="studio-personal-link" href="/portfolio">
        Iris’s portfolio <ArrowUpRight size={15} />
      </Link>
    </header>
  );
}
