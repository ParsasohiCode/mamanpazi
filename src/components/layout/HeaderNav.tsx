"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Info, Mail, ShoppingBag, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const NAV_LINKS: {
  href: string;
  key: "home" | "shop" | "about" | "contact";
  Icon: LucideIcon;
  match: (p: string) => boolean;
}[] = [
  { href: "/", key: "home", Icon: Home, match: (p) => p === "/" },
  {
    href: "/shop",
    key: "shop",
    Icon: ShoppingBag,
    match: (p) => p.startsWith("/shop"),
  },
  {
    href: "/about",
    key: "about",
    Icon: Info,
    match: (p) => p.startsWith("/about"),
  },
  {
    href: "/contact",
    key: "contact",
    Icon: Mail,
    match: (p) => p.startsWith("/contact"),
  },
];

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
        className={cn("gap-1", dir === "rtl" && "flex-row-reverse")}
      >
        {NAV_LINKS.map((link) => {
          const active = link.match(pathname);
          const Icon = link.Icon;
          return (
            <NavigationMenuItem key={link.href} value={link.href}>
              <NavigationMenuLink asChild active={active}>
                <Link
                  href={link.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "pressable relative h-10 flex-row items-center gap-1.5 px-3.5 text-sm font-medium",
                    active && "text-bg-charcoal",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <NavActivePill active={active} />
                  <Icon
                    className="relative z-10 h-4 w-4 shrink-0 opacity-80"
                    strokeWidth={1.75}
                    aria-hidden
                  />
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
