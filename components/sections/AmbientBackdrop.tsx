"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import { useCoarsePointer } from "@/lib/motionPresets";

/**
 * `visible` is what makes the exit half of the crossfade possible without
 * framer-motion's `AnimatePresence`: releasing a card does not unmount the
 * layer, it flips this to false so CSS fades the same artwork back out. The
 * node is only replaced when a different card takes over.
 */
type Ambient = { id: string; image: string; visible: boolean } | null;

type AmbientApi = {
  /** Called by a card on hover/focus to take over the page atmosphere. */
  focus: (id: string, image: string) => void;
  /** Called on hover/focus out — only clears if this card still owns it. */
  release: (id: string) => void;
};

const AmbientContext = createContext<AmbientApi | null>(null);

/** No-op outside a provider so cards stay usable on any page. */
const NOOP: AmbientApi = { focus: () => {}, release: () => {} };

export function useAmbient(): AmbientApi {
  return useContext(AmbientContext) ?? NOOP;
}

/**
 * Page-wide atmosphere that reacts to whichever legend is being browsed.
 *
 * Performance is the whole design here. An earlier version blurred a
 * full-viewport image (`blur-2xl`) *and* animated its scale for nine seconds,
 * which meant the compositor re-rendered a fullscreen blur every frame on
 * every hover — the main source of the page's lag.
 *
 * Instead this requests a deliberately small, low-quality source and lets the
 * browser upscale it to fill the viewport. The upscale supplies the softness
 * for free, with no filter and no continuous animation: the only thing that
 * ever changes is opacity, which the compositor handles on the GPU.
 */
export function AmbientProvider({ children }: { children: React.ReactNode }) {
  const [ambient, setAmbient] = useState<Ambient>(null);
  const ownerRef = useRef<string | null>(null);

  const focus = useCallback((id: string, image: string) => {
    ownerRef.current = id;
    setAmbient({ id, image, visible: true });
  }, []);

  const release = useCallback((id: string) => {
    // Ignore a stale leave that fires after the pointer already entered the
    // next card, otherwise moving along a row would flicker the backdrop out.
    if (ownerRef.current !== id) return;
    ownerRef.current = null;
    // Keeps the artwork mounted at opacity 0 so it fades out rather than
    // vanishing in a frame.
    setAmbient((current) => (current ? { ...current, visible: false } : null));
  }, []);

  const api = useMemo(() => ({ focus, release }), [focus, release]);

  /*
   * The whole feature is hover-driven — a card takes over the page atmosphere
   * on `mouseenter`/`focus` — so on a touch screen it has nothing to respond
   * to and never once fired. It was still mounting a full-viewport layer and,
   * through it, an animation library, on the device least able to afford
   * either. Touch screens get the static scrim only.
   *
   * `useCoarsePointer` is read through an external store rather than during
   * render, so the server HTML and the first client render agree; a phone
   * corrects itself on the render right after hydration, before any hover
   * could have happened anyway.
   */
  const coarse = useCoarsePointer();

  return (
    <AmbientContext.Provider value={coarse ? NOOP : api}>
      <AmbientLayer ambient={coarse ? null : ambient} />
      {children}
    </AmbientContext.Provider>
  );
}

function AmbientLayer({ ambient }: { ambient: Ambient }) {
  /*
   * A plain CSS opacity transition where framer-motion's `AnimatePresence`
   * used to be. The animation was never more than "fade one layer in, fade the
   * old one out", which is two declarations the compositor runs on the GPU —
   * and it was the only reason an animation library sat in the home page's
   * first-load JavaScript.
   *
   * `key` restarts the transition when a different card takes over;
   * `ambient.visible` drives the fade out in place. `motion-reduce` drops the
   * transition rather than the layer, so the preference is honoured without a
   * second code path.
   */
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {ambient && (
        <div
          key={ambient.id}
          className={`absolute inset-0 transition-opacity duration-[900ms] ease-[var(--ease-cine)] motion-reduce:transition-none ${
            ambient.visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={ambient.image}
            unoptimized={needsUnoptimized(ambient.image)}
            alt=""
            fill
            // A quarter-width, low-quality source upscaled to full bleed:
            // the softness is a by-product of the upscale, not a filter.
            sizes="25vw"
            quality={30}
            className="scale-110 object-cover opacity-[0.19]"
          />
        </div>
      )}

      {/* Permanent scrim — guarantees contrast whatever art is showing. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/25 to-background/55" />
      <div className="luxe-vignette absolute inset-0 opacity-70" />
    </div>
  );
}
