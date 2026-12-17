// Edit all site content here.
export const profile = {
  name: 'Ralph M. Desouza',
  photo: '/profile.jpg',        // e.g. '/profile.webp'
  cv: '',           // e.g. '/cv.pdf'
  emails: ['desouza.ralph30@gmail.com', 'ralph.desouza300@gmail.com'],
  formEndpoint: '', // optional Formspree URL; without it the form opens the visitor's email app
}
export const socials = { Facebook: '', Instagram: '', TikTok: '', GitHub: '', LinkedIn: '' }

export const categories = ['Video Editing', 'Photo Editing']
const streamableVideos = [
  'ypaupd', 'f5bn0g', 'fk9adj', 'iy2l87', '28txpa', 'mk2hs9', '9i1u8m', '6k24ij',
  '5x7rm5', 'kaf1go', '2h1esf', 'eb7sjl', 'bl73w0', 'sx7a0b', 'lu8069', '6oa86i',
  'n0ps9o', '0irls5', 'fd3c4h', 'osbh10', 'nb0f1a', 'wxszrb', 'jrv6sa', 'n4f3s9',
  'wkxtr4', 'i3jjwf', '3zljrt', 'lbql2u', '8l7f36', 'ez7eao', 'z2t254', 'cclx4k',
  '5lmh5v', '1fsyq7', '8cwpah', 'mpzdpo', 'pd4ynx', 'yv6dnd', 'dsnvzd', 'yng1y0',
  'q17ote', 'f8ukhb', '1yddvy', 'os9wf9',
]
const photoFiles = import.meta.glob('./Photo Edits/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}', {
  eager: true, query: '?url', import: 'default',
})
const videoWorks = streamableVideos.map((videoId, i) => ({
  id: categories.length + i + 1,
  category: 'Video Editing',
  title: `Work ${String(i + 1).padStart(2, '0')}`,
  description: '',
  src: `https://streamable.com/${videoId}`,
  thumb: '',
}))
const photoWorks = Object.entries(photoFiles).map(([path, src], i) => ({
  id: categories.length + videoWorks.length + i + 1,
  category: 'Photo Editing',
  title: path.split('/').pop().replace(/\.[^.]+$/, ''),
  description: '',
  src,
  thumb: '',
}))
export const works = [...videoWorks, ...photoWorks]

export const projects = [
  { name: 'PesoTrack', description: 'Track daily spending in pesos and keep allowance records private to your account.', tech: [], image: '/projects/pesotrack.png', live: 'https://pesotrack-79e0a.web.app/', github: '' },
]

export const education = [
  { level: 'College', school: 'Sorsogon State University – Bulan Campus', detail: 'BS Computer Science, 4th Year, BSCS 4-1', dates: '' },
  { level: 'Senior High School', school: 'Gubat National High School', dates: '' },
  { level: 'Junior High School', school: 'St. Louise de Marillac College of Sorsogon – Gubat Campus', dates: '' },
  { level: 'Elementary', school: 'Barcelona Central School', dates: '' },
]

export const tools = [
  { name: 'Adobe After Effects', logo: '', favorite: true, use: 'My favorite software for creating animations, motion graphics, transitions, and visual effects.' },
  { name: 'Adobe Photoshop', logo: '', use: 'Used for photo editing, manipulation, retouching, and graphic design.' },
  { name: 'CapCut', logo: '', use: 'Used for basic video editing, cutting, trimming, and social media content.' },
]
export const skills = {
  Creative: ['Video Editing', 'Motion Graphics', '2D Animation', 'Photo Manipulation', 'Photo Retouching', 'Graphic Design'],
  Technical: ['Programming', 'Web Development', 'Application Development', 'UI/UX Design', 'Problem Solving'],
}
