export interface User {
  id: string
  nickname: string
  avatar: string
  signature: string
  gender: number
  age: number
}

export interface Post {
  id: string
  userId: string
  userName: string
  userAvatar: string
  category: string
  title: string
  content: string
  images: string[]
  likes: number
  comments: number
  createdAt: string
  liked: boolean
}

export interface Comment {
  id: string
  postId: string
  userId: string
  userName: string
  userAvatar: string
  content: string
  createdAt: string
}

export interface Message {
  id: string
  fromId: string
  fromName: string
  fromAvatar: string
  content: string
  createdAt: string
  unread: boolean
}

export const categories = [
  { id: 'travel', name: '旅游搭子', icon: '🌍', color: '#52c41a' },
  { id: 'rent', name: '租房搭子', icon: '🏠', color: '#1890ff' },
  { id: 'study', name: '学习搭子', icon: '📚', color: '#722ed1' },
  { id: 'sports', name: '运动搭子', icon: '⚽', color: '#eb2f96' },
  { id: 'food', name: '美食搭子', icon: '🍔', color: '#fa8c16' },
  { id: 'movie', name: '观影搭子', icon: '🎬', color: '#13c2c2' },
  { id: 'game', name: '游戏搭子', icon: '🎮', color: '#faad14' }
]

export const mockUsers: User[] = [
  { id: '1', nickname: '阳光少年', avatar: '', signature: '热爱生活，喜欢旅行', gender: 1, age: 25 },
  { id: '2', nickname: '美食达人', avatar: '', signature: '寻找志同道合的吃货', gender: 0, age: 28 },
  { id: '3', nickname: '学霸君', avatar: '', signature: '一起学习，共同进步', gender: 1, age: 22 },
  { id: '4', nickname: '运动健将', avatar: '', signature: '生命在于运动', gender: 1, age: 30 },
  { id: '5', nickname: '电影迷', avatar: '', signature: '每周一部好电影', gender: 0, age: 26 }
]

