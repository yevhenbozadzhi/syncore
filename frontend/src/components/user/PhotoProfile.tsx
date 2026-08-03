import { getMe } from "@/lib/api";
import { useEffect, useState } from "react";
import { User } from "@/lib/types";
import { getAvatarUrl } from "@/lib/helpers/avatar";
import Link from "next/link";

export default function PhotoProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getMe();
        setUser(data.user);
      } catch (error) {
        setError(error instanceof Error ? error.message : String(error));
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="h-11 w-11 animate-pulse rounded-xl bg-ink/10" aria-hidden />
    );
  }

  if (error || !user) return null;

  const avatarUrl = getAvatarUrl(user.avatar);
  const initials = user.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Link
      href="/profile"
      className="group relative block h-11 w-11 overflow-hidden rounded-xl border border-line bg-white/80 transition hover:border-amber/50"
      aria-label="Open profile"
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={user.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-ink/70">
          {initials || "?"}
        </span>
      )}
    </Link>
  );
}
