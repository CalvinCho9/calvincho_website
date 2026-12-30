import { createSignal } from "solid-js";

/** The color wash that carries a click on the brain into the section page. */
export type Wash = { x: number; y: number; color: string; leaving: boolean };

export const [wash, setWash] = createSignal<Wash | null>(null);

export const ZOOM_MS = 620;
export const FADE_MS = 320;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
