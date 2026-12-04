import { useState, type ImgHTMLAttributes } from "react";
import {
  OPTIMIZED_FALLBACK,
  OPTIMIZED_IMAGE_METADATA,
} from "../../config/optimizedImages";

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  fallbackSrc = OPTIMIZED_FALLBACK,
  priority = false,
  alt,
  className = "",
  ...rest
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const metadata = OPTIMIZED_IMAGE_METADATA[src];
  const isPrimarySource = imgSrc === src;

  return (
    <img
      {...rest}
      src={imgSrc}
      srcSet={isPrimarySource ? metadata?.srcSet : undefined}
      sizes={isPrimarySource ? metadata?.sizes : undefined}
      width={rest.width ?? metadata?.width}
      height={rest.height ?? metadata?.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={className}
    />
  );
}
