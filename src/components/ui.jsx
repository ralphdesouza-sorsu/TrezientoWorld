import { Facebook, Instagram, Music2, Github, Linkedin } from 'lucide-react'
import { socials } from '../data'
const icons = { Facebook, Instagram, TikTok: Music2, GitHub: Github, LinkedIn: Linkedin }

export const Socials = () => (
  <ul className="flex gap-4">
    {Object.entries(socials).map(([name, url]) => {
      const Icon = icons[name]
      return <li key={name}>{url
        ? <a href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={20} /></a>
        : <span title={`${name} link not added yet`} className="opacity-35"><Icon size={20} aria-hidden /></span>}</li>
    })}
  </ul>
)
export const Section = ({ id, title, children }) => (
  <section id={id} className="border-t border-line py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-5">
      <h2 className="mb-10 text-3xl md:text-5xl">{title}</h2>{children}
    </div>
  </section>
)
export const Empty = ({ label }) => <div className="grid h-full w-full place-items-center bg-line/60 p-4 text-center text-mute">{label}</div>
