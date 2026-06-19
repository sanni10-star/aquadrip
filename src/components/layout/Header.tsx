"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  LayoutGrid,
  Bath,
  Flame,
  User,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNavigation } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { SocialLinks } from "@/components/layout/SocialLinks";
import type { NavItem } from "@/types";

const navIcons: Record<string, React.ReactNode> = {
  "Toutes les catégories": <LayoutGrid className="h-4 w-4" />,
  "Salle de bain": <Bath className="h-4 w-4" />,
  Chauffage: <Flame className="h-4 w-4" />,
};

function NavDropdown({ item, dark = false }: { item: NavItem; dark?: boolean }) {
  const [open, setOpen] = useState(false);

  if (!item.children?.length) {
    return item.href ? (
      <Link
        href={item.href}
        className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${dark ? "text-white hover:text-[var(--secondary)]" : "hover:text-[var(--secondary)]"}`}
      >
        {navIcons[item.label]}
        {item.label}
      </Link>
    ) : null;
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${dark ? "text-white hover:text-[var(--secondary)]" : "hover:text-[var(--secondary)]"}`}
      >
        {navIcons[item.label]}
        {item.label}
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-[280px] rounded-b-lg border border-[var(--border)] bg-white text-gray-800 shadow-xl">
          {item.children.map((child) => (
            <div key={child.label} className="border-b border-[var(--border)] last:border-0">
              {child.children ? (
                <div className="p-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
                    {child.label}
                  </p>
                  <ul className="space-y-1">
                    {child.children.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href || "#"}
                          className="block rounded px-2 py-1 text-sm text-gray-600 hover:bg-[var(--light)] hover:text-[var(--primary)]"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  href={child.href || "#"}
                  className="block px-4 py-2.5 text-sm hover:bg-[var(--light)] hover:text-[var(--primary)]"
                >
                  {child.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40">
      {/* Barre principale bleue */}
      <div className="bg-gradient-to-r from-[var(--header-main)] to-[var(--primary)] text-white shadow-md">
        <div className="container-site flex items-center gap-3 py-3 md:gap-4 md:py-3.5">
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <Link href="/" className="flex shrink-0 items-center py-1" aria-label={siteConfig.name}>
            {/* img natif : évite le bug Next/Image sur certains SVG */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-white.svg"
              alt={siteConfig.name}
              width={400}
              height={96}
              className="h-12 w-auto sm:h-14 md:h-[58px] lg:h-16"
            />
          </Link>

          <form action="/recherche" method="get" className="hidden flex-1 md:block">
            <div className="relative mx-auto max-w-2xl">
              <input
                type="search"
                name="q"
                placeholder="Rechercher des produits"
                className="w-full rounded-full bg-white py-2.5 pl-5 pr-14 text-sm text-gray-800 shadow-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--header-main)] text-white hover:bg-[var(--header-nav)]"
                aria-label="Rechercher"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="ml-auto flex items-center gap-3 md:gap-5">
            <SocialLinks variant="header" className="hidden xl:flex" />

            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 transition hover:bg-green-600 lg:flex"
            >
              <WhatsAppIcon />
              <div className="text-xs leading-tight">
                <p className="font-semibold">WhatsApp</p>
                <p className="text-white/90">{siteConfig.phone}</p>
              </div>
            </a>

            <Link href="/panier" className="relative flex items-center gap-2">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--secondary)] px-1 text-[10px] font-bold text-white">
                  {count > 99 ? "99+" : count}
                </span>
              )}
              <div className="hidden text-xs leading-tight lg:block">
                <p className="font-medium">Panier devis</p>
                <p>
                  {count} article{count !== 1 ? "s" : ""}
                </p>
              </div>
            </Link>

            <button
              className="md:hidden"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Rechercher"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <form action="/recherche" method="get" className="container-site pb-3 md:hidden">
            <input
              type="search"
              name="q"
              placeholder="Rechercher des produits"
              className="w-full rounded-full bg-white px-4 py-2 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none"
            />
          </form>
        )}
      </div>

      {/* Barre navigation bleu foncé */}
      <nav className="hidden bg-[var(--header-nav)] text-white lg:block">
        <div className="container-site flex items-center">
          <div className="flex items-center divide-x divide-white/20">
            {mainNavigation.map((item) => (
              <NavDropdown key={item.label} item={item} dark />
            ))}
          </div>
          <div className="ml-auto flex items-center divide-x divide-white/20">
            <Link
              href="/liste-souhaits"
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors hover:text-[var(--secondary)]"
            >
              <Heart className="h-4 w-4" strokeWidth={1.5} />
              Liste de souhaits
            </Link>
            <Link href="/connexion" className="px-4 py-3 transition-colors hover:text-[var(--secondary)]" aria-label="Mon compte">
              <User className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/20 bg-[var(--header-nav)] text-white lg:hidden">
          <div className="container-site max-h-[70vh] overflow-y-auto py-4">
            {mainNavigation.map((item) => (
              <MobileNavItem key={item.label} item={item} onClose={() => setMobileOpen(false)} />
            ))}
            <Link href="/liste-souhaits" onClick={() => setMobileOpen(false)} className="block py-2 font-medium">
              Liste de souhaits
            </Link>
            <div className="mt-4 border-t border-white/10 pt-4">
              <SocialLinks variant="header" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileNavItem({ item, onClose }: { item: NavItem; onClose: () => void }) {
  const [open, setOpen] = useState(false);

  if (!item.children?.length) {
    return item.href ? (
      <Link href={item.href} onClick={onClose} className="block py-2 font-medium">
        {item.label}
      </Link>
    ) : null;
  }

  return (
    <div className="border-b border-white/10 py-1">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-2 font-medium"
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pb-2 pl-4 opacity-90">
          {item.children.map((child) =>
            child.children ? (
              <div key={child.label} className="mb-2">
                <p className="text-xs font-bold uppercase">{child.label}</p>
                {child.children.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href || "#"}
                    onClick={onClose}
                    className="block py-1 text-sm"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={child.label}
                href={child.href || "#"}
                onClick={onClose}
                className="block py-1 text-sm"
              >
                {child.label}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}
