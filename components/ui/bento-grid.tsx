import { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid auto-rows-[22rem] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface BentoGridItemProps {
  title?: string;
  description?: string;
  header?: ReactNode;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function BentoGridItem({
  title,
  description,
  header,
  icon,
  className,
  children,
}: BentoGridItemProps) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-xl border p-6 shadow-sm transition-all hover:shadow-md",
        className,
      )}
    >
      {header && (
        <div className="flex h-full min-h-0 w-full flex-1 overflow-hidden rounded-lg">
          {header}
        </div>
      )}
      <div className="transition duration-200 group-hover/bento:translate-x-0.5">
        {icon && (
          <div className="text-muted-foreground mb-2 flex items-center">
            {icon}
          </div>
        )}
        {title && (
          <div className="mb-2 mt-2 font-semibold leading-tight">{title}</div>
        )}
        {description && (
          <div className="text-muted-foreground text-sm font-normal">
            {description}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
