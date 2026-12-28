"use client";

import Image from "next/image";
import { useState } from "react";
import workdaySticker from "../../public/Winking Laptop Workday Sticker.png";
import ideaSticker from "../../public/Thoughtful Idea Lightbulb Sticker.png";
import { cn } from "@/lib/utils";

/** Interactive profile avatar that toggles between two sticker portraits on click. */
export default function ProfileAvatar() {
  const [showIdea, setShowIdea] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setShowIdea((prev) => !prev)}
      aria-pressed={showIdea}
      aria-label={
        showIdea
          ? "Show winking workday sticker of Saketh Kusuma"
          : "Show thoughtful idea sticker of Saketh Kusuma"
      }
      className="group relative size-20 sm:size-26 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-border bg-white p-1 shadow-sm ring-1 ring-black/5 transition-all hover:shadow-md active:scale-[0.98] dark:bg-card dark:ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative h-full w-full overflow-hidden rounded-lg bg-white">
        <Image
          src={workdaySticker}
          alt="Saketh Kusuma winking workday sticker"
          fill
          preload
          placeholder="blur"
          sizes="(max-width: 640px) 160px, 220px"
          className={cn(
            "object-cover object-center scale-[1.06] transition-opacity duration-200",
            showIdea ? "opacity-0" : "opacity-100",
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
            "object-cover object-center scale-[1.06] transition-opacity duration-200",
            showIdea ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    </button>
  );
}
