export interface Song {
  id: number
  title: string
  artist: string
  src: string
}

export const songs: Song[] = [
  {
    id: 1,
    title: 'Bathroom',
    artist: 'Montell Fish',
    src: '/music/bathroom.mp3',
  },
  {
    id: 2,
    title: 'Hotel',
    artist: 'Montell Fish',
    src: '/music/hotel.mp3',
  },
  {
    id: 3,
    title: 'Reflections',
    artist: 'The Neighbourhood',
    src: '/music/reflections.mp3',
  },
  {
    id: 4,
    title: 'Softcore',
    artist: 'The Neighbourhood',
    src: '/music/softcore.mp3',
  },
  {
    id: 5,
    title: 'Sweater Weather',
    artist: 'The Neighbourhood',
    src: '/music/sweater_weather.mp3',
  },
  {
    id: 6,
    title: 'Futile Devices',
    artist: 'Sufjan Stevens',
    src: '/music/futile_devices.mp3',
  },
]
