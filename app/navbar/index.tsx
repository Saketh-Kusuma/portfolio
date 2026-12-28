"use client";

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
        className="font-serif text-xl sm:text-2xl font-medium leading-[1.2] tracking-[-0.015em] text-primary transition-opacity hover:opacity-80 shrink-0"
      >
        Saketh
      </Link>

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
              "relative inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              isMoreActive
                ? "font-medium text-primary"
                : "text-secondary hover:text-primary",
            )}
          >
            <span>More</span>
            <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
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
            {moreNavItems.map((item) => {
              const isItemActive = isRouteActive(pathname, item.href);
              return (
                <DropdownMenuItem
                  key={item.href}
                  render={<Link href={item.href} />}
                  aria-current={isItemActive ? "page" : undefined}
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

        <ModeToggle divider={false} className="ml-2" />
      </div>
    </nav>
  );
};

export default Navbar;
