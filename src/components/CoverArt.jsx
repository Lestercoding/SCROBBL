// The one place album covers, artist photos and logos are rendered.
// Without a `src` it shows initials instead of a broken image. Passing
// `onClick` turns the cover itself into a button for standalone thumbnails.
export default function CoverArt({
  src,
  name = '',
  size,
  round = false,
  radius = 'rounded-md',
  className = '',
  onClick,
  loading = 'lazy',
}) {
  const style = size ? { width: size, height: size } : undefined
  const shape = round ? 'rounded-full' : radius

  if (!onClick) {
    if (!src) {
      return (
        <span style={style} aria-label={name} className={`grid shrink-0 place-items-center bg-line text-xs font-bold text-muted ${shape} ${className}`}>
          {name.slice(0, 2).toUpperCase()}
        </span>
      )
    }
    return <img src={src} alt={name} style={style} loading={loading} className={`shrink-0 object-cover ${shape} ${className}`} />
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={name || undefined}
      aria-label={name ? `Open ${name}` : 'Open cover'}
      style={style}
      className={`shrink-0 overflow-hidden bg-line ${shape} ${className}`}
    >
      {src ? (
        <img src={src} alt={name} loading={loading} className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true" className="grid h-full w-full place-items-center text-xs font-bold text-muted">
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </button>
  )
}
