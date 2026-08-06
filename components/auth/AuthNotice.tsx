"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/language";

/**
 * A brief confirmation strip pinned to the top of the page, used by the login
 * and register flows in the moment between a successful submit and the
 * redirect that follows.
 *
 * Separate from components/ui/Toast.tsx on purpose: that one sits at the
 * bottom and only exists inside the Super Admin tree, where its provider is
 * mounted. Moving it would change the dashboard's behaviour to serve a public
 * page, so this is its own small piece rather than a shared one bent out of
 * shape.
 *
 * `role="status"` with aria-live polite means a screen reader announces the
 * confirmation without stealing focus — which matters here, since the message
 * is on screen only briefly before the page navigates away.
 */
export default function AuthNotice({ message }: { message: string | null }) {
  const { dir } = useLanguage();

  return (
    <div
      dir={dir}
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto w-full max-w-md rounded-2xl border border-accent-gold/40 bg-black/85 px-5 py-3 text-center text-sm font-semibold text-accent-gold shadow-2xl backdrop-blur-xl"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
