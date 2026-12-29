"use client";
import { Heart } from "lucide-react";
import Paragraph from "./Paragraph";
import { useSyncExternalStore } from "react";

const LIKED_EVENT = "portfolio-liked-change";

function subscribeLiked(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LIKED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LIKED_EVENT, onStoreChange);
  };
}

const getLikedSnapshot = () => localStorage.getItem("liked") === "true";
const getLikedServerSnapshot = () => false;

const FooterParagraph = () => {
  const liked = useSyncExternalStore(
    subscribeLiked,
    getLikedSnapshot,
    getLikedServerSnapshot,
  );

  const toggleLike = () => {
    const next = !liked;
    if (next) {
      localStorage.setItem("liked", "true");
    } else {
      localStorage.removeItem("liked");
    }
    window.dispatchEvent(new Event(LIKED_EVENT));
  };
  return (
    <Paragraph className='flex gap-1 items-center text-xs text-secondary'>
      Built with{" "}
      <button
        type="button"
        onClick={toggleLike}
        aria-pressed={liked}
        aria-label={liked ? "Unlike portfolio" : "Like portfolio"}
        data-sound="like"
        className="inline-flex items-center justify-center cursor-pointer rounded-sm text-secondary transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Heart
          aria-hidden="true"
          className="h-4 w-4"
          fill={liked ? "#DE7E6A" : "transparent"}
          stroke={liked ? "#DE7E6A" : "currentColor"}
        />
      </button>{" "}
      <span className='text-xs text-secondary'>and late-night commits.</span>
    </Paragraph>
  )
}

export default FooterParagraph