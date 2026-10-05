"use client";

import { Button, LinkButton } from "@/components/ui/Button";
import { RefreshIcon } from "@/components/ui/Icon";
import { useLegendData, type LegendPageData, type RawLegendData } from "@/lib/useLegendData";
import { videoSourceUrl, videoThumbnail } from "@/lib/videoSource";
import { BRAND_ACCENT } from "@/lib/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import LegendHero from "./LegendHero";
import LegendQuickFacts from "./LegendQuickFacts";
import LegendStory from "./LegendStory";
import LegendGallery from "./LegendGallery";
import LegendTimeline from "./LegendTimeline";
import LegendVideoTheatre from "./LegendVideoTheatre";
import { useT } from "@/lib/i18n/useT";
import { useTrackLegendView } from "@/lib/auth/useTrackActivity";
import type { ChromeNav } from "@/lib/chrome";

// A static import, not `next/dynamic` + `<Suspense>`: the boundary made React
// outline the rail into a hidden `<div>` after the footer, so the related-legend
// links only existed for a client that ran JavaScript. See the "no loading.tsx
// on content routes" note in app/[lang]/layout.tsx.
import LegendRelated from "./LegendRelated";

type NavData = { chrome: ChromeNav };

function LoadingSkeleton({ nav }: { nav: NavData }) {
  return (
    <div className="min-h-screen bg-background" aria-busy="true">
      <Header chrome={nav.chrome} />
      <div className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
        <div className="skeleton h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
          <div className="skeleton mb-3 h-4 w-32 rounded-md" />
          <div className="skeleton mb-2 h-10 w-64 rounded-lg" />
          <div className="skeleton h-6 w-48 rounded-md" />
        </div>
      </div>
      <div className="wide-container mt-14 space-y-6 pb-24">
        <div className="skeleton h-10 w-56 rounded-lg" />
        <div className="skeleton h-48 rounded-3xl" />
        <div className="skeleton h-48 rounded-3xl" />
      </div>
    </div>
  );
}

function StatusScreen({
  title,
  message,
  onRetry,
  nav,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
  nav: NavData;
}) {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Header chrome={nav.chrome} />
      <h1 className="font-heading text-3xl font-black text-foreground">{title}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">{message}</p>
      <div className="mt-8 flex items-center gap-3">
        {onRetry && (
          <Button onClick={onRetry} variant="accent" size="sm">
            {t.common.retry}
            <RefreshIcon className="h-3.5 w-3.5" />
          </Button>
        )}
        <LinkButton href="/" variant="ghost" size="sm">
          {t.common.backHome}
        </LinkButton>
      </div>
    </div>
  );
}

/**
 * Decorative ambience threaded behind the whole page: a warm wash near the
 * top and a faint film-grain texture. A sibling of the content (never an
 * ancestor) so it can carry its own `overflow-hidden` without affecting the
 * layout of anything below it.
 */
function PageAmbient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-amber-950/15 via-transparent to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}

/** A single ornamental seam separating the hero belt from the rest of the page. */
function HorizonSeam() {
  return (
    <div className="relative h-20 w-full overflow-hidden md:h-28" aria-hidden="true">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-10">
        <path
          d="M0,160 Q180,120 360,150 T720,140 T1080,155 T1440,145 L1440,200 L0,200 Z"
          fill={BRAND_ACCENT}
        />
      </svg>
    </div>
  );
}

function LegendContent({
  data,
  nav,
}: {
  data: LegendPageData;
  nav: NavData;
}) {
  const { legend, videos, chapters, timeline, related } = data;
  useTrackLegendView(legend.id);
  const worldBanner = legend.sub_category
    ? nav.chrome.worlds.find((world) => world.title === legend.sub_category)
    : undefined;

  return (
    <div className="relative min-h-screen">
      <PageAmbient />
      <Header chrome={nav.chrome} />

      {/*
        The page's main content region.

        Every landmark page on the site (ContentPage, LegalDocumentScreen,
        CategoryScreen, OceanArchiveScreen, Home) wraps its content in a
        `<main>`; the legend, world and ocean listing screens did not, which
        left 103 of the site's 587 Arabic URLs with no `main` landmark at all.

        That is not a cosmetic gap. A `main` landmark is how a crawler, a
        screen reader and several of the quality heuristics Google's spam and
        "thin content" classifiers run on decide *which* part of the document is
        the page's content and which part is repeated chrome. Without one they
        are left inferring it, and on a page whose header, breadcrumb bar and
        footer carry more text than some of the sections do, what they infer is
        the wrong thing.

        It wraps from the breadcrumb bar to `LegendRelated`, so Header stays a
        sibling (its `banner` role) rather than being nested inside main, and
        Footer likewise below.
      */}
      <main className="relative z-10">
        <div className="relative">
          <Breadcrumbs
            category={legend.category}
            subCategory={legend.sub_category}
            name={legend.name}
            worldHref={worldBanner?.href}
          />
          <LegendHero
            legend={legend}
            hasVideos={videos.length > 0}
            hasChapters={chapters.length > 0}
            videoPosterUrl={
              videos[0]
                ? videoThumbnail(videoSourceUrl(videos[0]), videos[0].poster_url)
                : null
            }
          />
        </div>

        <LegendQuickFacts legend={legend} />
        <HorizonSeam />

        <LegendStory descText={legend.desc_text} chapters={chapters} />
        <LegendGallery chapters={chapters} />
        <LegendTimeline timeline={timeline} />
        {/* The legend's own artwork stands in for any film whose platform
            exposes no thumbnail (Vimeo, Facebook, a direct .mp4). */}
        <LegendVideoTheatre
          videos={videos}
          fallbackImage={legend.backdrop_image_url || legend.card_image_url}
        />

        <LegendRelated items={related} />
      </main>

      <div className="relative">
        <Footer chrome={nav.chrome} />
      </div>
    </div>
  );
}

export default function LegendScreen({
  slug,
  initialData,
  chrome,
}: {
  slug: string;
  /** Complete server-fetched page payload — see lib/seo/fetchForMetadata.ts. */
  initialData?: RawLegendData;
  /**
   * The header/footer links, already derived on the server.
   *
   * This used to be the whole `RawFeed` so that the hook could re-derive the
   * nav in the browser. Nothing on a legend page reads the feed except its
   * chrome and the one world link below, so the entire catalogue was crossing
   * the boundary — on the site's highest-traffic page type — to produce three
   * short lists. `getChromeNav()` produces them once, server-side, from the
   * same `cache()`d fetch and the same `buildFeed()` derivation.
   */
  chrome: ChromeNav;
}) {
  const { state, retry } = useLegendData(slug, initialData);
  const t = useT();

  const nav: NavData = { chrome };

  if (state.status === "loading") return <LoadingSkeleton nav={nav} />;
  if (state.status === "error")
    return (
      <StatusScreen
        title={t.legendPage.loadErrorTitle}
        message={t.legendPage.loadErrorMessage(state.message)}
        onRetry={() => void retry()}
        nav={nav}
      />
    );
  if (state.status === "empty")
    return <StatusScreen title={t.legendPage.notFoundTitle} message={t.legendPage.notFoundMessage} nav={nav} />;

  return <LegendContent data={state.data} nav={nav} />;
}
