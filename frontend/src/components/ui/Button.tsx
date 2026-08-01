import { cn } from "@/lib/cn";

export interface ButtonProps {
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Button({
  type = "button",
  children,
  className,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "w-full  cursor-pointer rounded-md border border-gray-300 px-3 py-2 text-sm bg-blue-500 text-white hover:bg-blue-600",
        className,
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
