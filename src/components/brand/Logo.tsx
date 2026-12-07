import Image from "next/image";
import logo from "../../../public/brand/100-logo.png";
import { cn } from "@/lib/cn";

/**
 * The original 100studios mark (white "100" + chrome dot), unmodified.
 * Size is controlled by height only so proportions are always preserved.
 */
export function Logo({
  className,
  priority = false,
  sizes = "160px",
  eager = false,
}: {
  className?: string;
  /** High fetch priority (use for the above-the-fold header logo). */
  priority?: boolean;
  /** Load eagerly (other above-the-fold instances). */
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={logo}
      alt="100studios"
      loading={priority || eager ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      sizes={sizes}
      className={cn("h-6 w-auto select-none", className)}
      draggable={false}
    />
  );
}
