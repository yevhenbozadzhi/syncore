import { Button } from "./Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
  children?: React.ReactNode;
};

export default function Pagination({
  page,
  totalPages,
  onChange,
  className,
  children,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-row items-center justify-center gap-3 sm:gap-5",
        className,
      )}
    >
      <Button
        type="button"
        disabled={page <= 1 || totalPages <= 1}
        onClick={() => page > 1 && onChange(page - 1)}
        className="h-11 w-11 shrink-0 rounded-xl border border-line bg-white/80 p-0 text-ink shadow-none hover:bg-white"
        aria-label="Previous card"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      {children}

      <Button
        type="button"
        disabled={page >= totalPages || totalPages <= 1}
        onClick={() => page < totalPages && onChange(page + 1)}
        className="h-11 w-11 shrink-0 rounded-xl border border-line bg-white/80 p-0 text-ink shadow-none hover:bg-white"
        aria-label="Next card"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
