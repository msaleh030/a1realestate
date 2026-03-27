import { cn } from "@/lib/utils";

interface BadgeProps {
  label: string;
  variant?: "rent" | "sale" | "featured" | "available" | "default";
  className?: string;
}

export default function Badge({
  label,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    rent: "bg-blue-100 text-blue-800",
    sale: "bg-emerald-100 text-emerald-800",
    featured: "bg-gold-100 text-amber-800",
    available: "bg-orange-100 text-orange-700",
    default: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide",
        variants[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
