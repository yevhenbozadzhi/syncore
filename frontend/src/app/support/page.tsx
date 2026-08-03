"use client";

import Chat from "@/components/chat/Chat";
import { getMe } from "@/lib/api";
import { Message, User } from "@/lib/types";
import { useEffect, useState } from "react";
import { findChat } from "@/lib/chat/chat";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SupportPage() {
  const [user, setUser] = useState<User | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe();
        setUser(data.user);
        const chat = await findChat(data.user.id, "User");
        if (!chat || !chat._id) {
          toast.error("Failed to open chat");
          return;
        }
        setChatId(chat._id);
      } catch {
        toast.error("Failed to load support");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="bg-dashboard relative min-h-screen overflow-hidden">
      <div className="bg-dashboard-grid pointer-events-none absolute inset-0" />
      <div className="landing-orb landing-orb-amber pointer-events-none -left-20 top-0 h-64 w-64 opacity-80" />
      <div className="landing-orb landing-orb-sea pointer-events-none -right-16 bottom-10 h-56 w-56 opacity-70" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6 sm:px-6">
        <header className="animate-rise mb-6 flex items-start justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="mb-3 inline-flex items-center gap-1.5 text-sm text-ink/45 transition hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Link>
            <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
              Help center
            </p>
            <h1 className="font-display mt-1 text-3xl tracking-tight text-ink sm:text-4xl">
              Support
            </h1>
            <p className="mt-2 max-w-md text-sm text-ink/50">
              Write to Syncore support — we usually reply during business hours.
            </p>
          </div>
        </header>

        <main className="animate-rise-delay flex min-h-0 flex-1 flex-col pb-4">
          {loading && (
            <div className="flex flex-1 items-center justify-center rounded-2xl border border-line/80 bg-white/60 text-sm text-ink/45 backdrop-blur-sm">
              Connecting to support…
            </div>
          )}

          {!loading && user && chatId && (
            <Chat personId={user.id} personModel="User" chatId={chatId} />
          )}

          {!loading && (!user || !chatId) && (
            <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-line bg-white/50 text-sm text-ink/45">
              Could not open the chat. Try again later.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
