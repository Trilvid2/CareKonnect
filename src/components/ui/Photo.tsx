type Props = { src?: string; alt?: string; label: string; size: string; ratio: string; className?: string };

/**
 * Shows the photo when there is one. Until licensed photos arrive it shows a neutral block
 * (and, in development, a label saying what image belongs here and at what size).
 */
export function Photo({ src, alt = '', label, size, ratio, className = '' }: Props) {
  if (src) {
    return <img className={`photo ${className}`} src={src} alt={alt} loading="lazy" decoding="async" style={{ aspectRatio: ratio }} />;
  }
  return (
    <div className={`photo photo--empty ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={`Image placeholder: ${label}`}>
      {import.meta.env.DEV ? <span><strong>{label}</strong><br />{size}</span> : null}
    </div>
  );
}