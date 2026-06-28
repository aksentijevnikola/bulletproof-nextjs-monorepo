import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card";

export const metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-semibold text-3xl">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Keep application preferences and account configuration in focused feature modules.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application defaults</CardTitle>
          <CardDescription>Use this area for product-specific settings later.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium">Package manager</dt>
              <dd className="text-muted-foreground">Bun</dd>
            </div>
            <div>
              <dt className="font-medium">State model</dt>
              <dd className="text-muted-foreground">React Query plus Context API</dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
