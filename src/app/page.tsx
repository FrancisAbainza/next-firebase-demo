import { AuthModals } from "@/components/AuthModals";
import { Sparkles, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-black dark:to-zinc-900">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center justify-center gap-16 px-6 py-16 sm:px-12">
        {/* Hero Section */}
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            <Sparkles className="h-4 w-4" />
            Welcome to our platform
          </div>
          
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl md:text-7xl">
            Your journey starts here
          </h1>
          
          <p className="max-w-2xl text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            Experience seamless authentication with Firebase. Create an account or login to access your personalized dashboard.
          </p>

          {/* Auth Buttons */}
          <AuthModals />
        </div>

        {/* Features Section */}
        <div className="grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
              <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Secure Authentication
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Firebase-powered security ensures your data is protected with industry-standard encryption.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <div className="rounded-full bg-purple-100 p-3 dark:bg-purple-900/30">
              <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Lightning Fast
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Built with Next.js for optimal performance and instant page loads.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/30">
              <Sparkles className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Modern Design
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Beautiful UI components built with shadcn/ui and Tailwind CSS.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
