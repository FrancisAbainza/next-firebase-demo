import { Map } from "lucide-react";
import CreateButton from "./components/CreateButton";
import { Button } from "@/components/ui/button";
import LogoutButton from "./components/LogoutButton";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-black dark:to-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/dashboard">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              Dashboard
            </h1>
          </Link>
          <div className="flex items-center gap-3">
            <CreateButton />
            <Link href="/dashboard/map">
              <Button variant="outline">
                <Map className="h-4 w-4" />
                View Map
              </Button>
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 space-y-8">
        {children}
      </main>
    </div>
  );
}