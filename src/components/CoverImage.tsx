type CoverImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function CoverImage({
  src,
  alt,
  className = "object-cover",
  priority = false,
}: CoverImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
}
