import { Map, MapPinned, Menu, MessageSquare } from "lucide-react";
import CreateButton from "./components/CreateButton";
import LocationPublisher from "./components/LocationPublisher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader className="mb-6">
                  <SheetTitle className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    Navigation
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2">
                  <Link href="/dashboard/map">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                    >
                      <Map className="h-5 w-5 shrink-0" />
                      <span>Posts Map</span>
                    </Button>
                  </Link>
                  <Link href="/dashboard/chat">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                    >
                      <MessageSquare className="h-5 w-5 shrink-0" />
                      <span>Global Chat</span>
                    </Button>
                  </Link>
                  <Link href="/dashboard/gps">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                    >
                      <MapPinned className="h-5 w-5 shrink-0" />
                      <span>Users GPS</span>
                    </Button>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
            <LogoutButton />
          </div>
        </div>
      </header>
      <LocationPublisher />
      <main className="mx-auto max-w-7xl px-6 py-12 space-y-8">
        {children}
      </main>
    </div>
  );
}