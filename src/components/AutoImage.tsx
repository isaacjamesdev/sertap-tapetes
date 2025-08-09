"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface AutoImageProps {
  baseName: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  quality?: number;
  onClick?: (e: React.MouseEvent) => void;
}

export default function AutoImage({
  baseName,
  alt,
  fill = false,
  width,
  height,
  className,
  sizes,
  priority = false,
  loading = "lazy",
  quality = 85,
  onClick,
}: AutoImageProps) {
  // Decide initial extension by number
  const getInitialSrc = (name: string) => {
    const num = parseInt(name);
    if (!Number.isNaN(num) && num >= 1 && num <= 10) {
      return `/assets/jobs/${name}.JPG`;
    } else {
      return `/assets/jobs/${name}.jpeg`;
    }
  };

  const [currentSrc, setCurrentSrc] = useState<string>(getInitialSrc(baseName));
  const [triedJPEG, setTriedJPEG] = useState(false);
  const [imageError, setImageError] = useState(false);

  // 🔧 Reset when the `baseName` changes (next/prev)
  useEffect(() => {
    setCurrentSrc(getInitialSrc(baseName));
    setTriedJPEG(false);
    setImageError(false);
  }, [baseName]);

  const handleError = () => {
    if (!triedJPEG) {
      const num = parseInt(baseName);
      if (!Number.isNaN(num) && num >= 1 && num <= 10) {
        setCurrentSrc(`/assets/jobs/${baseName}.jpeg`);
      } else {
        setCurrentSrc(`/assets/jobs/${baseName}.JPG`);
      }
      setTriedJPEG(true);
    } else {
      setImageError(true);
    }
  };

  if (imageError) {
    return (
      <div
        className={`flex items-center justify-center bg-brand-gray ${
          className || ""
        }`}
      >
        <div className="text-brand-darkGray/60 text-sm">
          Imagem não encontrada
        </div>
      </div>
    );
  }

  // Do not pass `loading` when priority=true
  const imageProps: Omit<React.ComponentProps<typeof Image>, "src" | "alt"> & {
    src: string;
    alt: string;
  } = {
    src: currentSrc,
    alt: alt || `Image ${baseName}`,
    className,
    sizes,
    quality,
    onClick,
    onError: handleError,
  };

  if (priority) {
    imageProps.priority = true;
    imageProps.fetchPriority = "high";
    imageProps.decoding = "async";
  } else {
    imageProps.loading = loading;
    imageProps.decoding = "async";
  }

  if (fill) return <Image {...imageProps} fill />;
  return <Image {...imageProps} width={width} height={height} />;
}
