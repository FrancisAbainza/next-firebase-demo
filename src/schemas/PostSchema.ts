import { z } from "zod";

export const postSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(500, 'Description must be less than 500 characters'),
  images: z.array(
    z.object({
      uri: z.union([z.instanceof(File), z.string()]),
      path: z.string().optional(),
    }),
  ).min(1, 'At least one image is required').max(5, 'You can only upload up to 5 images'),
  location: z.object({
    coordinates: z.object({
      latitude: z.number(),
      longitude: z.number(),
    }),
    address: z.string(),
  }),
});

export type PostFormData = z.infer<typeof postSchema>;
export type PostFormDataWithoutImages = Omit<PostFormData, 'images'>;
export type PostImages = PostFormData['images'];
export type PostLocation = PostFormData['location'];

export interface Post extends PostFormData {
  id: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
  updatedAt: Date;
}