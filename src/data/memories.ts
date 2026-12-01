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
    cover: '/images/memories/video-covers/video-1.png',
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
    cover: '/images/memories/video-covers/video-2.png',
    caption: 'Тут я тебя ударил',
    date: 'Forever in my heart ♡',
  },
  {
    id: 5,
    type: 'video',
    src: '/videos/video-3.mp4',
    cover: '/images/memories/video-covers/video-3.png',
    caption: 'Тут ты меня ударила',
    date: 'Forever in my heart ♡',
  },
  {
    id: 6,
    type: 'video',
    src: '/videos/video-4.mp4',
    cover: '/images/memories/video-covers/video-4.png',
    caption: 'Тут наша угарня',
    date: 'Forever in my heart ♡',
  },
  {
    id: 7,
    type: 'video',
    src: '/videos/video-5.mp4',
    cover: '/images/memories/video-covers/video-5.png',
    caption: 'Впервые пришел к тебе домой',
    date: 'Forever in my heart ♡',
  },
  {
    id: 8,
    type: 'video',
    src: '/videos/video-6.mp4',
    cover: '/images/memories/video-covers/video-6.png',
    caption: 'Наша первая или уже вторая гулянка, тогда еще не привыкли',
    date: 'Forever in my heart ♡',
  },
  {
    id: 9,
    type: 'video',
    src: '/videos/video-7.mp4',
    cover: '/images/memories/video-covers/video-7.png',
    caption: 'Отказалась гул и не сдержала обещание)',
    date: 'Forever in my heart ♡',
  },
  {
    id: 10,
    type: 'video',
    src: '/videos/video-8.mp4',
    cover: '/images/memories/video-covers/video-8.png',
    caption: 'Тут просто милахи',
    date: 'Forever in my heart ♡',
  },
]
