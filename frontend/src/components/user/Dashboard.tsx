"use client";
import { authApi, getMe } from "@/lib/api";
import { User } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import Card from "./Card";
import PhotoProfile from "./PhotoProfile";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe();
        if (!data) {
          router.push("/auth");
          return;
        }
        setUser(data.user);
      } catch (error) {
        console.error("Failed to get user");
        setError("Failed to get user");
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await authApi.logout();
      router.push("/auth");
    } catch (error) {
      console.error("Failed to logout");
      setError("Failed to logout");
    } finally {
      setIsLoading(false);
    }
  };

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="bg-dashboard relative min-h-screen overflow-hidden">
      <div className="bg-dashboard-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="animate-rise flex items-center justify-between gap-4 border-b border-ink/8 pb-5">
          <div>
            <h1 className="font-display text-3xl tracking-tight text-ink">
              Syncore
            </h1>
            <p className="mt-1 text-sm text-ink/55">
              Welcome back, {firstName}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/support"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border  
              cursor-pointer border-line bg-white/80 text-ink/70 transition hover:border-sea/40 hover:text-sea"
              aria-label="Open support chat"
            >
              <MessageCircle className="h-5 w-5 cursor-pointer" />
            </Link>
            <PhotoProfile />
            <Button
              onClick={handleLogout}
              className="w-auto border-line bg-white/75 px-4 text-ink hover:bg-white"
            >
              {isLoading ? "..." : "Log out"}
            </Button>
          </div>
        </header>

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <main className="animate-rise-delay flex flex-1 flex-col py-8">
          <Card />
        </main>
      </div>
    </div>
  );
}
