import type { PhotoMeta } from '../types/site';

export function ResponsivePhoto({
  photo,
  alt,
  sizes,
  className,
  priority = false,
}: {
  photo: PhotoMeta;
  alt: string;
  sizes: string;
  className: string;
  priority?: boolean;
}) {
  const webpSrcSet = photo.widths.map((w) => `${photo.base}-${w}w.webp ${w}w`).join(', ');
  return (
    <picture className="block h-full w-full">
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={photo.fallback}
        alt={alt}
        width={photo.width}
        height={photo.height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  );
}
