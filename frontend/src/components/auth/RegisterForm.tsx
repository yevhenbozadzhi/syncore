"use client";

import { useState } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { authApi } from "@/lib/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";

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
    <div className="p-20">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></Input>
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
        <Input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        ></Input>
        <Button type="submit">Register</Button>
        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/dashboard"
            className="text-blue-500 cursor-pointer hover:text-blue-600"
            onClick={onSwitch}
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
