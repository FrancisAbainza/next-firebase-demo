"use client";

import { useRef } from "react";
import { Edit } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import PostForm from "@/components/PostForm";
import { Post } from "@/schemas/PostSchema";
import { PostFormData } from "@/schemas/PostSchema";

interface EditPostMenuItemProps {
  post: Post;
  onSubmit: (data: PostFormData) => Promise<void>;
}

export default function EditPostMenuItem({ post, onSubmit }: EditPostMenuItemProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  async function handleSubmit(data: PostFormData) {
    await onSubmit(data);
    closeRef.current?.click();
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </DropdownMenuItem>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Post</DialogTitle>
          <DialogDescription>
            Update your post information and images
          </DialogDescription>
        </DialogHeader>
        <PostForm
          mode="edit"
          initialData={{
            title: post.title,
            description: post.description,
            images: post.images,
            location: post.location,
          }}
          onSubmit={handleSubmit}
        />
        <DialogClose ref={closeRef} className="hidden" />
      </DialogContent>
    </Dialog>
  );
}
