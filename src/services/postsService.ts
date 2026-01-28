"use server";

import { adminDb } from "@/lib/firebase/server";
import { PostFormData, PostImages } from "@/schemas/PostSchema";
import { FieldValue } from "firebase-admin/firestore";

const POSTS_COLLECTION = 'posts';

export async function createPost(
  postData: PostFormData,
  authorId: string,
  authorName: string
) {
  const { images, ...restData } = postData;

  // Add post data to Firestore
  const data = {
    ...restData,
    authorId,
    authorName,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  const createResponse = await adminDb.collection(POSTS_COLLECTION).add(data);

  return createResponse.id;
}

export async function updatePostImages(postId: string, images: PostImages) {
  const postRef = adminDb.collection(POSTS_COLLECTION).doc(postId);

  await postRef.update({
    images
  });
}