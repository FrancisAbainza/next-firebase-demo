import { User } from "lucide-react";
import CreateButton from "./components/CreateButton";
import LogoutButton from "./components/LogoutButton";
import PostCard from "./components/PostCard";
import { getPosts } from "@/services/postsService";
import { Post } from "@/schemas/PostSchema";

export default async function DashboardPage() {
  const posts = await getPosts();
  return (
    <div className="min-h-screen bg-linear-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-black dark:to-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <CreateButton />
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-12 space-y-8">
        {/* Welcome Card */}
        <div className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
              <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                Welcome back!
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                You're successfully logged in to your dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Posts Section */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Recent Posts
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </p>
          </div>

          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post: Post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-12 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
              <p className="text-zinc-500 dark:text-zinc-400">
                No posts yet. Click "Create Post" to get started!
              </p>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}