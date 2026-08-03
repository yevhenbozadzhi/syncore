"use client";

import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-dashboard relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="bg-dashboard-grid pointer-events-none absolute inset-0" />

      <div className="landing-orb landing-orb-amber pointer-events-none -left-24 -top-24 h-72 w-72 sm:h-96 sm:w-96" />
      <div className="landing-orb landing-orb-sea pointer-events-none -right-20 top-1/4 h-64 w-64 sm:h-80 sm:w-80" />
      <div className="landing-orb landing-orb-ink pointer-events-none bottom-0 left-1/3 h-56 w-56 sm:h-72 sm:w-72" />

      <div className="animate-landing-card pointer-events-none absolute right-[8%] top-[18%] hidden w-56 md:block lg:right-[12%] lg:w-64">
        <div className="bank-card-face relative h-36 overflow-hidden rounded-2xl p-4 text-paper shadow-[0_30px_80px_-40px_rgba(12,18,34,0.65)] lg:h-40">
          <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-amber/25 blur-2xl" />
          <div className="relative flex h-full flex-col justify-between">
            <span className="font-display text-sm tracking-wide">Syncore</span>
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-paper/80">
                •••• 6682
              </p>
              <p className="mt-1 font-display text-lg">Start with Syncore</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <p className="animate-landing-sub mb-4 text-xs font-semibold tracking-[0.28em] text-ink/40 uppercase">
          Modern banking
        </p>

        <h1 className="animate-landing-brand font-display text-5xl text-ink sm:text-6xl md:text-7xl">
          Syncore
        </h1>

        <div className="animate-landing-line my-5 h-px w-24 origin-center bg-amber/70" />

        <p className="animate-landing-sub max-w-md text-base text-ink/55 sm:text-lg">
          Your cards, transfers, and account — in one calm place.
        </p>

        <div className="animate-landing-cta mt-10">
          <Link href="/auth">
            <Button className="landing-cta w-auto bg-ink px-8 py-3.5 text-paper hover:bg-ink-soft">
              Start your journey
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
