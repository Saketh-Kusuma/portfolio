"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

function ModeToggleIcon({ clipPathId, className }: { clipPathId: string; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      className={cn("size-4", className)}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.25" />
      <line
        x1="8"
        y1="1.75"
        x2="8"
        y2="14.25"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <defs>
        <clipPath id={clipPathId}>
          <path d="M8 1.75 A6.25 6.25 0 0 1 8 14.25 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipPathId})`}>
        <line
          x1="4.5"
          y1="16"
          x2="16"
          y2="4.5"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="6.5"
          y1="16"
          x2="18"
          y2="4.5"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="8.5"
          y1="16"
          x2="20"
          y2="4.5"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="10.5"
          y1="16"
          x2="22"
          y2="4.5"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="12.5"
          y1="16"
          x2="24"
          y2="4.5"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </g>
    </svg>
  );
}

function ModeToggle({
  className,
  buttonClassName,
  iconClassName,
  divider = true,
  ...props
}: {
  className?: string;
  buttonClassName?: string;
  iconClassName?: string;
  divider?: boolean;
} & Omit<React.ComponentProps<"button">, "className">) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const clipPathId = React.useId();

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      {divider && (
        <div aria-hidden="true" className="h-3.5 w-px bg-foreground/15" />
      )}
      <button
        type="button"
        data-slot="mode-toggle"
        disabled={!mounted}
        aria-label="Toggle theme"
        aria-pressed={mounted ? resolvedTheme === "dark" : false}
        className={cn(
          "flex size-7 items-center justify-center text-foreground/80 transition-colors",
          "hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "disabled:pointer-events-none disabled:opacity-50",
          buttonClassName,
        )}
        onClick={toggleTheme}
        {...props}
      >
        <ModeToggleIcon clipPathId={clipPathId} className={iconClassName} />
      </button>
      {divider && (
        <div aria-hidden="true" className="h-3.5 w-px bg-foreground/15" />
      )}
    </div>
  );
}

export { ModeToggle, ModeToggleIcon };