"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { TextMorph } from "torph/react";
import { blur } from "torph/plugins/blur";
import workdaySticker from "../../public/Winking Laptop Workday Sticker.png";
import ideaSticker from "../../public/Thoughtful Idea Lightbulb Sticker.png";
import { cn } from "@/lib/utils";

const HINT_KEY = "avatar-hint-seen";
const HINT_EVENT = "portfolio-avatar-hint-change";
const TIP_MS = 1200;

const MORPH_PLUGINS = [blur({ amount: "0.1em", rise: "0.25em", stagger: 0.08 })];
const MORPH_EASE = { stiffness: 200, damping: 26 };

function subscribeHint(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(HINT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(HINT_EVENT, onStoreChange);
  };
}

const getShowHintSnapshot = () => {
  try {
    return localStorage.getItem(HINT_KEY) !== "1";
  } catch {
    return false;
  }
};

const getShowHintServerSnapshot = () => false;

/** Interactive profile avatar that toggles between two sticker portraits on click. */
export default function ProfileAvatar() {
  const [showIdea, setShowIdea] = useState(false);
  const [showTapTip, setShowTapTip] = useState(false);
  const tipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showHint = useSyncExternalStore(
    subscribeHint,
    getShowHintSnapshot,
    getShowHintServerSnapshot,
  );

  useEffect(() => {
    return () => {
      if (tipTimer.current) clearTimeout(tipTimer.current);
    };
  }, []);

  const handleToggle = () => {
    setShowIdea((prev) => !prev);
    if (showHint) {
      try {
        localStorage.setItem(HINT_KEY, "1");
      } catch {}
      window.dispatchEvent(new Event(HINT_EVENT));
    }
    if (tipTimer.current) clearTimeout(tipTimer.current);
    setShowTapTip(true);
    tipTimer.current = setTimeout(() => setShowTapTip(false), TIP_MS);
  };

  const labelText = showHint
    ? "Tap to switch"
    : showIdea
      ? "Idea mode"
      : "Workday mode";

  return (
    <div className="group/avatar relative shrink-0">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={showIdea}
        aria-label={
          showIdea
            ? "Show winking workday sticker of Saketh Kusuma"
            : "Show thoughtful idea sticker of Saketh Kusuma"
        }
        className="relative block size-20 sm:size-26 shrink-0 cursor-pointer rounded-2xl transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:scale-[1.04] motion-safe:hover:-rotate-2 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <div
          className={cn(
            "relative h-full w-full transition-[filter] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "[filter:drop-shadow(0_0_1px_rgba(0,0,0,0.32))_drop-shadow(0_4px_10px_rgba(0,0,0,0.12))]",
            "group-hover/avatar:[filter:drop-shadow(0_0_1px_rgba(0,0,0,0.36))_drop-shadow(0_8px_16px_rgba(0,0,0,0.16))]",
            "dark:[filter:drop-shadow(0_4px_12px_rgba(0,0,0,0.4))] dark:group-hover/avatar:[filter:drop-shadow(0_8px_18px_rgba(0,0,0,0.5))]",
          )}
        >
          <Image
            src={workdaySticker}
            alt="Saketh Kusuma winking workday sticker"
            fill
            preload
            placeholder="blur"
            sizes="(max-width: 640px) 160px, 220px"
            className={cn(
              "object-contain object-center transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              showIdea
                ? "opacity-0 motion-safe:scale-[0.96] motion-safe:blur-[3px]"
                : "opacity-100 motion-safe:scale-100 motion-safe:blur-0",
            )}
          />
          <Image
            src={ideaSticker}
            alt="Saketh Kusuma thoughtful idea sticker"
            fill
            loading="eager"
            placeholder="blur"
            sizes="(max-width: 640px) 160px, 220px"
            className={cn(
              "object-contain object-center transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              showIdea
                ? "opacity-100 motion-safe:scale-100 motion-safe:blur-0"
                : "opacity-0 motion-safe:scale-[0.96] motion-safe:blur-[3px]",
            )}
          />
        </div>
      </button>

      {/* One-time hint until first click, brief confirmation on tap, and hover / keyboard focus tooltip */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 inline-flex -translate-x-1/2 origin-bottom items-center justify-center rounded-md bg-popover px-2.5 py-1 text-xs font-medium whitespace-nowrap text-popover-foreground shadow-md ring-1 ring-border transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          showHint || showTapTip
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-1 scale-95 opacity-0 group-hover/avatar:translate-y-0 group-hover/avatar:scale-100 group-hover/avatar:opacity-100 group-has-focus-visible/avatar:translate-y-0 group-has-focus-visible/avatar:scale-100 group-has-focus-visible/avatar:opacity-100",
        )}
      >
        <TextMorph plugins={MORPH_PLUGINS} ease={MORPH_EASE}>
          {labelText}
        </TextMorph>
      </span>
    </div>
  );
}
