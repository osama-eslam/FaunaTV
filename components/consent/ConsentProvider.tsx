"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { applyConsent, type ConsentDecision, type ConsentRecord } from "@/lib/consent/consent";
import {
  decideConsent,
  getConsentServerSnapshot,
  getConsentSnapshot,
  resetConsent,
  subscribeConsent,
} from "@/lib/consent/store";

type ConsentContextValue = {
  /** The stored decision, or null if none is in force. */
  consent: ConsentRecord | null;
  /** True once the browser has actually been read — gates the banner. */
  ready: boolean;
  preferencesOpen: boolean;
  decide: (advertising: ConsentDecision) => void;
  openPreferences: () => void;
  closePreferences: () => void;
  reset: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

/**
 * Holds the visitor's advertising-consent decision and keeps Google Consent
 * Mode in step with it.
 *
 * The decision itself comes from an external store (lib/consent/store.ts) via
 * `useSyncExternalStore`, so no effect writes state and the banner never
 * flashes at a returning visitor. The one effect here does what effects are
 * for — pushing React state out to an external system, in this case gtag.
 */
export default function ConsentProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const record = snapshot.status === "decided" ? snapshot.record : null;
  const ready = snapshot.status !== "unknown";
  const decision = record?.advertising ?? null;

  useEffect(() => {
    // Re-assert the stored decision on every load. The Consent Mode default is
    // set fresh to 'denied' in the document head each time, so without this a
    // returning visitor who accepted a month ago browses the whole session
    // under a denied signal and never sees a personalised ad.
    if (decision) applyConsent(decision);
  }, [decision]);

  const decide = useCallback((advertising: ConsentDecision) => {
    decideConsent(advertising);
    applyConsent(advertising);
    setPreferencesOpen(false);
  }, []);

  const reset = useCallback(() => {
    resetConsent();
    applyConsent("denied");
  }, []);

  return (
    <ConsentContext.Provider
      value={{
        consent: record,
        ready,
        preferencesOpen,
        decide,
        openPreferences: () => setPreferencesOpen(true),
        closePreferences: () => setPreferencesOpen(false),
        reset,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

/**
 * Returns null outside a provider rather than throwing. The Footer's cookie
 * preferences button renders on every page including the admin tree, and a
 * hard throw there would take down a page over a non-essential control.
 */
export function useConsent(): ConsentContextValue | null {
  return useContext(ConsentContext);
}
