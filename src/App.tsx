import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HOOK_PRESETS } from './content/demo';
import type { HeadlineVariant } from './content/vi';
import { AgentsGatesSection } from './sections/AgentsGatesSection';
import { BeforeAfterProofSection } from './sections/BeforeAfterProofSection';
import { FaqFinaleSection } from './sections/FaqFinaleSection';
import { HeroDarkRoom } from './sections/HeroDarkRoom';
import { HeroEditorialMotion } from './sections/HeroEditorialMotion';
import { InteractiveDemoSection } from './sections/InteractiveDemoSection';
import { Navigation } from './sections/Navigation';
import { StoryScrollSection } from './sections/StoryScrollSection';

function readQueryFlags() {
  if (typeof window === 'undefined') {
    return {
      variant: 'a' as 'a' | 'b',
      headline: 'primary' as HeadlineVariant,
      reduced: false,
      staticMode: false,
      beat: undefined as number | undefined,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const beatRaw = params.get('beat');
  const parsedBeat = beatRaw !== null ? Number(beatRaw) : undefined;
  return {
    variant: (params.get('variant') === 'b' ? 'b' : 'a') as 'a' | 'b',
    headline: (params.get('headline') === 'short' ? 'short' : 'primary') as HeadlineVariant,
    reduced: params.get('reduced') === '1',
    staticMode: params.get('static') === '1',
    beat:
      typeof parsedBeat === 'number' && Number.isInteger(parsedBeat) && parsedBeat >= 0 && parsedBeat <= 4
        ? parsedBeat
        : undefined,
  };
}

export const App: React.FC = () => {
  const flags = useMemo(() => readQueryFlags(), []);

  const [sharedHookText, setSharedHookText] = useState<string>(HOOK_PRESETS[0].hookText);
  const [hasInteractedDemo, setHasInteractedDemo] = useState<boolean>(false);
  const [showStickyCta, setShowStickyCta] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const heroCtaRef = useRef<HTMLButtonElement>(null);
  const demoSectionRef = useRef<HTMLElement>(null);

  const systemReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);
  const reducedMotion = flags.reduced || systemReducedMotion;

  // Observe Hero CTA to reveal sticky topbar CTA only after Hero CTA leaves viewport (S00)
  useEffect(() => {
    if (flags.variant === 'b') return;
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const ctaEl = heroCtaRef.current;
    if (!ctaEl || typeof IntersectionObserver === 'undefined') {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setShowStickyCta(!entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ctaEl);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [flags.variant]);

  const handleJumpToDemo = useCallback(() => {
    const el = demoSectionRef.current ?? document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      // Focus section container cleanly (does not pop virtual keyboard on mobile)
      el.focus({ preventScroll: true });
    }
  }, [reducedMotion]);

  const handleJumpToStory = useCallback(() => {
    const el = document.getElementById('quy-trinh');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [reducedMotion]);

  const handleHookChange = useCallback((nextText: string, markInteracted: boolean) => {
    setSharedHookText(nextText);
    if (markInteracted) {
      setHasInteractedDemo(true);
    }
  }, []);

  // Preserve Direction B preview strictly behind ?variant=b for archive reference
  if (flags.variant === 'b') {
    return (
      <div id="top">
        <HeroEditorialMotion
          headlineVariant={flags.headline}
          forceReducedMotion={reducedMotion}
          disableAutoplay={flags.staticMode}
          initialBeat={flags.beat}
        />
      </div>
    );
  }

  return (
    <div id="top" className="lp-page">
      <a className="skip-link" href="#noi-dung-chinh">
        Bỏ qua thanh điều hướng
      </a>

      {/* S00 · Smart Sticky Navigation */}
      <Navigation
        showStickyCta={showStickyCta}
        isScrolled={isScrolled}
        onJumpToDemo={handleJumpToDemo}
      />

      {/* S01–S06 wrapped in single semantic <main> */}
      <main id="noi-dung-chinh">
        <HeroDarkRoom
          headlineVariant={flags.headline}
          forceReducedMotion={reducedMotion}
          disableAutoplay={flags.staticMode}
          initialBeat={flags.beat}
          hideBuiltInNav={true}
          syncedHookText={sharedHookText}
          onJumpToDemo={handleJumpToDemo}
          onJumpToStory={handleJumpToStory}
          ctaRef={heroCtaRef}
        />

        {/* S02 · 5-Step Sticky Scroll Story */}
        <StoryScrollSection
          currentHookText={sharedHookText}
          onSkipToDemo={handleJumpToDemo}
        />

        {/* S03 · 3 AI Agents & 3 Human Decision Gates */}
        <AgentsGatesSection />

        {/* S04 · Interactive Vietnamese Hook Demo (#demo) */}
        <InteractiveDemoSection
          sectionRef={demoSectionRef}
          hookText={sharedHookText}
          reducedMotion={reducedMotion}
          onHookChange={handleHookChange}
        />

        {/* S05 · Before & After Proof + Honest r004 Structure */}
        <BeforeAfterProofSection currentHookText={sharedHookText} />

        {/* S06 · FAQ + Playhead Finale */}
        <FaqFinaleSection
          currentHookText={sharedHookText}
          hasInteractedDemo={hasInteractedDemo}
          onJumpToDemo={handleJumpToDemo}
        />
      </main>
    </div>
  );
};

export default App;
