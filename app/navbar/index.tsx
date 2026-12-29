"use client";

import type { CSSProperties } from "react";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { moreNavItems, primaryNavItems } from "@/app/content/nav";
import { cn } from "@/lib/utils";
import SignatureLogo from "./SignatureLogo";

function isRouteActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const Navbar = () => {
  const pathname = usePathname();
  const isMoreActive = moreNavItems.some((item) =>
    isRouteActive(pathname, item.href),
  );

  return (
    // `absolute` below `sm` so this scrolls away with the page — the mobile dock
    // is the only docked bar there.
    <nav className="absolute sm:fixed top-0 left-0 right-0 mx-auto z-100 max-w-4xl w-full px-8 md:px-20 py-3.5 sm:py-4 flex items-center justify-between bg-background/85 backdrop-blur-md">
      <Link
        href="/"
        aria-label="Saketh Kusuma — go to home"
        className="relative shrink-0 rounded-md transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <SignatureLogo />
      </Link>

      <div className="flex items-center gap-1 shrink-0">
        <div className="hidden sm:flex items-center gap-1 shrink-0">
          {primaryNavItems.map((item) => {
            const isActive = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "font-medium text-primary"
                    : "text-secondary hover:text-primary",
                )}
              >
                <span>{item.title}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-0.5 h-px bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </Link>
            );
          })}

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "group relative inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-sm transition-colors duration-[var(--duration-quick)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
                isMoreActive
                  ? "font-medium text-primary"
                  : "text-secondary hover:text-primary",
              )}
            >
              <span>More</span>
              <ChevronDown
                aria-hidden="true"
                className="size-3.5 opacity-75 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] group-data-popup-open:rotate-180 motion-reduce:transition-none"
              />
              {isMoreActive && (
                <motion.span
                  layoutId="nav-active-line"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 bottom-0.5 h-px bg-primary"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="min-w-32">
              {moreNavItems.map((item, index) => {
                const isItemActive = isRouteActive(pathname, item.href);
                return (
                  <DropdownMenuItem
                    key={item.href}
                    render={<Link href={item.href} />}
                    aria-current={isItemActive ? "page" : undefined}
                    style={{ "--item-index": index } as CSSProperties}
                    className={cn(
                      "cursor-pointer",
                      isItemActive && "font-medium text-primary",
                    )}
                  >
                    {item.title}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <ModeToggle
          divider={false}
          className="-mr-2 sm:mr-0 sm:ml-2"
          buttonClassName="-my-1.5 size-9 rounded-full sm:my-0 sm:size-7"
          iconClassName="size-5 sm:size-4"
        />
      </div>
    </nav>
  );
};

export default Navbar;
