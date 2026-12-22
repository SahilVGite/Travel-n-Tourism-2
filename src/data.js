const u = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

// Swap for a local file (e.g. '/videos/hero.mp4' in /public) for best reliability.
export const VIDEO =
  'https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4'

export const IMG = {
  hero: u('photo-1507525428034-b723cf961d3e', 2200),
  mountains: u('photo-1464822759023-fed622ff2c3b'),
  lake: u('photo-1501785888041-af3ef285b470'),
  road: u('photo-1500530855697-b586d89ba3ee'),
  map: u('photo-1488646953014-85cb44e25828'),
  hike: u('photo-1551632811-561732d1e306'),
  dive: u('photo-1544551763-46a013bb70d5'),
  resort: u('photo-1520250497591-112f2f40a3f4'),
  nature: u('photo-1469474968028-56623f02e42e', 2200),
  alps: u('photo-1506905925346-21bda4d32df4', 2200),
  travel: u('photo-1476514525535-07fb3b4ae5f1'),
}

export const destinations = [
  { name: 'Santorini', country: 'Greece', region: 'Europe', img: u('photo-1533105079780-92b9be482077'), price: 1890, days: 7, blurb: 'Whitewashed cliffs, caldera sunsets and slow island evenings.' },
  { name: 'Bali', country: 'Indonesia', region: 'Asia', img: u('photo-1537996194471-e657df975ab4'), price: 1450, days: 10, blurb: 'Jungle temples, rice terraces and surf at golden hour.' },
  { name: 'Kyoto', country: 'Japan', region: 'Asia', img: u('photo-1493976040374-85c8e12f0c0e'), price: 2290, days: 8, blurb: 'Lantern-lit lanes, tea houses and a thousand torii gates.' },
  { name: 'Paris', country: 'France', region: 'Europe', img: u('photo-1502602898657-3e91760cbb34'), price: 1650, days: 5, blurb: 'Boulevards, bistros and the river light painters chased.' },
  { name: 'Cinque Terre', country: 'Italy', region: 'Europe', img: u('photo-1516483638261-f4dbaf036963'), price: 1720, days: 6, blurb: 'Five pastel villages stitched together by cliff paths.' },
  { name: 'Maldives', country: 'Maldives', region: 'Asia', img: u('photo-1514282401047-d79a71a590e8'), price: 3450, days: 7, blurb: 'Overwater villas above lagoons in impossible blues.' },
  { name: 'Machu Picchu', country: 'Peru', region: 'Americas', img: u('photo-1526392060635-9d6019884377'), price: 2580, days: 9, blurb: 'The Inca citadel floating above the cloud forest.' },
  { name: 'Banff', country: 'Canada', region: 'Americas', img: u('photo-1501785888041-af3ef285b470'), price: 1980, days: 8, blurb: 'Glacier lakes, alpine trails and wild Rocky Mountain air.' },
  { name: 'Cappadocia', country: 'Türkiye', region: 'Middle East', img: u('photo-1527838832700-5059252407fa'), price: 1390, days: 5, blurb: 'Hot-air balloons drifting over fairy-chimney valleys.' },
  { name: 'Iceland', country: 'Iceland', region: 'Europe', img: u('photo-1476610182048-b716b8518aae'), price: 2750, days: 9, blurb: 'Waterfalls, black sand and the dancing northern lights.' },
  { name: 'Venice', country: 'Italy', region: 'Europe', img: u('photo-1523906834658-6e24ef2386f9'), price: 1590, days: 4, blurb: 'Gondolas gliding through a city built on water.' },
  { name: 'Swiss Alps', country: 'Switzerland', region: 'Europe', img: IMG.alps, price: 2890, days: 7, blurb: 'Panoramic railways and peaks dusted in snow.' },
]

export const experiences = [
  { title: 'Summit Treks', tag: 'Adventure', img: IMG.hike, text: 'Guided multi-day hikes to viewpoints most travellers only see in photos.' },
  { title: 'Ocean Deep', tag: 'Diving', img: IMG.dive, text: 'Reef dives and freediving sessions with certified local guides.' },
  { title: 'Road Journeys', tag: 'Self-drive', img: IMG.road, text: 'Hand-plotted routes, boutique stays and a car that suits the road.' },
  { title: 'Slow Retreats', tag: 'Wellness', img: IMG.resort, text: 'Quiet villas, spa rituals and days with nothing on the schedule.' },
  { title: 'Wild Lakes', tag: 'Nature', img: IMG.lake, text: 'Canoe glacier lakes and sleep in cabins at the water’s edge.' },
]

export const PAGES = [
  { to: '/', label: 'Home', img: IMG.hero },
  { to: '/destinations', label: 'Destinations', img: destinations[0].img },
  { to: '/experiences', label: 'Experiences', img: IMG.hike },
  { to: '/about', label: 'About', img: IMG.map },
  { to: '/gallery', label: 'Gallery', img: destinations[2].img },
  { to: '/contact', label: 'Contact', img: IMG.travel },
]
