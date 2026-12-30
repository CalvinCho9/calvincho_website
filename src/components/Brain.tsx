import { Component, For, Show, createSignal, onCleanup } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { MIRROR, Region, outline, regions, shapeOf } from "../data/brain";
import { FADE_MS, ZOOM_MS, prefersReducedMotion, setWash } from "../zoom";

const Brain: Component = () => {
  const navigate = useNavigate();
  const [origin, setOrigin] = createSignal<string | null>(null);
  const [focused, setFocused] = createSignal<Region | null>(null);
  let wrap!: HTMLDivElement;
  let timer: number | undefined;
  let arrived = false;

  const open = (e: MouseEvent, r: Region) => {
    // Leave "open in new tab" and friends to the browser.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (origin()) return;
    if (prefersReducedMotion()) return navigate(r.href);

    const hit = (e.currentTarget as Element).getBoundingClientRect();
    const box = wrap.getBoundingClientRect();
    const x = hit.left + hit.width / 2;
    const y = hit.top + hit.height / 2;
    setOrigin(`${x - box.left}px ${y - box.top}px`);
    setWash({ x, y, color: r.color, leaving: false });
    timer = window.setTimeout(() => {
      arrived = true;
      navigate(r.href);
      setWash((w) => w && { ...w, leaving: true });
      window.setTimeout(() => setWash(null), FADE_MS);
    }, ZOOM_MS);
  };

  onCleanup(() => {
    clearTimeout(timer);
    // Left some other way mid-zoom (e.g. the browser's back button).
    if (!arrived) setWash(null);
  });

  return (
    <div
      ref={wrap}
      class="brain"
      classList={{ zooming: !!origin() }}
      style={{ "transform-origin": origin() ?? undefined }}
    >
      <svg viewBox="-44 18 888 806" role="group" aria-label="Brain map: choose a section">
        <g class="brain-shadow" transform="translate(0 22)">
          <path d={outline} />
          <path d={outline} transform={MIRROR} />
        </g>
        <For each={regions}>
          {(r) => {
            const s = shapeOf(r);
            return (
              <g>
                <a
                  href={r.href}
                  aria-label={r.name}
                  class="region"
                  classList={{ [r.side]: true }}
                  on:click={(e: MouseEvent) => open(e, r)}
                  on:focus={(e: FocusEvent) =>
                    (e.currentTarget as Element).matches(":focus-visible") && setFocused(r)}
                  on:blur={() => setFocused(null)}
                >
                  <g transform={s.transform}>
                    <path class="region-shape" d={s.path} fill={r.color} />
                    <path class="region-folds" d={s.folds} />
                  </g>
                  <text x={s.x} y={s.y} class="region-label">{r.label}</text>
                  <text x={s.x} y={s.y + 32} class="region-caption">{r.caption}</text>
                </a>
              </g>
            );
          }}
        </For>
        {/* Drawn last so neighbouring regions can't cover the outline. */}
        <Show when={focused()}>
          {(r) => (
            <g transform={shapeOf(r()).transform}>
              <path class="region-focus" d={shapeOf(r()).path} />
            </g>
          )}
        </Show>
      </svg>
    </div>
  );
};

export default Brain;
