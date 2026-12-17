import { Film, Image, Code, Dumbbell, Download } from 'lucide-react'
import Nav, { links } from './components/Nav'
import Works from './components/Works'
import Backdrop from './components/Backdrop'
import Contact from './components/Contact'
import { Section, Socials, Empty } from './components/ui'
import { profile, projects, education, tools, skills } from './data'

const interests = [
  [Film, 'Video Editing', 'Creating engaging videos, cinematic edits, transitions, and visual effects.'],
  [Image, 'Photo Editing', 'Photo manipulation, retouching, compositing, and creative image editing.'],
  [Code, 'Coding', 'Building applications, experimenting with technologies, and developing useful digital solutions.'],
  [Dumbbell, 'Sports', 'Enjoying sports, physical activities, and staying active.'],
]

export default function App() {
  return (<>
    <Nav />
    <main>
      <section id="home" className="relative isolate">
        <Backdrop />
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 pt-16 pb-48 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl">Ralph a.k.a.<br />Treziento</h1>
          <p className="mt-8 font-display text-2xl text-accent">Just A Kid From Ruins Town</p>
          <p className="my-6 max-w-xl text-lg text-mute">Yo, I'm a CompSci student who's highkey obsessed with creativity and tech. I cook up video edits, photo manips and animations, then switch tabs and build apps.</p>
          <div className="mb-8 flex flex-wrap gap-3">
            <a href="#works" className="btn btn-solid">Peep my works</a>
            {profile.cv
              ? <a href={profile.cv} download className="btn"><Download size={18} />Download CV</a>
              : <span className="btn opacity-40"><Download size={18} />CV coming soon</span>}
          </div>
          <Socials />
        </div>
        <div className="aspect-[4/5] md:col-span-4">
          {profile.photo ? <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" /> : <Empty label="Your profile photo" />}
        </div>
        </div>
      </section>

      <Section id="about" title="Who Dis?">
        <p className="max-w-3xl text-xl">Name's Ralph M. Desouza, a 4th-year Bachelor of Science in Computer Science student at Sorsogon State University – Bulan Campus. I mix creativity with tech, mess around with new tools, level up my skills and turn random ideas into real projects. Fr.</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map(([Icon, t, d]) => <div key={t}><Icon className="mb-3 text-accent" /><h3 className="text-xl">{t}</h3><p className="text-mute">{d}</p></div>)}
        </div>
      </Section>

      <Works />

      <Section id="projects" title="Stuff I Cooked">
        {projects.map(p => <article key={p.name} className="mb-12 grid gap-6 md:grid-cols-2 md:items-center">
          <div className="aspect-video">{p.image ? <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover" /> : <Empty label="Project screenshot" />}</div>
          <div>
            <h3 className="text-3xl">{p.name}</h3>
            <p className="my-3 text-mute">{p.description}</p>
            <p className="mb-4 text-sm">{p.tech.join(', ')}</p>
            <div className="flex gap-5 font-semibold text-accent">
              {[['Live Demo', p.live], ['GitHub repository', p.github]].map(([l, u]) => u
                ? <a key={l} href={u} target="_blank" rel="noreferrer" className="underline">{l}</a>
                : <span key={l} className="text-mute opacity-60">{l} (soon)</span>)}
            </div>
          </div>
        </article>)}
      </Section>

      <Section id="education" title="The Come-Up">
        <ol className="border-l-2 border-line">
          {education.map(e => <li key={e.school} className="relative pb-8 pl-8">
            <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent" />
            <h3 className="text-xl">{e.school}</h3>
            <p className="text-mute">{e.level}{e.dates && `, ${e.dates}`}</p>
            {e.detail && <p>{e.detail}</p>}
          </li>)}
        </ol>
      </Section>

      <Section id="tools" title="My Arsenal">
        <div className="grid gap-8 md:grid-cols-4">
          {tools.map(t => <div key={t.name} className={t.favorite ? 'bg-ink p-8 text-white md:col-span-2' : 'border-t-2 border-ink pt-6'}>
            <img src={t.logo || `/logos/${t.name.replace('Adobe ', '').toLowerCase().replaceAll(' ', '-')}.png`} alt="" onError={e => e.target.remove()} className="mb-4 size-14 object-contain" />
            <h3 className={t.favorite ? 'text-4xl' : 'text-2xl'}>{t.name}</h3>
            {t.favorite && <p className="mt-1 font-semibold">Favorite software</p>}
            <p className="mt-3 opacity-80">{t.use}</p>
          </div>)}
        </div>
      </Section>

      <Section id="skills" title="What I Bring">
        <div className="grid gap-10 md:grid-cols-2">
          {Object.entries(skills).map(([g, list]) => <div key={g}><h3 className="mb-3 text-2xl">{g}</h3>
            <ul>{list.map(s => <li key={s} className="border-b border-line py-2">{s}</li>)}</ul></div>)}
        </div>
      </Section>

      <Contact />
    </main>
    <footer className="bg-ink py-12 text-white">
      <div className="mx-auto max-w-6xl space-y-5 px-5">
        <p className="font-display text-2xl font-bold">Ralph M. Desouza</p>
        <p>Barcelona Represent 4712</p>
        <nav className="flex flex-wrap gap-5">{links.map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</nav>
        <Socials />
        <p className="text-sm opacity-70">© {new Date().getFullYear()} Ralph M. Desouza</p>
      </div>
    </footer>
  </>)
}
