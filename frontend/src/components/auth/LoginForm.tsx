"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { authApi } from "@/lib/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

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
    <form className="flex w-full max-w-xs flex-col gap-3.5" onSubmit={handleSubmit}>
      <h3 className="font-display text-2xl text-ink">Login</h3>
      <Input
        type="email"
        name="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        name="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" className="landing-cta mt-1">
        Login
      </Button>
      <p className="text-center text-sm text-ink/45 md:hidden">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="cursor-pointer font-medium text-sea transition hover:text-sea-deep"
        >
          Register
        </button>
      </p>
    </form>
  );
}
