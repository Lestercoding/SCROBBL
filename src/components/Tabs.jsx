export default function Tabs({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          aria-pressed={option === value}
          className={`rounded-full border px-4 py-1.5 text-xs font-bold capitalize transition-colors ${
            option === value ? 'border-accent text-accent' : 'border-line text-muted hover:text-fg'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
