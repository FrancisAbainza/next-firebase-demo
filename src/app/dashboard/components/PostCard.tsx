import { Post } from "@/schemas/PostSchema";
import { Calendar, User } from "lucide-react";
import Image from "next/image";
import PostMenu from "./PostMenu";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <article className="group rounded-xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {/* Images */}
      {post.images && post.images.length > 0 && (
        <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-zinc-100 dark:bg-zinc-800">
          {typeof post.images[0].uri === "string" ? (
            <Image
              src={post.images[0].uri}
              alt={post.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-400">
              No image available
            </div>
          )}
          {post.images.length > 1 && (
            <div className="absolute bottom-2 right-2 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              +{post.images.length - 1} more
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            {post.title}
          </h3>
          <PostMenu post={post} />
        </div>
        <p className="mt-2 line-clamp-3 text-zinc-600 dark:text-zinc-400">
          {post.description}
        </p>

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-500 dark:text-zinc-500">
          <div className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            <span>{post.authorName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
