"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  id?: string;
  isSeparator?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
}

export interface UserProfileSidebarProps {
  user: UserProfile;
  navItems: NavItem[];
  logoutItem: {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
  };
  activeId?: string;
  dir?: "ltr" | "rtl";
  className?: string;
  /** Fired when a nav link is clicked (e.g. close mobile drawer). */
  onNavigate?: () => void;
}

const sidebarVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 120, damping: 16 },
  },
};

export const UserProfileSidebar = React.forwardRef<
  HTMLDivElement,
  UserProfileSidebarProps
>(
  (
    { user, navItems, logoutItem, activeId, dir = "ltr", className, onNavigate },
    ref,
  ) => {
    const rtl = dir === "rtl";
    const Chevron = rtl ? ChevronLeft : ChevronRight;

    return (
      <motion.aside
        ref={ref}
        className={cn(
          "flex h-full w-full max-w-xs flex-col rounded-2xl border border-saffron/20",
          "bg-[color-mix(in_srgb,var(--bg-cream)_88%,white)] p-4 text-bg-charcoal shadow-warm",
          className,
        )}
        initial="hidden"
        animate="visible"
        variants={sidebarVariants}
        aria-label="User Profile Menu"
        dir={dir}
      >
        <motion.div
          variants={itemVariants}
          className={cn(
            "flex items-center gap-3 p-2",
            rtl && "flex-row-reverse",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.avatarUrl}
            alt=""
            className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-saffron/35"
          />
          <div
            className={cn(
              "flex min-w-0 flex-col truncate",
              rtl ? "text-right" : "text-left",
            )}
          >
            <span className="truncate font-display text-lg leading-tight text-bg-charcoal">
              {user.name}
            </span>
            <span className="truncate text-sm text-limoo/60" dir="ltr">
              {user.email}
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="my-4 border-t border-border/50"
        />

        <nav className="flex-1 space-y-1" role="navigation">
          {navItems
            .filter((item) => !item.isSeparator)
            .map((item) => {
              const id = item.id ?? item.href;
              const active = activeId === id || activeId === item.href;
              return (
                <motion.div key={id} variants={itemVariants}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "pressable group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      rtl && "flex-row-reverse",
                      active
                        ? "bg-saffron/20 text-bg-charcoal"
                        : "text-limoo/70 hover:bg-saffron/12 hover:text-bg-charcoal",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <span
                      className={cn(
                        "h-5 w-5 shrink-0 text-saffron",
                        rtl ? "ms-3" : "me-3",
                      )}
                    >
                      {item.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    <Chevron
                      className={cn(
                        "h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100",
                        active && "opacity-70",
                      )}
                    />
                  </Link>
                </motion.div>
              );
            })}
        </nav>

        <motion.div variants={itemVariants} className="mt-4 space-y-1">
          {navItems
            .filter((item) => item.isSeparator)
            .map((item) => {
              const id = item.id ?? item.href;
              const active = activeId === id || activeId === item.href;
              return (
                <Link
                  key={id}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "pressable group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    rtl && "flex-row-reverse",
                    active
                      ? "bg-saffron/20 text-bg-charcoal"
                      : "text-limoo/70 hover:bg-saffron/12 hover:text-bg-charcoal",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "h-5 w-5 shrink-0 text-saffron",
                      rtl ? "ms-3" : "me-3",
                    )}
                  >
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  <Chevron
                    className={cn(
                      "h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100",
                      active && "opacity-70",
                    )}
                  />
                </Link>
              );
            })}
          <button
            type="button"
            onClick={logoutItem.onClick}
            className={cn(
              "pressable group flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium text-sumac transition-colors hover:bg-sumac/10",
              rtl && "flex-row-reverse",
            )}
          >
            <span className={cn("h-5 w-5 shrink-0", rtl ? "ms-3" : "me-3")}>
              {logoutItem.icon}
            </span>
            <span>{logoutItem.label}</span>
          </button>
        </motion.div>
      </motion.aside>
    );
  },
);

UserProfileSidebar.displayName = "UserProfileSidebar";
