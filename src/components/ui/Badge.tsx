import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "green" | "yellow" | "red" | "blue" | "purple";
}

export default function Badge({
  children,
  className,
  variant = "default",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        variant === "default" && "bg-gray-100 text-gray-700",
        variant === "green" && "bg-green-100 text-green-700",
        variant === "yellow" && "bg-yellow-100 text-yellow-700",
        variant === "red" && "bg-red-100 text-red-600",
        variant === "blue" && "bg-blue-100 text-blue-700",
        variant === "purple" && "bg-purple-100 text-purple-700",
        className
      )}
    >
      {children}
    </span>
  );
}
