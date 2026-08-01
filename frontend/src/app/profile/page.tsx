"use client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getMe } from "@/lib/api";
import { updateUserAvatar, updateUserProfile } from "@/lib/api/user/user";
import { getAvatarUrl } from "@/lib/helpers/avatar";
import { User } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleUpdateProfile = async () => {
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
      toast.success(updatedUser.message);
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAvatar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = await updateUserAvatar(formData.get("avatar") as File);
    if (!data.success) {
      setError(data.message);
      return;
    }
    const me = await getMe();
    setUser(me.user);
    toast.success(data.message);
    setError(null);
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

  return (
    <div>
      <Button onClick={() => router.push("/dashboard")}>
        Back to Dashboard
      </Button>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {user && (
        <div>
          {getAvatarUrl(user.avatar) && (
            <img
              src={getAvatarUrl(user.avatar)!}
              alt="Avatar"
              className="w-20 h-20 rounded-full object-cover"
            />
          )}
          <p className="text-lg font-bold">Name: {user.name}</p>
          <p className="text-lg font-bold">Email: {user.email}</p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="name">Name</label>
        <Input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="email">Email</label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button onClick={handleUpdateProfile}>Update Profile</Button>
      </div>

      <form onSubmit={handleUpdateAvatar} encType="multipart/form-data">
        <Input name="avatar" type="file" />
        <Button type="submit">Update Avatar</Button>
      </form>
    </div>
  );
}
