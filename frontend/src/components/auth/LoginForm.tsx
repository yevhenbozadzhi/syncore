"use client";
import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { authApi } from "@/lib/authApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function LoginForm({ onSwitch }: { onSwitch: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await authApi.login(email, password);
      router.push("/dashboard");
      toast.success("Login successful");
      return res;
    } catch (error) {
      console.error(error);
      toast.error("Failed to login");
    }
  };
  return (
    <div className="p-20">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></Input>
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></Input>
        <Button type="submit">Login</Button>
        <p className="text-center text-sm text-gray-500">
          Don't have an account?
          <Link href="/auth" className="text-blue-500" onClick={onSwitch}>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
