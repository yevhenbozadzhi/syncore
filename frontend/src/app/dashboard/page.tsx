"use client";
import Dashboard from "@/components/user/Dashboard";
import ProfilePage from "../profile/page";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
export default function DashboardPage() {
  const router = useRouter();
  return (
    <div>
      <Dashboard />
      <Button onClick={() => router.push("/profile")}>Profile</Button>
    </div>
  );
}
