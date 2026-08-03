"use client";

import { RegisterForm } from "@/components/auth/RegisterForm";
import { LoginForm } from "@/components/auth/LoginForm";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useState } from "react";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="bg-dashboard relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="bg-dashboard-grid pointer-events-none absolute inset-0" />
      <div className="landing-orb landing-orb-amber pointer-events-none -left-24 top-0 h-72 w-72" />
      <div className="landing-orb landing-orb-sea pointer-events-none -right-16 bottom-10 h-64 w-64" />

      <div className="relative z-10 w-full max-w-4xl animate-landing-cta">
        <div className="mb-6 text-center">
          <Link
            href="/"
            className="font-display text-3xl tracking-tight text-ink transition hover:text-ink-soft"
          >
            Syncore
          </Link>
        </div>

        {/* Mobile: one form at a time */}
        <div className="rounded-2xl border border-line/80 bg-white/70 p-6 shadow-[0_24px_60px_-36px_rgba(12,18,34,0.45)] backdrop-blur-sm md:hidden">
          {isRegister ? (
            <RegisterForm onSwitch={() => setIsRegister(false)} />
          ) : (
            <LoginForm onSwitch={() => setIsRegister(true)} />
          )}
        </div>

        {/* Desktop: split + sliding curtain */}
        <div className="relative hidden min-h-[460px] overflow-hidden rounded-2xl border border-line/80 bg-white/70 shadow-[0_24px_60px_-36px_rgba(12,18,34,0.45)] backdrop-blur-sm md:grid md:grid-cols-2">
          <div className="flex items-center justify-center p-8">
            <LoginForm onSwitch={() => setIsRegister(true)} />
          </div>
          <div className="flex items-center justify-center p-8">
            <RegisterForm onSwitch={() => setIsRegister(false)} />
          </div>

          <div
            className={`absolute inset-y-0 left-0 z-10 flex w-1/2 flex-col items-center justify-center bg-ink px-8 text-center text-paper transition-transform duration-500 ease-in-out ${
              isRegister ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber/20 blur-3xl" />
            <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-sea/25 blur-3xl" />

            <div className="relative">
              <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-paper/45 uppercase">
                Syncore
              </p>
              <h2 className="font-display text-3xl leading-tight">
                {isRegister
                  ? "Already have an account?"
                  : "New here? Create an account"}
              </h2>
              <p className="mx-auto mt-3 max-w-xs text-sm text-paper/55">
                {isRegister
                  ? "Sign in and continue managing your cards."
                  : "Join Syncore and start your banking journey."}
              </p>
              <Button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="landing-cta mt-8 w-auto border border-paper/20 bg-transparent px-8 text-paper hover:bg-paper/10"
              >
                {isRegister ? "Login" : "Register"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
