import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { Badge } from "./ui/badge";
import { XIcon, Upload } from "lucide-react";
import { PostImages } from "@/schemas/PostSchema";


interface MultiImageUploaderProps {
  onImagesChange: (images: PostImages) => void;
  images: PostImages;
}

export default function MultiImageUploader({ onImagesChange, images }: MultiImageUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    let newImages: PostImages = [];
    acceptedFiles.forEach(file => {
      const newImage = {
        uri: file,
      }
      newImages.push(newImage);
    });
    
    onImagesChange([...images, ...newImages]);
  }, [images, onImagesChange]);

  const handleDelete = (deletedImageIndex: number) => {
    const updatedImages = images.filter((_, index) => index !== deletedImageIndex);
    onImagesChange(updatedImages);
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: true,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className="border-dashed border-2 p-6 text-center cursor-pointer rounded-lg hover:border-primary hover:bg-accent transition-all"
      >
        <input {...getInputProps()} />
        <Upload className="w-10 h-10 mx-auto mb-2 text-muted-foreground" />
        {isDragActive ? (
          <p>Drop the images here ...</p>
        ) : (
          <p>Drag & drop images here, or click to select</p>
        )}
      </div>

      <div>
        {images.map((image, index) => (
          <div key={index} className="flex items-center gap-3 border rounded-md shadow-xs overflow-hidden mt-3 pr-3">
            <div className="relative size-16">
              <Image
                src={image.uri instanceof File ? URL.createObjectURL(image.uri) : image.uri}
                alt="post image"
                fill
                sizes="100%"
                className="object-cover"
              />
            </div>
            <div className="flex-1 overflow-hidden py-3">
              <p className="break-all">Image {index + 1}</p>
              {index === 0 && (
                <Badge variant={"outline"}>Featured Image</Badge>
              )}
            </div>
            <button type="button" onClick={() => { handleDelete(index) }}>
              <XIcon className="text-destructive" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
