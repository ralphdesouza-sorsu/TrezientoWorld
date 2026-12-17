import { useState, useRef, useEffect, useCallback } from 'react'
import { Play, X } from 'lucide-react'
import { works, categories } from '../data'
import { Section, Empty } from './ui'
const streamableId = s => typeof s === 'string' ? s.match(/^https?:\/\/(?:www\.)?streamable\.com\/([a-z0-9]+)/i)?.[1] : null
const isVideo = s => /\.mp4$/i.test(s) || Boolean(streamableId(s))
const isPlaceholderTitle = title => /^Work \d+$/i.test(title)
const isUsableTitle = title => typeof title === 'string'
  && title.trim()
  && !/^Streamable Video$/i.test(title.trim())
  && !/^[^/\\]+\.[a-z0-9]{2,5}$/i.test(title.trim())

function Preview({ w, title, onStreamableTitle }) {
  const cls = 'h-full w-full object-cover'
  const [thumbnail, setThumbnail] = useState(w.thumb || '')
  const [thumbnailFailed, setThumbnailFailed] = useState(false)
  const videoId = streamableId(w.src)

  useEffect(() => {
    if (!videoId) return
    let cancelled = false
    fetch(`https://api.streamable.com/oembed.json?url=${encodeURIComponent(w.src)}`)
      .then(response => {
        if (!response.ok) throw new Error(`Thumbnail request failed: ${response.status}`)
        return response.json()
      })
      .then(data => {
        if (cancelled) return
        if (!w.thumb && typeof data.thumbnail_url === 'string') {
          setThumbnail(data.thumbnail_url.startsWith('//') ? `https:${data.thumbnail_url}` : data.thumbnail_url)
        }
        onStreamableTitle(w.id, typeof data.title === 'string' ? data.title : '')
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [videoId, w.src, w.thumb, w.id, onStreamableTitle])

  if (videoId) {
    const src = w.thumb || thumbnail
    if (!src || thumbnailFailed) return <Empty label="Add your media in data.js" />
    return <img src={src} alt={title} loading="lazy" onError={() => setThumbnailFailed(true)} className={cls} />
  }
  if (w.thumb || (w.src && !isVideo(w.src))) return <img src={w.thumb || w.src} alt={w.title} loading="lazy" className={cls} />
  if (w.src) return <video src={`${w.src}#t=0.5`} preload="metadata" muted playsInline className={cls} />
  return <Empty label="Add your media in data.js" />
}

export default function Works() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const [streamableTitles, setStreamableTitles] = useState({})
  const dialog = useRef(null)
  const onStreamableTitle = useCallback((id, title) => {
    setStreamableTitles(previous => ({ ...previous, [id]: title }))
  }, [])
  const titleForWork = w => isPlaceholderTitle(w.title) && isUsableTitle(streamableTitles[w.id])
    ? streamableTitles[w.id].trim()
    : w.title
  const show = w => { setActive(w); dialog.current.showModal() }
  const list = works.filter(w => filter === 'All' || w.category === filter)
  return (
    <Section id="works" title="Certified Bangers">
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {['All', ...categories].map(c => <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
          className={`cursor-pointer border-b-2 pb-1 ${filter === c ? 'border-accent font-semibold' : 'border-transparent text-mute'}`}>{c}</button>)}
      </div>
      {!list.length && <p className="text-mute">No works in this category yet.</p>}
      <div className="grid gap-x-5 gap-y-10 md:grid-cols-6">
        {list.map((w, i) => (
          <button key={w.id} onClick={() => show(w)} disabled={!w.src}
            className={`text-left enabled:cursor-pointer ${i % 5 < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <span className="relative block aspect-[4/3] overflow-hidden">
              <Preview w={w} title={titleForWork(w)} onStreamableTitle={onStreamableTitle} />
              {isVideo(w.src) && <Play className="absolute bottom-3 left-3 rounded-full bg-ink p-2 text-white" size={38} />}
            </span>
            <h3 className="mt-3 text-xl">{titleForWork(w)}</h3>
            <p className="text-sm text-mute">{w.category}. {w.description}</p>
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setActive(null)} onClick={e => e.target === dialog.current && dialog.current.close()}
        aria-label={active ? titleForWork(active) : undefined} className="w-[min(92vw,64rem)] bg-ink text-white">
        {active && <div className="p-4">
          <button onClick={() => dialog.current.close()} aria-label="Close preview" className="mb-3 ml-auto block cursor-pointer"><X /></button>
          {streamableId(active.src)
            ? <iframe src={`https://streamable.com/e/${streamableId(active.src)}`} title={titleForWork(active)}
              allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="aspect-video max-h-[70vh] w-full" />
            : isVideo(active.src)
            ? <video src={active.src} poster={active.thumb || undefined} controls autoPlay playsInline className="max-h-[70vh] w-full" />
            : <img src={active.src} alt={active.title} className="mx-auto max-h-[70vh]" />}
          <h3 className="mt-4 text-xl">{titleForWork(active)}</h3><p>{active.description}</p>
        </div>}
      </dialog>
    </Section>
  )
}
