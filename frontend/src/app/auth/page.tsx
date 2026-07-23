"use client";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { LoginForm } from "@/components/auth/LoginForm";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  return (
    <div className="flex items-center justify-center bg-bank-surface p-4 h-screen">
      <div className="grid h-full grid-cols-2 items-center ">
        <LoginForm onSwitch={() => setIsRegister(true)} />
        <RegisterForm onSwitch={() => setIsRegister(false)} />
      </div>
      <div
        className={`absolute top-0 left-0 z-10 flex h-full w-1/2 flex-col items-center justify-center bg-bank-navy text-white transition-transform duration-500 ease-in-out ${
          isRegister ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <h2 className="text-2xl font-bold text-center">
          {isRegister
            ? "Already have an account?"
            : "You can create an account here"}
        </h2>
        <Button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          className="text-white hover:text-blue-500 cursor-pointer"
        >
          {isRegister ? "Login" : "Register"}
        </Button>
      </div>
    </div>
  );
}
