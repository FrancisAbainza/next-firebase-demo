'use client';

import { useLayoutEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { postSchema, PostFormData } from '@/schemas/PostSchema';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import MultiImageUploader from './MultiImageUploader';
import LocationPicker from './LocationPicker';

interface PostFormProps {
  onSubmit: (data: PostFormData) => void | Promise<void>;
  initialData?: Partial<PostFormData>;
  mode?: 'create' | 'edit';
}

export default function PostForm({
  onSubmit,
  initialData,
  mode = 'create',
}: PostFormProps) {
  const form = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      description: '',
      images: [],
      location: { coordinates: { latitude: 14.306943, longitude: 121.047623 }, address: '824X+R4Q, Carmona, Cavite, Philippines' },
      ...initialData,
    },
  });

  const handleFormSubmit = async (data: PostFormData) => {
    await onSubmit(data);

    if (mode === 'create') {
      form.reset({
        title: '',
        description: '',
        images: [],
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)}>
        <fieldset disabled={form.formState.isSubmitting} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Title of the post"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <textarea
                    className="flex min-h-30 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Provide detailed information about the post"
                    maxLength={500}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="images"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Images</FormLabel>
                <FormControl>
                  <MultiImageUploader
                    images={field.value}
                    onImagesChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <LocationPicker
                    location={field.value}
                    onLocationChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
            {form.formState.isSubmitting ? 'Submitting...' : mode === 'edit' ? 'Update Post' : 'Create Post'}
          </Button>
        </fieldset>
      </form>
    </Form>
  );
}
