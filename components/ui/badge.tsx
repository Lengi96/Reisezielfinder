import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", {
  variants: {
    variant: {
      solid: "bg-[color:var(--surface-strong)] text-[color:var(--foreground)]",
      outline: "border border-[color:var(--border)] text-[color:var(--muted-foreground)]",
      accent: "bg-[color:var(--accent-soft)] text-[color:var(--accent-strong)]",
    },
  },
  defaultVariants: {
    variant: "solid",
  },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant, className }))} {...props} />;
}
