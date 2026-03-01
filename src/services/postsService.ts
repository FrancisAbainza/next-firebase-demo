"use server";

import { adminDb } from "@/lib/firebase/server";
import { PostImages, Post, PostFormDataWithoutImages, PostFormData } from "@/schemas/PostSchema";
import { FieldValue, Query } from "firebase-admin/firestore";

const POSTS_COLLECTION = 'posts';

export async function createPost(
  postDataWithoutImages: PostFormDataWithoutImages,
  authorId: string,
  authorName: string
) {
  // Add post data to Firestore
  const data = {
    ...postDataWithoutImages,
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

export async function getPosts(
  page: number = 1,
  limit: number = 10,
  title?: string
) {
  const offset = (page - 1) * limit;

  let query: Query = adminDb.collection(POSTS_COLLECTION);

  if (title) {
    query = query
      .where('title', '>=', title)
      .where('title', '<=', title + '\uf8ff');
  }

  const snapshot = await query
    .orderBy('createdAt', 'desc')
    .offset(offset)
    .limit(limit)
    .get();

  const posts: Post[] = snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title,
      description: data.description,
      images: data.images,
      location: data.location,
      authorId: data.authorId,
      authorName: data.authorName,
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
      updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : new Date(),
    } as Post;
  });

  return posts;
}

export async function updatePost(
  postId: string,
  postData: PostFormData,
) {
  const docRef = adminDb.collection(POSTS_COLLECTION).doc(postId);

  await docRef.update({
    ...postData,
  });
}

export async function deletePost(postId: string) {
  const docRef = adminDb.collection(POSTS_COLLECTION).doc(postId);
  await docRef.delete();
}