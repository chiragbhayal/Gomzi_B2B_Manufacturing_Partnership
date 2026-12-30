export default function Picture({
  name,
  alt,
  className,
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
}) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={`/images/${name}.avif?v=3`} />
      <img
        src={`/images/${name}.webp?v=3`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
      />
    </picture>
  );
}
