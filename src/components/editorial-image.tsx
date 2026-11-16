export function EditorialImage({
  name,
  alt,
  width = 800,
  height = 800,
  sizes = "(max-width: 767px) 44vw, 320px",
  className = "",
  onLoad,
}: {
  name: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  onLoad?: () => void;
}) {
  return (
    <picture className={className}>
      <source
        type="image/avif"
        srcSet={`/images/${name}-400.avif 400w, /images/${name}-800.avif 800w`}
        sizes={sizes}
      />
      <img
        src={`/images/${name}-800.webp`}
        srcSet={`/images/${name}-400.webp 400w, /images/${name}-800.webp 800w`}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={onLoad}
      />
    </picture>
  );
}
