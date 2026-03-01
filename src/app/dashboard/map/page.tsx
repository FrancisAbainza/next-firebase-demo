import PostsMap from "@/components/PostsMap";
import { getPosts } from "@/services/PostsService";

export default async function MapPage() {
  const posts = await getPosts();

  return (
    <div>
      <PostsMap posts={posts} />
    </div>
  )
}