export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    userName: '阳光少年',
    userAvatar: '',
    category: 'travel',
    title: '周末想去西湖游玩，求搭子！',
    content: '周末打算去杭州西湖玩两天，有没有一起的小伙伴？可以一起拍照、逛景点、吃当地美食。本人性格开朗，好相处~',
    images: ['https://neeko-copilot.bytedance.net/api/text2image?prompt=beautiful%20west%20lake%20hangzhou%20scenery&image_size=landscape_16_9'],
    likes: 128,
    comments: 23,
    createdAt: '2024-01-15 10:30',
    liked: false
  },
  {
    id: '2',
    userId: '2',
    userName: '美食达人',
    userAvatar: '',
    category: 'food',
    title: '推荐一家超好吃的火锅！',
    content: '昨天发现了一家宝藏火锅店，锅底超级香，牛肉新鲜，性价比很高！有没有喜欢吃火锅的小伙伴，约一波？',
    images: ['https://neeko-copilot.bytedance.net/api/text2image?prompt=delicious%20chinese%20hotpot%20beef&image_size=landscape_16_9'],
    likes: 256,
    comments: 45,
    createdAt: '2024-01-15 09:15',
    liked: true
  },
  {
    id: '3',
    userId: '3',
    userName: '学霸君',
    userAvatar: '',
    category: 'study',
    title: '考研搭子招募中',
    content: '准备2025年考研，想找几个小伙伴一起学习，互相监督，分享资料。每天在线学习8小时以上，有意者私聊~',
    images: [],
    likes: 89,
    comments: 15,
    createdAt: '2024-01-14 20:00',
    liked: false
  },
  {
    id: '4',
    userId: '4',
    userName: '运动健将',
    userAvatar: '',
    category: 'sports',
    title: '周末篮球约起来！',
    content: '周末下午2点，XX篮球场，有没有一起打篮球的？水平不限，重在参与，打完球可以一起聚餐~',
    images: ['https://neeko-copilot.bytedance.net/api/text2image?prompt=basketball%20court%20outdoor%20game&image_size=landscape_16_9'],
    likes: 67,
    comments: 12,
    createdAt: '2024-01-14 18:30',
    liked: false
  },
  {
    id: '5',
    userId: '5',
    userName: '电影迷',
    userAvatar: '',
    category: 'movie',
    title: '《流浪地球3》观后感',
    content: '刚看完《流浪地球3》，特效真的太棒了！剧情也很感人，强烈推荐大家去看！有没有一起讨论的？',
    images: [],
    likes: 178,
    comments: 34,
    createdAt: '2024-01-14 15:20',
    liked: true
  },
  {
    id: '6',
    userId: '1',
    userName: '阳光少年',
    userAvatar: '',
    category: 'rent',
    title: '求合租室友',
    content: '本人在科技园上班，想找一个合租室友，要求爱干净，不抽烟，作息规律。房子在地铁口附近，交通便利。',
    images: ['https://neeko-copilot.bytedance.net/api/text2image?prompt=modern%20apartment%20room%20interior&image_size=landscape_16_9'],
    likes: 45,
    comments: 8,
    createdAt: '2024-01-13 19:00',
    liked: false
  },
  {
    id: '7',
    userId: '4',
    userName: '运动健将',
    userAvatar: '',
    category: 'game',
    title: '王者荣耀组队开黑',
    content: '段位王者，擅长打野位，想找几个固定队友一起上分，要求有麦，心态好，不喷人。',
    images: [],
    likes: 56,
    comments: 18,
    createdAt: '2024-01-13 16:45',
    liked: false
  },
  {
    id: '8',
    userId: '2',
    userName: '美食达人',
    userAvatar: '',
    category: 'travel',
    title: '成都美食之旅',
    content: '下周去成都玩，有没有当地的小伙伴推荐一下必吃的美食？火锅、串串、小吃都可以！',
    images: ['https://neeko-copilot.bytedance.net/api/text2image?prompt=chengdu%20street%20food%20spicy&image_size=landscape_16_9'],
    likes: 98,
    comments: 22,
    createdAt: '2024-01-13 14:00',
    liked: true
  }
]

export const mockComments: Comment[] = [
  { id: '1', postId: '1', userId: '2', userName: '美食达人', userAvatar: '', content: '我也想去！可以一起~', createdAt: '2024-01-15 11:00' },
  { id: '2', postId: '1', userId: '3', userName: '学霸君', userAvatar: '', content: '周末有时间，算我一个', createdAt: '2024-01-15 11:30' },
  { id: '3', postId: '2', userId: '1', userName: '阳光少年', userAvatar: '', content: '在哪里呀？求地址！', createdAt: '2024-01-15 09:30' },
  { id: '4', postId: '2', userId: '4', userName: '运动健将', userAvatar: '', content: '看起来不错，周末约！', createdAt: '2024-01-15 10:00' },
  { id: '5', postId: '3', userId: '5', userName: '电影迷', userAvatar: '', content: '我也准备考研，加我一个！', createdAt: '2024-01-14 20:30' }
]

export const mockMessages: Message[] = [
  { id: '1', fromId: '2', fromName: '美食达人', fromAvatar: '', content: '周末一起去吃火锅吧！', createdAt: '2024-01-15 12:00', unread: true },
  { id: '2', fromId: '3', fromName: '学霸君', fromAvatar: '', content: '考研资料分享给你了', createdAt: '2024-01-14 21:00', unread: false },
  { id: '3', fromId: '4', fromName: '运动健将', fromAvatar: '', content: '明天打篮球吗？', createdAt: '2024-01-14 19:30', unread: false }
]

export const currentUser: User = {
  id: '1',
  nickname: '阳光少年',
  avatar: '',
  signature: '热爱生活，喜欢旅行',
  gender: 1,
  age: 25
}
