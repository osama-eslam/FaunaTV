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
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Ambient = { id: string; image: string } | null;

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
    setAmbient({ id, image });
  }, []);

  const release = useCallback((id: string) => {
    // Ignore a stale leave that fires after the pointer already entered the
    // next card, otherwise moving along a row would flicker the backdrop out.
    if (ownerRef.current !== id) return;
    ownerRef.current = null;
    setAmbient(null);
  }, []);

  const api = useMemo(() => ({ focus, release }), [focus, release]);

  return (
    <AmbientContext.Provider value={api}>
      <AmbientLayer ambient={ambient} />
      {children}
    </AmbientContext.Provider>
  );
}

function AmbientLayer({ ambient }: { ambient: Ambient }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {ambient && (
          <motion.div
            key={ambient.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Permanent scrim — guarantees contrast whatever art is showing. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/25 to-background/55" />
      <div className="luxe-vignette absolute inset-0 opacity-70" />
    </div>
  );
}
