"use client";

import { useState } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { authApi } from "@/lib/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await authApi.register(
        name,
        email,
        password,
        confirmPassword,
      );
      router.push("/dashboard");
      toast.success("Register successful");
      return res;
    } catch (error) {
      console.error(error);
      toast.error("Failed to register");
    }
  };

  return (
    <form className="flex w-full max-w-xs flex-col gap-3.5" onSubmit={handleSubmit}>
      <h3 className="font-display text-2xl text-ink">Register</h3>
      <Input
        type="text"
        name="name"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
      <Input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <Button type="submit" className="landing-cta mt-1">
        Register
      </Button>
      <p className="text-center text-sm text-ink/45 md:hidden">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="cursor-pointer font-medium text-sea transition hover:text-sea-deep"
        >
          Login
        </button>
      </p>
    </form>
  );
}
