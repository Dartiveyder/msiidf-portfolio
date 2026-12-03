"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export type HeroCta = {
  label: string;
  href: string;
};

export type HeroProps = {
  videoSrc?: string;
  videoPoster?: string;
  skills?: string[];
  subtitle: string;
  primaryCta: HeroCta;
  secondaryCta: HeroCta;
  /** Repeated background ticker text behind the video */
  tickerText?: string;
};

export function Hero({
  videoSrc,
  videoPoster,
  skills = ["Product Design", "UX Design", "UI Design", "UX Research"],
  subtitle,
  primaryCta,
  secondaryCta,
  tickerText = "FIGMA · FRAMER · FIGMA · FRAMER · FIGMA · FRAMER · FIGMA · FRAMER",
}: HeroProps) {
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    if (!videoSrc) return;
    if (document.readyState === "complete") {
      const id = requestAnimationFrame(() => setPlayVideo(true));
      return () => cancelAnimationFrame(id);
    }
    const onLoad = () => setPlayVideo(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, [videoSrc]);

  return (
    <section className="relative overflow-hidden border-b border-border-hairline bg-bg-pure px-5 pt-[90px] pb-[50px] text-center content:px-12 content:pt-[120px] content:pb-[90px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center whitespace-nowrap font-mono text-xs tracking-[0.3em] text-primary opacity-[0.08]"
      >
        {tickerText}
      </div>

      <div className="relative">
        {videoSrc && playVideo ? (
          <video
            src={videoSrc}
            poster={videoPoster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            width={1920}
            height={1080}
            className="mx-auto -mt-4 block h-auto w-full max-w-[900px] rounded-2xl"
          />
        ) : videoSrc && videoPoster ? (
          // Plain <img> on purpose: this is the LCP element, and it must be served
          // straight from the static file (CDN edge, no transform hop) rather than
          // through /_next/image, whose on-demand resize/recompress adds real
          // latency under throttled connections.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={videoPoster}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            className="mx-auto -mt-4 block h-auto w-full max-w-[900px] rounded-2xl"
          />
        ) : null}

        {skills.length > 0 ? (
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="cursor-default rounded-lg border border-border-muted bg-surface-alt px-4 py-2.5 font-body text-sm font-medium text-text-soft transition-colors hover:border-primary hover:bg-[#282828]"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : null}

        <p className="mx-auto mt-8 max-w-[640px] font-body text-base leading-[1.55] text-text-secondary content:text-xl">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 content:flex-row content:flex-wrap content:justify-center">
          <Link
            href={primaryCta.href}
            className="box-border inline-flex w-full max-w-[280px] min-w-[180px] items-center justify-center rounded-lg bg-primary px-[26px] py-3.5 font-nav text-base font-normal tracking-[0.04em] text-text-oninverted no-underline transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary content:w-[240px] content:max-w-none"
          >
            {primaryCta.label}
          </Link>
          <Link
            href={secondaryCta.href}
            className="box-border inline-flex w-full max-w-[280px] min-w-[180px] items-center justify-center rounded-lg border border-border-strong bg-transparent px-[26px] py-3.5 font-nav text-base font-normal tracking-[0.04em] text-text no-underline transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary content:w-[240px] content:max-w-none"
          >
            {secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
