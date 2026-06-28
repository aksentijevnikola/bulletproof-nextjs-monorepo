import { Skeleton } from "@repo/ui/components/skeleton";

type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Loading" }: LoadingStateProps) {
  return (
    <div aria-live="polite" className="flex flex-col gap-3 rounded-lg border border-border p-6">
      <span className="text-muted-foreground text-sm">{label}</span>
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
