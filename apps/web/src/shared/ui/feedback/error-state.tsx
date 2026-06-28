import { Alert, AlertDescription, AlertTitle } from "@repo/ui/components/alert";

type ErrorStateProps = {
  title?: string;
  description: string;
};

export function ErrorState({ title = "Something went wrong", description }: ErrorStateProps) {
  return (
    <Alert variant="destructive">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  );
}
