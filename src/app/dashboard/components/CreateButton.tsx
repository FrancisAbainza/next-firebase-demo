'use client';

import PostForm from "@/components/PostForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { PostFormData } from "@/schemas/PostSchema";
import { createPost, updatePostImages } from "@/services/PostsService";
import { uploadMultiplePostImages } from "@/services/StorageService";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { toast } from "sonner";

export default function CreateButton() {
  const closeRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const { user } = useAuth();

  const handlePostSubmit = async (data: PostFormData) => {
    if (!user) {
      toast.error('You must be logged in to create a post.');
      return;
    }

    try {
      const authorName = user.email?.split('@')[0] || 'Anonymous';
      const {images, ...restData} = data;

      // Add post data to Firestore
      const postId = await createPost(restData, user.uid, authorName);

      // Upload images to Firebase Storage
      const uploadedImages = await uploadMultiplePostImages(images, 'posts', postId);

      // Update post images metadata in Firestore
      await updatePostImages(postId, uploadedImages);

      toast.success('Post created successfully!');
    } catch (error) {
      toast.error('Failed to create post. Please try again.');
    }

    router.refresh();
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Post</DialogTitle>
          <DialogDescription>
            Fill in the details below to create a new post.
          </DialogDescription>
        </DialogHeader>
        <PostForm onSubmit={handlePostSubmit} mode="create" />
      </DialogContent>
      <DialogClose ref={closeRef} className="hidden" />
    </Dialog>
  );
}