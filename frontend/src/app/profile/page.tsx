"use client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getMe } from "@/lib/api";
import {
  updateUserAvatar,
  updateUserPassword,
  updateUserProfile,
} from "@/lib/api/user/user";
import { getAvatarUrl } from "@/lib/helpers/avatar";
import { User } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ArrowLeft, CameraIcon } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleUpdateProfile = async () => {
    setSavingProfile(true);
    setError(null);
    try {
      const body: { name?: string; email?: string } = {};
      if (name && name !== user?.name) body.name = name;
      if (email && email !== user?.email) body.email = email;
      if (!body.name && !body.email) {
        setError("No changes");
        return;
      }
      const updatedUser = await updateUserProfile(body);
      if (!updatedUser.user) {
        setError(updatedUser.message);
        return;
      }
      setUser(updatedUser.user);
      setName(updatedUser.user.name || "");
      setEmail(updatedUser.user.email || "");
      toast.success(updatedUser.message);
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdateAvatar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const file = formData.get("avatar") as File | null;
      if (!file || !file.size) {
        setError("Choose an image file");
        return;
      }
      const data = await updateUserAvatar(file);
      if (!data.success) {
        setError(data.message);
        return;
      }
      const me = await getMe();
      setUser(me.user);
      toast.success(data.message);
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingPassword(true);
    setError(null);
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const password = String(formData.get("password") || "");
      const newPassword = String(formData.get("newPassword") || "");
      if (!password || !newPassword) {
        setError("Fill both password fields");
        return;
      }
      const updatedPassword = await updateUserPassword({
        password,
        newPassword,
      });
      toast.success(updatedPassword.message);
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setSavingPassword(false);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getMe();
        setUser(data.user);
        setName(data.user.name || "");
        setEmail(data.user.email || "");
      } catch (error) {
        setError(error instanceof Error ? error.message : String(error));
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const avatarUrl = user ? getAvatarUrl(user.avatar) : null;
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bg-dashboard relative min-h-screen overflow-hidden">
      <div className="bg-dashboard-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="animate-rise mb-8 flex items-center justify-between gap-4 border-b border-ink/8 pb-5">
          <div>
            <p className="font-display text-3xl tracking-tight text-ink">
              Profile
            </p>
            <p className="mt-1 text-sm text-ink/55">
              Manage your Syncore account
            </p>
          </div>
          <Button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="w-auto border-line bg-white/75 px-4 text-ink hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Button>
        </header>

        {loading && (
          <p className="animate-rise text-sm text-ink/50">Loading profile...</p>
        )}

        {error && (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {user && (
          <div className="animate-rise-delay space-y-6">
            <section className="rounded-2xl border border-line bg-white/75 p-6 shadow-[0_24px_60px_-42px_rgba(12,18,34,0.45)] backdrop-blur-sm">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="group relative h-24 w-24 shrink-0">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={user.name}
                      className="h-24 w-24 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-ink/10 font-display text-2xl text-ink/60">
                      {initials || "?"}
                    </div>
                  )}
                  <form
                    onSubmit={handleUpdateAvatar}
                    className="absolute inset-0 flex items-center justify-center rounded-2xl bg-ink/55 opacity-0 transition group-hover:opacity-100"
                  >
                    <label className="cursor-pointer">
                      <CameraIcon className="h-6 w-6 text-paper" />
                      <input
                        name="avatar"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => e.currentTarget.form?.requestSubmit()}
                      />
                    </label>
                  </form>
                </div>

                <div>
                  <p className="font-display text-2xl text-ink">{user.name}</p>
                  <p className="mt-1 text-sm text-ink/55">{user.email}</p>
                  <p className="mt-3 text-xs text-ink/40">
                    Hover photo to change avatar (JPG, PNG, WebP)
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-line bg-white/75 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
                Account
              </p>
              <h2 className="font-display mt-1 text-2xl text-ink">
                Personal details
              </h2>

              <div className="mt-5 space-y-4">
                <label className="block space-y-1.5 text-sm">
                  <span className="text-ink/50">Name</span>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="text-ink/50">Email</span>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <Button
                  type="button"
                  onClick={handleUpdateProfile}
                  disabled={savingProfile}
                  className="sm:w-auto"
                >
                  {savingProfile ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </section>

            <section className="rounded-2xl border border-line bg-white/75 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
                Security
              </p>
              <h2 className="font-display mt-1 text-2xl text-ink">Password</h2>
              <p className="mt-1 text-sm text-ink/50">
                Use a strong password you don&apos;t reuse elsewhere.
              </p>

              <form
                onSubmit={handleUpdatePassword}
                className="mt-5 space-y-4"
              >
                <label className="block space-y-1.5 text-sm">
                  <span className="text-ink/50">Current password</span>
                  <Input name="password" type="password" />
                </label>
                <label className="block space-y-1.5 text-sm">
                  <span className="text-ink/50">New password</span>
                  <Input name="newPassword" type="password" />
                </label>
                <Button
                  type="submit"
                  disabled={savingPassword}
                  className="bg-sea hover:bg-sea-deep sm:w-auto"
                >
                  {savingPassword ? "Updating..." : "Update password"}
                </Button>
              </form>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
