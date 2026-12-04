import { useState, type ImgHTMLAttributes } from "react";
import fallbackHospitalImg from "../../assets/hh-hospital-image.png";

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  fallbackSrc = fallbackHospitalImg,
  priority = false,
  alt,
  className = "",
  ...rest
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={className}
      {...rest}
    />
  );
}
