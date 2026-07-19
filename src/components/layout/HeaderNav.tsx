"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const NAV_LINKS = [
  { href: "/", key: "home" as const, match: (p: string) => p === "/" },
  {
    href: "/shop",
    key: "shop" as const,
    match: (p: string) => p.startsWith("/shop"),
  },
  {
    href: "/about",
    key: "about" as const,
    match: (p: string) => p.startsWith("/about"),
  },
  {
    href: "/contact",
    key: "contact" as const,
    match: (p: string) => p.startsWith("/contact"),
  },
] as const;

function NavActivePill({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <motion.span
      className="absolute inset-0 rounded-full bg-saffron/30"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden
    />
  );
}

export function HeaderNav() {
  const { t, dir } = useLanguage();
  const pathname = usePathname();

  return (
    <NavigationMenu className="hidden md:flex" delayDuration={80}>
      <NavigationMenuList
        dir="ltr"
        className={cn(dir === "rtl" && "flex-row-reverse")}
      >
        {NAV_LINKS.map((link) => {
          const active = link.match(pathname);
          return (
            <NavigationMenuItem key={link.href} value={link.href}>
              <NavigationMenuLink asChild active={active}>
                <Link
                  href={link.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "pressable relative h-9",
                    active && "text-bg-charcoal",
                  )}
                >
                  <NavActivePill active={active} />
                  <span className="relative z-10">{t.nav[link.key]}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
