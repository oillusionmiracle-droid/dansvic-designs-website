"use client";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

type Props = { user: { name: string; role: string } | null; announcement: { message: string; linkUrl: string | null; linkLabel: string | null } | null };
const links = [
  { href: "/designs", label: "The Library" },
  { href: "/embroidery", label: "Embroidery" },
  { href: "/print", label: "Print" },
  { href: "/categories", label: "All categories" },
  { href: "/about", label: "Our Story" },
  { href: "/blog", label: "Journal" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ user }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  const menuLinks = [
    ...links,
    { href: user ? "/account" : "/login", label: user ? "My account" : "Log in" },
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin dashboard" }] : []),
  ];
  return (
    <header className="site-header">
      <div className="top-note">A little culture. A lot of detail. <Link href="/contact">Custom design enquiries <ArrowUpRight size={12} /></Link></div>
      <div className="nav-inner">
        <Link href="/" aria-label="Dansvic Designs home" className="shrink-0"><Logo className="h-8 w-auto sm:h-10 lg:h-11" /></Link>
        <div className="nav-actions">
          <span className="hidden md:block"><ThemeToggle /></span>
          <Link href={user ? "/account" : "/login"} className="nav-login">{user ? "Account" : "Log In"}</Link>
          <button className="nav-menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="site-navigation" className="mobile-navigation" aria-label="Site">
          {menuLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {l.label}<ArrowUpRight size={16} />
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-4 md:hidden"><ThemeToggle /><span className="text-sm text-ink-3">Colour mode</span></div>
        </nav>
      )}
    </header>
  );
}
