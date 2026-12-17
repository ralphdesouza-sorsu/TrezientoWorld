import { useState } from 'react'
import { Menu, X } from 'lucide-react'
export const links = ['Home', 'About', 'Works', 'Projects', 'Education', 'Contact']
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-lg font-bold">Ralph M. Desouza</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-mute hover:text-ink">{l}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}
