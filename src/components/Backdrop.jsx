// Decorative editing timeline behind the hero
const tracks = [[[2, 22], [27, 30], [62, 18]], [[10, 34], [50, 14], [70, 28]], [[0, 16], [30, 40], [76, 16]], [[18, 26], [48, 36]]]
const colors = ['bg-accent', 'bg-emerald-700', 'bg-teal-600', 'bg-amber-500']

export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="ruler absolute inset-x-0 top-0 h-4" />
      <div className="absolute inset-x-0 bottom-36 space-y-2 opacity-20">
        {tracks.map((clips, i) => <div key={i} className="relative h-7 border-y border-line">
          {clips.map(([x, w]) => <span key={x} className={`absolute inset-y-0.5 rounded-sm ${colors[i]}`} style={{ left: `${x}%`, width: `${w}%` }} />)}
        </div>)}
      </div>
      <div className="playhead absolute inset-y-0 w-px bg-red-500/60"><span className="absolute -left-1.5 top-0 size-3 bg-red-500" /></div>
    </div>
  )
}
