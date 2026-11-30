export type PhotoMemory = {
  id: number
  type: 'photo'
  src?: string
  caption: string
  date: string
}

export type VideoMemory = {
  id: number
  type: 'video'
  src?: string
  cover?: string
  caption: string
  date: string
}

export type Memory = PhotoMemory | VideoMemory

export const memories: Memory[] = [
  {
    id: 1,
    type: 'photo',
    src: '/images/memories/photo-1.jpg',
    caption: 'Здесь мы swwwagggg',
    date: 'Forever in my heart ♡',
  },
  {
    id: 2,
    type: 'video',
    src: '/videos/video-1.mp4',
    cover: '',
    caption: 'Ну тут так чисто',
    date: 'Forever in my heart ♡',
  },
  {
    id: 3,
    type: 'photo',
    src: '/images/memories/photo-2.jpg',
    caption: 'Провожаем даньку глазова',
    date: 'Forever in my heart ♡',
  },
  {
    id: 4,
    type: 'video',
    src: '/videos/video-2.mp4',
    cover: '',
    caption: 'Тут я тебя ударил',
    date: 'Forever in my heart ♡',
  },
  {
    id: 5,
    type: 'video',
    src: '/videos/video-3.mp4',
    cover: '',
    caption: 'Тут ты меня ударила',
    date: 'Forever in my heart ♡',
  },
  {
    id: 6,
    type: 'video',
    src: '/videos/video-4.mp4',
    cover: '',
    caption: 'Тут наша угарня',
    date: 'Forever in my heart ♡',
  },
]
