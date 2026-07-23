"use client";
import { authApi } from "@/lib/api";
import { User } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { getMe } from "@/lib/api";
import Card from "./Card";

export default function Dashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe();
        setUser(data.user);
      } catch (error) {
        console.error("Failed to get user");
        setError("Failed to get user");
      } finally {
        setIsLoading(false);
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
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold">Dashboard</h1>
      <p className="text-lg font-bold">Welcome, {user?.name}</p>
      <div className="flex flex-row items-center justify-center gap-4">
        <Card />
        <Button onClick={handleLogout} className="w-fit">
          {isLoading ? "Logging out..." : "Logout"}
        </Button>
      </div>
    </div>
  );
}
