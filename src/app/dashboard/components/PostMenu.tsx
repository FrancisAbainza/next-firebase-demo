'use client';

import { Post } from "@/schemas/PostSchema";
import { PostFormData } from "@/schemas/PostSchema";
import { MoreVertical } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteImagesByPath, uploadMultiplePostImages } from "@/services/StorageService";
import { deletePost, updatePost } from "@/services/PostsService";
import { useRouter } from "next/navigation";
import DeleteMenuItem from "./DeleteMenuItem";
import EditPostMenuItem from "./EditPostMenuItem";
import { toast } from "sonner";

interface PostMenuProps {
  post: Post;
}

export default function PostMenu({ post }: PostMenuProps) {
  const router = useRouter();
  const { user } = useAuth();
  const isOwner = user?.uid === post.authorId;

  if (!isOwner) return null;

  const handleEdit = async (data: PostFormData) => {
    const { images, ...restData } = data;

    // Upload images to Firebase Storage
    const uploadedImages = await uploadMultiplePostImages(images, 'posts', post.id);

    // Update post data in Firestore
    const updatedData = {
      ...restData,
      images: uploadedImages,
    }
    await updatePost(post.id, updatedData);

    // Delete removed images from Firebase Storage
    const imagesToDelete = post.images.filter(
      (existingImage) => !uploadedImages.some((uploadedImg) => uploadedImg.path === existingImage.path)
    );
    await deleteImagesByPath(imagesToDelete);

    // Refresh the page to reflect changes
    router.refresh();
    toast.success("Post updated successfully!");
  };

  const handleDelete = async () => {
    await deleteImagesByPath(post.images);
    await deletePost(post.id);

    // Refresh the page to reflect changes
    router.refresh();
    toast.success("Post deleted successfully!");
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <MoreVertical className="h-5 w-5 text-zinc-500" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <EditPostMenuItem post={post} onSubmit={handleEdit} />
          <DeleteMenuItem 
            onDelete={handleDelete}
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete your post."
          />
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
