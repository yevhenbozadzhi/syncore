import { cn } from "@/lib/cn";

export interface InputProps {
  type?:
    | "text"
    | "password"
    | "email"
    | "number"
    | "tel"
    | "url"
    | "search"
    | "date"
    | "time"
    | "datetime-local"
    | "month"
    | "week"
    | "file";
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  name?: string;
}

export function Input({
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  className,
}: InputProps) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={cn(
        "w-full rounded-xl border border-line bg-white/85 px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-sea/45 focus:ring-2 focus:ring-sea/15",
        className,
      )}
    />
  );
}
