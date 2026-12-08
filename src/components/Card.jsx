// A card is a plain surface unless it is given an `onClick`, in which case it
// becomes a button so album/track cards are keyboard-accessible too.
export default function Card({ as, onClick, className = '', children, ...props }) {
  const Tag = as || (onClick ? 'button' : 'div')
  const interactive = !!onClick
  const interactiveClass = interactive ? 'block w-full text-left transition-colors hover:border-accent' : ''

  return (
    <Tag
      {...(Tag === 'button' ? { type: 'button' } : {})}
      onClick={onClick}
      className={`rounded-2xl border border-line bg-card ${interactiveClass} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
