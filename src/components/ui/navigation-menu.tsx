import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

function NavigationMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className,
      )}
      {...props}
    >
      {children}
      <NavigationMenuViewport />
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none flex-row items-center justify-center gap-0.5",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  [
    "group inline-flex h-8 w-max items-center justify-center rounded-full px-2.5 py-1.5 text-xs",
    "bg-transparent text-limoo/70 transition-colors outline-none",
    "hover:bg-saffron/20 hover:text-bg-charcoal",
    "focus-visible:ring-2 focus-visible:ring-saffron/50",
    "data-[state=open]:bg-saffron/25 data-[state=open]:text-bg-charcoal",
    "disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
);

function NavigationMenuTrigger({
  className,
  children,
  hideChevron = false,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger> & {
  hideChevron?: boolean;
}) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}
      {!hideChevron ? (
        <ChevronDown
          className="relative top-px ms-1 size-3.5 opacity-70 transition duration-300 group-data-[state=open]:rotate-180"
          aria-hidden
        />
      ) : null}
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-2 md:absolute md:w-auto",
        "data-[motion=from-start]:animate-[nav-enter-left_0.28s_ease-out]",
        "data-[motion=from-end]:animate-[nav-enter-right_0.28s_ease-out]",
        "data-[motion=to-start]:animate-[nav-exit-left_0.2s_ease-in]",
        "data-[motion=to-end]:animate-[nav-exit-right_0.2s_ease-in]",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex flex-col gap-1 rounded-xl p-3 text-sm text-bg-charcoal outline-none transition-colors",
        "hover:bg-saffron/15 focus:bg-saffron/15",
        "data-[active=true]:bg-saffron/20",
        "focus-visible:ring-2 focus-visible:ring-saffron/45",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className="absolute top-full left-1/2 z-[60] flex -translate-x-1/2 justify-center">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "origin-top-center relative mt-2.5 h-[var(--radix-navigation-menu-viewport-height)]",
          "w-full overflow-hidden rounded-2xl border border-saffron/20",
          "bg-bg-cream shadow-lift",
          "transition-[width,height,opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "data-[state=closed]:scale-95 data-[state=closed]:opacity-0",
          "data-[state=open]:scale-100 data-[state=open]:opacity-100",
          "md:w-[var(--radix-navigation-menu-viewport-width)]",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
        "transition-opacity duration-200 data-[state=hidden]:opacity-0 data-[state=visible]:opacity-100",
        className,
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-bg-cream shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
};
