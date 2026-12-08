import { footerColumns } from '../data/app'

export default function Footer({ liveName }) {
  return (
    <footer className="mt-14 grid gap-6 border-t border-line pt-8 text-sm text-muted sm:grid-cols-4">
      <div>
        <b className="block text-lg text-fg">SCROBBL.</b>
        © 2026 Scrobbl Analytics
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-xs">
          <i className={`h-1.5 w-1.5 rounded-full ${liveName ? 'bg-green' : 'bg-muted'}`} />
          {liveName ? `Streaming from ${liveName}` : 'No platform connected'}
        </p>
      </div>
      {footerColumns.map(([title, ...links]) => (
        <div key={title} className="space-y-2">
          <b className="block text-xs text-fg">{title}</b>
          {links.map((link) => (
            <p key={link}>
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                className="rounded-sm transition-colors hover:text-fg hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                {link}
              </a>
            </p>
          ))}
        </div>
      ))}
    </footer>
  )
}
