"use client";

import { useEffect } from "react";
import { listen } from "tonette/vanilla";

/** Attaches Tonette's automatic UI sound listeners without mounting the dev panel. */
export default function SoundListener() {
  useEffect(() => listen(), []);
  return null;
}
