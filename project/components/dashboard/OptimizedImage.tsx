"use client";

import React, { useState } from "react";
import Image from "next/image";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallback?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width = 400,
  height = 300,
  className = "",
  fallback = "/placeholder-image.jpg",
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);

  // If it's a Cloudinary URL, optimize it
  const getOptimizedUrl = (url: string) => {
    if (url.includes("cloudinary.com")) {
      // Extract public_id and add transformations
      const parts = url.split("/");
      const uploadIndex = parts.findIndex((p) => p === "upload");
      if (uploadIndex !== -1) {
        // Insert optimization parameters
        const optimizedParts = [...parts];
        optimizedParts.splice(
          uploadIndex + 1,
          0,
          "w_800,h_600,c_limit,q_auto,f_auto"
        );
        return optimizedParts.join("/");
      }
    }
    return url;
  };

  const optimizedSrc = getOptimizedUrl(imgSrc);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="text-gray-400 text-sm">Loading...</div>
        </div>
      )}
      <Image
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        className={`object-cover transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImgSrc(fallback);
          setIsLoading(false);
        }}
        loading="lazy"
        unoptimized={
          optimizedSrc.includes("cloudinary.com") ||
          optimizedSrc.startsWith("http")
        }
      />
    </div>
  );
};

export default OptimizedImage;
