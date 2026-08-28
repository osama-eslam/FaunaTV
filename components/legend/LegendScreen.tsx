"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Button, LinkButton } from "@/components/ui/Button";
import { RefreshIcon } from "@/components/ui/Icon";
import { useLegendData, type LegendPageData, type RawLegendData } from "@/lib/useLegendData";
import { useHomeFeed, buildFeed, type HomeFeed, type LegendCardRow, type VideoWithLegend } from "@/lib/useHomeFeed";
import type { WorldRow, LegendWorldLink } from "@/lib/supabase";
import { videoSourceUrl, videoThumbnail } from "@/lib/videoSource";
import { BRAND_ACCENT } from "@/lib/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import LegendHero from "./LegendHero";
import LegendQuickFacts from "./LegendQuickFacts";
import PremiumLock from "@/components/premium/PremiumLock";
import AccessCodeOwnerPanel from "@/components/premium/AccessCodeOwnerPanel";
import PremiumUnlockedBar from "@/components/premium/PremiumUnlockedBar";
import type { PremiumAccess } from "@/lib/premium/types";
import LegendStory from "./LegendStory";
import LegendGallery from "./LegendGallery";
import LegendTimeline from "./LegendTimeline";
import LegendVideoTheatre from "./LegendVideoTheatre";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { useTrackLegendView } from "@/lib/auth/useTrackActivity";

const LegendRelated = dynamic(() => import("./LegendRelated"), {
  loading: () => <div className="py-16 md:py-24" aria-busy="true" />,
  ssr: true,
});

type NavData = { legends: LegendCardRow[]; feed: HomeFeed };

function LoadingSkeleton({ nav }: { nav: NavData }) {
  return (
    <div className="min-h-screen bg-background" aria-busy="true">
      <Header legends={nav.legends} feed={nav.feed} />
      <div className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
        <div className="skeleton h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
          <div className="skeleton mb-3 h-4 w-32 rounded-md" />
          <div className="skeleton mb-2 h-10 w-64 rounded-lg" />
          <div className="skeleton h-6 w-48 rounded-md" />
        </div>
      </div>
      <div className="mx-auto mt-14 w-full max-w-7xl space-y-6 px-4 pb-24 sm:px-6 lg:px-8">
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
      <Header legends={nav.legends} feed={nav.feed} />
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
  access,
  isOwner,
}: {
  data: LegendPageData;
  nav: NavData;
  access: PremiumAccess;
  isOwner: boolean;
}) {
  const { legend, videos, chapters, timeline, related } = data;
  useTrackLegendView(legend.id);
  const worldBanner = legend.sub_category
    ? nav.feed.categoryBanners.find((banner) => banner.title === legend.sub_category)
    : undefined;

  return (
    <div className="relative min-h-screen bg-background">
      <PageAmbient />
      <Header legends={nav.legends} feed={nav.feed} />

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

      {/* Locked premium legend. By this point RLS has already withheld the
          chapters, timeline and videos, so those arrays are empty — the lock
          stands in for four empty sections rather than hiding populated ones.
          Removing this component would produce a bare page, not a leak. */}
      {/* The owner's code generator. Rendering is gated here for tidiness;
          the protection is that /api/access-codes re-checks the session on
          every call and answers 404 to everyone else, so forcing this to
          render in devtools yields a form whose buttons all fail. */}
      {legend.is_premium && isOwner && <AccessCodeOwnerPanel legendId={legend.id} />}

      {legend.is_premium && !access.hasAccess ? (
        <PremiumLock legend={legend} />
      ) : (
        <>
          {/* Premium identity survives being unlocked. The legend is still
              premium content; only this reader's relationship to it changed. */}
          {legend.is_premium && <PremiumUnlockedBar />}
          <LegendStory descText={legend.desc_text} chapters={chapters} />
          <LegendGallery chapters={chapters} />
          <LegendTimeline timeline={timeline} />
          {/* The legend's own artwork stands in for any film whose platform
              exposes no thumbnail (Vimeo, Facebook, a direct .mp4). */}
          <LegendVideoTheatre
            videos={videos}
            fallbackImage={legend.backdrop_image_url || legend.card_image_url}
          />
        </>
      )}

      <Suspense fallback={<div className="py-16 md:py-24" />}>
        <LegendRelated items={related} />
      </Suspense>

      <div className="relative">
        <Footer legends={nav.legends} feed={nav.feed} />
      </div>
    </div>
  );
}

export default function LegendScreen({
  slug,
  initialData,
  initialFeedData,
  // Defaults to permissive because a free legend never consults it, and a
  // premium one has RLS behind it regardless of what is passed here.
  access = { hasAccess: true },
  // Resolved on the server from the session. Defaults to false so any
  // route that forgets to pass it shows nothing rather than everything.
  isOwner = false,
}: {
  slug: string;
  /** True only for the platform owner. Gates the code generator below. */
  isOwner?: boolean;
  /** Premium access decision, computed on the server. */
  access?: PremiumAccess;
  /** Complete server-fetched page payload — see lib/seo/fetchForMetadata.ts. */
  initialData?: RawLegendData;
  initialFeedData?: {
    legends: LegendCardRow[];
    videos: VideoWithLegend[];
    worlds: WorldRow[];
    legendWorlds: LegendWorldLink[];
  };
}) {
  const { state, retry } = useLegendData(slug, initialData);
  const { legends: fetchedLegends, feed: fetchedFeed } = useHomeFeed();
  const { lang } = useLanguage();
  const t = useT();

  // Use server-provided feed data if available (prevents hydration mismatch)
  // Otherwise fall back to fetched data
  const legends = initialFeedData ? initialFeedData.legends : fetchedLegends;
  const feed = initialFeedData
    ? buildFeed(
        initialFeedData.legends,
        initialFeedData.videos,
        initialFeedData.worlds,
        initialFeedData.legendWorlds,
        lang
      )
    : fetchedFeed;

  const nav: NavData = { legends, feed };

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

  return <LegendContent data={state.data} nav={nav} access={access} isOwner={isOwner} />;
}
