export interface Place {
  id: number
  name: string
  description: string
  latitude: number | null
  longitude: number | null
  image?: string
  date?: string
}

export const places: Place[] = [
  {
    id: 1,
    name: 'Our first meeting',
    description: 'The day our story began ♡',
    latitude: 55.7558,
    longitude: 37.6173,
    image: '/images/memories/photo-1.jpg',
    date: '11.10.2026',
  },
  {
    id: 2,
    name: 'Our first meeting',
    description: 'The day our story began ♡',
    latitude: 53.198405,
    longitude: 44.997222,
    image: '/images/memories/photo-1.jpg',
    date: '11.10.2026',
  },
  {
    id: 3,
    name: 'Our first meeting',
    description: 'The day our story began ♡',
    latitude: 55.7558,
    longitude: 37.6173,
    image: '/images/memories/photo-1.jpg',
    date: '11.10.2026',
  },
  {
    id: 4,
    name: 'Our first meeting',
    description: 'The day our story began ♡',
    latitude: 55.7558,
    longitude: 37.6173,
    image: '/images/memories/photo-1.jpg',
    date: '11.10.2026',
  },
  {
    id: 5,
    name: 'Our first meeting',
    description: 'The day our story began ♡',
    latitude: 55.7558,
    longitude: 37.6173,
    image: '/images/memories/photo-1.jpg',
    date: '11.10.2026',
  },
  {
    id: 6,
    name: 'Твоя главная мечта',
    description: 'Одажды мы окажемся здесь',
    latitude: 40.757566,
    longitude: -73.985786,
    image: '/images/memories/photo-1.jpg',
    date: '11.10.2026',
  },
]
