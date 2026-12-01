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
    name: 'Наша первая встреча',
    description: 'Здесь ты села в автобус и мы впервые увиделись ♡',
    latitude: 53.182832,
    longitude: 45.015333,
    date: 'где-то в феврале',
  },
  {
    id: 2,
    name: 'Тут мы почти начали общаться',
    description: 'Нахреначилась на Машино др и звала меня',
    latitude: 53.157091,
    longitude: 44.958631,
    date: '02.10.2026',
  },
  {
    id: 3,
    name: 'Первый поцелуйчик ♡',
    description: 'Ой я и не помню кто первый поцеловал) в тот день мы типа начали встр',
    latitude: 53.166192,
    longitude: 44.977918,
    date: '11.10.2026',
  },
  {
    id: 4,
    name: 'Любимая лавочка',
    description: 'Пытки)))',
    latitude: 53.16939,
    longitude: 44.984076,
    date: 'каждое воскресенье',
  },
  {
    id: 5,
    name: 'Твое убежище',
    description: 'Сюда ты привела меня знакомиться с родителями и марэком',
    latitude: 53.165868,
    longitude: 44.976993,
  },
  {
    id: 6,
    name: 'Мое убежище',
    description: 'Наконец-то познакомилась с оксаной оксаной',
    latitude: 53.168589,
    longitude: 44.982859,
    date: '28.11.2026',
  },
  {
    id: 7,
    name: 'Твоя главная мечта',
    description: 'Одажды мы отпразднуем новый год в Нью-Йорке',
    latitude: 40.757566,
    longitude: -73.985786,
    date: 'однажды...',
  },
  {
    id: 8,
    name: 'Еще одна твоя мечта',
    description: 'Эйфелева башня',
    latitude: 48.858168,
    longitude: 2.294434,
    date: 'однажды...',
  },
]
