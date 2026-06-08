// @ts-expect-error  MC8yOmFIVnBZMlhsa0pIbm80bzZZa1JtZWc9PTo3OWQwOTdjOA==

import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}

export { Skeleton };
// eslint-disable  MS8yOmFIVnBZMlhsa0pIbm80bzZZa1JtZWc9PTo3OWQwOTdjOA==
