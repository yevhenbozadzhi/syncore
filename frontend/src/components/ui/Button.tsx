import { cn } from "@/lib/cn";

export interface ButtonProps {
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({
  type = "button",
  children,
  className,
  onClick,
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-ink/10 bg-ink px-4 py-2.5 text-sm font-medium text-paper transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-45",
        className,
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
