import Link from "next/link";
import { topBarLinks } from "@/data/navigation";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { siteConfig } from "@/config/site";

const leftLinks = topBarLinks.slice(0, 3);
const rightLinks = topBarLinks.slice(3);

export function TopBar() {
  return (
    <div className="hidden bg-gradient-to-r from-[var(--header-top)] to-[var(--primary-dark)] text-sm text-white md:block">
      <div className="container-site flex items-center justify-between py-2">
        <ul className="flex items-center divide-x divide-white/25">
          {leftLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="px-4 transition hover:text-[var(--sun)]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <span className="hidden text-xs text-white/80 lg:inline">{siteConfig.phone}</span>
          <SocialLinks variant="topbar" />
          <ul className="flex items-center divide-x divide-white/25">
            {rightLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="px-4 transition hover:text-[var(--sun)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
