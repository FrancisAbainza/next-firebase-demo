import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { postSchema, PostFormData } from '../schemas/posts';
import { Button, ImagePickerComponent } from './ui';
import { colors } from '../constants/colors';

interface PostFormProps {
  onSubmit: (data: PostFormData) => Promise<void>;
  initialData?: Partial<PostFormData>;
  mode?: 'create' | 'edit';
}

export function PostForm({
  onSubmit,
  initialData,
  mode = 'create',
}: PostFormProps) {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      description: '',
      images: [],
      ...initialData,
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: '',
        description: '',
        images: [],
        ...initialData,
      });
    }
  }, [initialData, reset]);

  const handleFormSubmit = async (data: PostFormData) => {
    setLoading(true);
    try {
      await onSubmit(data);

      if (mode === 'create') {
        reset({
          title: '',
          description: '',
          images: [],
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to submit post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-white pb-4"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View className="gap-4 p-4">
        <View className="gap-1">
          <Text>Title</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                className="border rounded-lg p-3 text-base"
                style={{
                  borderColor: errors.title ? colors.error : colors.border,
                  color: colors.textPrimary,
                }}
                placeholderTextColor={colors.textTertiary}
                placeholder="Title of the post"
                onChangeText={onChange}
                value={value}
                onBlur={onBlur}
                editable={!loading}
              />
            )}
          />
          {errors.title && (
            <Text className="text-sm" style={{ color: colors.error }}>
              {errors.title.message}
            </Text>
          )}
        </View>

        <View className="gap-1">
          <Text>Description</Text>
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                className="border rounded-lg p-3 text-base min-h-[120px] align-top"
                style={{
                  borderColor: errors.description ? colors.error : colors.border,
                  color: colors.textPrimary,
                }}
                placeholderTextColor={colors.textTertiary}
                placeholder="Provide detailed information about the post"
                multiline
                numberOfLines={6}
                maxLength={500}
                onChangeText={onChange}
                value={value}
                onBlur={onBlur}
                editable={!loading}
              />
            )}
          />
          {errors.description && (
            <Text className="text-sm" style={{ color: colors.error }}>
              {errors.description.message}
            </Text>
          )}
        </View>

        <View className="gap-1">
          <Text>Images</Text>
          <Controller
            control={control}
            name="images"
            render={({ field: { onChange, value } }) => (
              <ImagePickerComponent
                images={value || []}
                onImagesChange={onChange}
                error={errors.images?.message}
                loading={loading}
              />
            )}
          />
          {errors.images && (
            <Text className="text-sm" style={{ color: colors.error }}>
              {errors.images.message}
            </Text>
          )}
        </View>


        {/* Submit Button */}
        <Button
          title={mode === 'edit' ? 'Update Post' : 'Create Post'}
          onPress={handleSubmit(handleFormSubmit)}
          loading={loading}
          disabled={loading}
        />
      </View>
    </ScrollView>
  );
}
