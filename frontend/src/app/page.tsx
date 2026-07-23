"use client";

import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-10">
      <h1>Syncore Bank</h1>
      <Link href="/auth" className="w-fit ">
        <Button className="w-fit px-10 py-5 cursor-pointer">
          Start your journey
        </Button>
      </Link>
    </div>
  );
}
