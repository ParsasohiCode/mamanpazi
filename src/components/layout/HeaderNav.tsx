"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, Sparkles, UtensilsCrossed, Wheat } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const SHOP_ITEMS = [
  {
    href: "/shop?category=rice",
    titleKey: "rice" as const,
    en: "Rice & grains",
    fa: "برنج و غلات",
    enDesc: "Aged basmati, Hashemi, and jeweled polo staples.",
    faDesc: "باسماتی کهنه، هاشمی و پایهٔ پلو جواهری.",
    icon: Wheat,
    image: FOOD_IMAGES.jeweledRice,
  },
  {
    href: "/shop?category=saffron",
    titleKey: "saffron" as const,
    en: "Saffron kitchen",
    fa: "آشپزخانه زعفران",
    enDesc: "Negin and Sargol threads for Friday tables.",
    faDesc: "رشته‌های نگین و سرگل برای میز جمعه.",
    icon: Sparkles,
    image: FOOD_IMAGES.saffronChicken,
  },
  {
    href: "/shop?category=spices",
    titleKey: "spices" as const,
    en: "Spices & herbs",
    fa: "ادویه و گیاهان",
    enDesc: "Limoo, advieh, sumac — labeled in two languages.",
    faDesc: "لیمو عمانی، ادویه، سماق — با برچسب دو زبانه.",
    icon: Leaf,
    image: FOOD_IMAGES.herbKitchen,
  },
  {
    href: "/shop?category=sweets",
    titleKey: "sweets" as const,
    en: "Homemade table",
    fa: "سفره خونگی",
    enDesc: "Sweets and ready comfort from the home kitchen.",
    faDesc: "شیرینی و آرامش آماده از آشپزخانهٔ خانه.",
    icon: UtensilsCrossed,
    image: FOOD_IMAGES.ghormehSabzi,
  },
] as const;

const SIMPLE_LINKS = [
  { href: "/", key: "home" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
  { href: "/account", key: "account" as const },
] as const;

export function HeaderNav() {
  const { t, locale, dir } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const shopActive = pathname.startsWith("/shop");

  return (
    <NavigationMenu className="hidden md:flex" delayDuration={80}>
      <NavigationMenuList
        dir="ltr"
        className={cn(dir === "rtl" && "flex-row-reverse")}
      >
        {SIMPLE_LINKS.filter((l) => l.href === "/").map((link) => {
          const active = pathname === "/";
          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink asChild active={active}>
                <Link
                  href={link.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "pressable relative",
                    active && "text-bg-charcoal",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-saffron/30"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{t.nav[link.key]}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}

        <NavigationMenuItem>
          <NavigationMenuTrigger
            hideChevron
            className={cn(
              "pressable relative",
              shopActive && "bg-saffron/25 text-bg-charcoal",
            )}
            onClick={(e) => {
              e.preventDefault();
              router.push("/shop");
            }}
          >
            {shopActive ? (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-saffron/30"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">{t.nav.shop}</span>
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul
              className={cn(
                "grid gap-2 bg-bg-cream p-2 md:w-[480px] lg:w-[560px] lg:grid-cols-[0.9fr_1fr]",
                dir === "rtl" && "text-right [direction:rtl]",
              )}
            >
              <li className="row-span-4">
                <NavigationMenuLink asChild>
                  <Link
                    href="/shop"
                    className="pressable relative flex h-full min-h-[220px] flex-col justify-end overflow-hidden rounded-xl bg-bg-cream p-5 no-underline outline-none"
                  >
                    <Image
                      src={FOOD_IMAGES.jeweledRice}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                      sizes="280px"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(42,24,16,0.92) 0%, rgba(42,24,16,0.35) 55%, transparent 100%)",
                      }}
                      aria-hidden
                    />
                    <div className="relative z-10">
                      <p className="font-display text-xl text-bg-cream">
                        {locale === "fa" ? "همه کالاها" : "All items"}
                      </p>
                      <p className="mt-1 text-sm leading-snug text-bg-cream/75">
                        {locale === "fa"
                          ? "کل انبار را ببینید — ادویه، برنج، شیرینی."
                          : "Browse the full pantry — spices, rice, sweets."}
                      </p>
                    </div>
                  </Link>
                </NavigationMenuLink>
              </li>
              {SHOP_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "pressable flex flex-row items-start gap-3 rounded-xl p-3",
                          dir === "rtl" && "flex-row-reverse",
                        )}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-saffron/20 text-sumac">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium leading-none text-bg-charcoal">
                            {locale === "fa" ? item.fa : item.en}
                          </span>
                          <span className="mt-1.5 line-clamp-2 block text-xs leading-snug text-limoo/70">
                            {locale === "fa" ? item.faDesc : item.enDesc}
                          </span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                );
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {SIMPLE_LINKS.filter((l) => l.href !== "/").map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink asChild active={active}>
                <Link
                  href={link.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "pressable relative",
                    active && "text-bg-charcoal",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-saffron/30"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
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
