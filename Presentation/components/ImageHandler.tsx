"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactEventHandler,
} from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { GetImageFromNextService } from "@/Application/IO/Services/GetImageFromNextService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type ImageHandlerProps = {
  fileId: number;
  alt: string;
  width?: number | `${number}`;
  height?: number | `${number}`;
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  quality?: number | `${number}`;
  preload?: boolean;
  priority?: boolean;
  loading?: "lazy" | "eager";
  placeholder?: "blur" | "empty" | `data:image/${string}`;
  blurDataURL?: string;
  unoptimized?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "auto" | "sync";
  id?: string;
  title?: string;
  draggable?: boolean | "true" | "false";
  onLoad?: ReactEventHandler<HTMLImageElement>;
  onError?: ReactEventHandler<HTMLImageElement>;
  onLoadingComplete?: (img: HTMLImageElement) => void;
};

const ImageHandler = ({
  fileId,
  alt,
  className,
  style,
  width,
  height,
  fill,
  sizes,
  quality,
  preload,
  priority,
  loading,
  placeholder,
  blurDataURL,
  unoptimized,
  fetchPriority,
  decoding,
  id,
  title,
  draggable,
  onLoad,
  onError,
  onLoadingComplete,
}: ImageHandlerProps) => {
  const [src, setSrc] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    const loadImage = async () => {
      setIsLoading(true);
      setHasError(false);
      setSrc(null);

      if (!Number.isFinite(fileId) || fileId <= 0) {
        if (!cancelled) {
          setHasError(true);
          setIsLoading(false);
        }
        return;
      }

      const result = await new GetImageFromNextService(new HttpClient()).Get({
        FileId: fileId,
      });

      if (cancelled) {
        if (result.data?.Url) {
          URL.revokeObjectURL(result.data.Url);
        }
        return;
      }

      if (!result.Success || !result.data?.Url) {
        setHasError(true);
        setIsLoading(false);
        return;
      }

      objectUrl = result.data.Url;
      setSrc(objectUrl);
      setIsLoading(false);
    };

    void loadImage();

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [fileId]);

  const fallbackStyle = {
    ...style,
    ...(!fill && width != null && height != null
      ? {
          width: typeof width === "number" ? width : undefined,
          height: typeof height === "number" ? height : undefined,
        }
      : undefined),
  };

  if (hasError || (!isLoading && !src)) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-surface text-muted ${
          fill ? "absolute inset-0 h-full w-full" : ""
        } ${className ?? ""}`}
        style={fallbackStyle}
        role="img"
        aria-label={alt}
        id={id}
        title={title}
      >
        <ImageOff className="size-8 shrink-0" aria-hidden strokeWidth={1.6} />
        <span className="px-2 text-center text-xs leading-5">{alt}</span>
      </div>
    );
  }

  if (!src) {
    return (
      <div
        className={`animate-pulse bg-surface ${
          fill ? "absolute inset-0 h-full w-full" : ""
        } ${className ?? ""}`}
        style={fallbackStyle}
        aria-hidden
        id={id}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      fill={fill}
      sizes={sizes}
      quality={quality}
      preload={preload}
      priority={priority}
      loading={loading}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      unoptimized={unoptimized ?? true}
      fetchPriority={fetchPriority}
      decoding={decoding}
      id={id}
      title={title}
      draggable={draggable}
      onLoad={onLoad}
      onLoadingComplete={onLoadingComplete}
      onError={(event) => {
        setHasError(true);
        onError?.(event);
      }}
    />
  );
};

export default ImageHandler;
