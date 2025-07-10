// components/SimpleGallery.tsx
import React, { useState } from "react";
import Image from "next/image";

interface SimpleGalleryProps {
  images: string[];
}

export default function SimpleGallery({ images }: SimpleGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="p-4">
      {/* Image Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {images.map((src, index) => (
          <Image
            key={index}
            src={src}
            alt={`Gallery ${index}`}
            className="w-full h-auto object-cover rounded-md cursor-pointer hover:scale-[1.02] transition duration-200"
            onClick={() => setSelectedImage(src)}
          />
        ))}
      </div>

      {/* Fullscreen Overlay */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <Image src={selectedImage} alt="Full" className="max-w-full max-h-full" />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-cyan-800 text-3xl"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
}
