// Fixed aspect-ratio image box: shows a placeholder until a real photo (src) is given,
// so swapping in photos later causes no layout shift.
// Pass `priority` for an image that is visible on first paint (loads eagerly, high priority).
export default function ImageSlot({ src, alt = '', label = 'תמונה', className = '', priority = false, children }) {
  return (
    <div className={`image-slot ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
        />
      ) : (
        <span className="image-slot__label">{label}</span>
      )}
      {children}
    </div>
  )
}
