"use client";

import { useState } from "react";
import ImageHandler from "@/Presentation/components/ImageHandler";

export type ProductImageItem = {
  id: number;
  FileId: number;
  isMain: boolean;
};

type ImageContainerProps = {
  images: ProductImageItem[];
  alt?: string;
  className?: string;
};

const THUMB_SLOTS = 3;

const ImageContainer = ({
  images,
  alt = "تصویر کالا",
  className = "",
}: ImageContainerProps) => {
  const sorted = [...images].sort((a, b) => Number(b.isMain) - Number(a.isMain));
  const [activeId, setActiveId] = useState(
    sorted.find((item) => item.isMain)?.id ?? sorted[0]?.id ?? null,
  );

  const activeImage =
    sorted.find((item) => item.id === activeId) ?? sorted[0] ?? null;
  const thumbs = sorted.slice(0, THUMB_SLOTS);

  return (
    <div className={`flex h-full w-full flex-col gap-3 ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-soft/70 sm:aspect-square">
        {activeImage ? (
          <ImageHandler
            fileId={activeImage.FileId}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-contain p-6"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            بدون تصویر
          </div>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {Array.from({ length: THUMB_SLOTS }).map((_, index) => {
          const image = thumbs[index];

          if (!image) {
            return (
              <div
                key={`empty-${index}`}
                className="aspect-[3/4] rounded-2xl border border-dashed border-border bg-surface"
              />
            );
          }

          const isActive = activeImage?.id === image.id;

          return (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveId(image.id)}
              className={`relative aspect-[3/4] overflow-hidden rounded-2xl border border-dashed bg-surface transition-colors ${
                isActive
                  ? "border-brand bg-brand-soft/40"
                  : "border-border hover:border-brand/40"
              }`}
            >
              <ImageHandler
                fileId={image.FileId}
                alt={`${alt} ${index + 1}`}
                fill
                sizes="96px"
                className="object-contain p-2"
              />
            </button>
          );
        })}

        <div className="flex aspect-[3/4] items-center justify-center rounded-2xl border border-dashed border-border bg-surface text-brand">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6"
            aria-hidden
          >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <path d="M3.3 7 12 12l8.7-5" />
            <path d="M12 22V12" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ImageContainer;
