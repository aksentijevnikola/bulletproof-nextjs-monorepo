import * as LabelPrimitive from "@radix-ui/react-label";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "../lib/utils";

type LabelProps = ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & {
  htmlFor?: string;
};

export function Label({ className, htmlFor, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      className={cn("font-medium text-sm", className)}
      htmlFor={htmlFor}
      {...props}
    />
  );
}
