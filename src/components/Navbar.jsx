import SearchBar from './SearchBar'
import { navTabs } from '../data/app'

export default function Navbar({ page, go }) {
  // Album pages belong to the profile section; track pages are their own detail view.
  const active = page === 'album' ? 'profile' : page

  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center gap-4 px-5 pt-6 md:gap-8 md:px-8">
        <button onClick={() => go('dash')} className="text-xl font-extrabold">SCROBBL.</button>
        <SearchBar go={go} />
        <nav className="ml-auto hidden gap-6 text-sm font-bold md:flex">
          {navTabs.map(([key, name]) => (
            <button
              key={key}
              onClick={() => go(key)}
              aria-current={active === key ? 'page' : undefined}
              className={`border-b-2 pb-1 ${active === key ? 'border-accent' : 'border-transparent text-muted hover:text-fg'}`}
            >
              {name}
            </button>
          ))}
        </nav>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-line bg-bg text-sm font-bold md:hidden">
        {navTabs.map(([key, name]) => (
          <button key={key} onClick={() => go(key)} aria-current={active === key ? 'page' : undefined} className={`py-4 ${active === key ? '' : 'text-muted'}`}>
            <span className={`border-b-2 pb-1 ${active === key ? 'border-accent' : 'border-transparent'}`}>{name}</span>
          </button>
        ))}
      </nav>
    </>
  )
}
