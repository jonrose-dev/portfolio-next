type ImageProps = {
  alt: string;
  src: string;
  height?: number;
  width?: number;
  className?: string;
  // Lazy by default; pass priority for images visible on first load
  priority?: boolean;
};

export const Image = ({ alt, src, className, height, width, priority = false }: ImageProps) => (
  <picture className={className}>
    <img
      src={src}
      alt={alt}
      height={height}
      width={width}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  </picture>
);
