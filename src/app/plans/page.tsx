import Link from "next/link";

import { SuperAdminRoute } from "@/components/auth/super-admin-route";
import { PlansPage } from "@/components/plans/plans-page";

export const instant = false;

export default function Page() {
  return (
    <SuperAdminRoute>
      <div className="min-h-screen bg-muted/30">
        <header className="border-b bg-background">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
            <Link className="text-sm font-semibold hover:text-primary" href="/dashboard">
              Back to workspace
            </Link>
            <span className="text-sm text-muted-foreground">
              Workspace plan management
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
          <PlansPage />
        </main>
      </div>
    </SuperAdminRoute>
  );
}
