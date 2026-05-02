import { Appointment, DentalProject, LiveSession } from './types';

export const APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    clinic: '中心门诊部',
    service: '常规洗牙与抛光',
    date: '2023年10月24日',
    time: '10:30 AM',
    status: 'confirmed',
  },
  {
    id: '2',
    clinic: '齿刻微笑中心',
    service: '隐形矫正咨询',
    date: '2023年11月02日',
    time: '02:15 PM',
    status: 'pending',
  },
  {
    id: '3',
    clinic: '城市牙科中心',
    service: '拔牙',
    date: '2023年9月15日',
    time: '09:00 AM',
    status: 'completed',
  },
];

export const LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'live1',
    title: '高级正畸大师课',
    description: '陈医生为您讲解最新的...',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSX4ycztB3IVkWN9IC_Y58FYNKgB8wsaOjaUHhigBUQKJeflL7ZSmFF739sTsSC1Pc_CD_ylCRyzEKTwJIwZqMNkj5_1vqJr9VzZPU49YM49J7lp8T1Xky_TX5JN0Z7ok2s3DmkfUvsCsCq3r-ST83mZ3nEIDoLWA__M2FhhCu6eeQO-H2cwGtLmfZR_wR8W4K6EPqYpWWkmwR5ZVq7gRY50qIRHdAYN5SRrvp4_IP2VQlo00JWgnDNfwUlOLDbTiLx8fUZAfYFxE',
    doctor: '陈医生',
    timeInfo: '正在直播',
    isLive: true,
    viewers: '1.2k',
  },
  {
    id: 'upcoming1',
    title: '儿童牙齿卫生习惯',
    description: '培养孩子刷牙兴趣',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfBDzdZGc9g7ovx5kRuQy6u5YK_fRUfB92hJNAH5fEX5EAxKTBhM2j7epiQuiz9xNSz7S-fZHMoroNnHjdD8kQwRk2mE6RgDU-Uy28Xve8XnQnIES7jrhwBMQkqnJp5scyrsNjRcwnuMkvCgbGmZLkybc0X_yXDMHom8ddD9x-zSwmKZ_ha4UHcxMwi_mEpI6TP1j6GT-4XgXdLIFCoUJSEtgfFkjDtPgC92ioisYJ1bXjLfAbOjI8Q3WeyQWMG4dLPAraCZkkIGQ',
    doctor: '张医生',
    timeInfo: '45:12 后开始',
    isLive: false,
  },
];

export const DENTAL_PROJECTS: DentalProject[] = [
  {
    id: 'p1',
    title: '高端瓷贴面',
    price: '$1,299',
    unit: '每颗',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq7VEVBuVckwS9hWAVHqiDdPdktucBtYWGc3gEfjPJOk0cKiDczD55CPdbT1m_6K76leHqdStlnXARaXJuBonQWTFC3tTy9LVd_B-7UZ4t9vcVAIoLQUfvm07rSixSJ98QQBLuMksVy-f3cx19GVbyqsgDSnIWRih1tBzP9dVn0N5EmeCMvTq0pdIrCQHH-5S-MlgUNnYcga5_OzpVof4YpdXwqRhXYVMRu4pRbmsE3KFfFJNwRmMJ16dH2Y0I8OHNykgb2-ZPTII',
    isHot: true,
  },
  {
    id: 'p2',
    title: '智能矫治器',
    price: '$2,450',
    unit: '全套',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD5VxsugzAbOAqPWjZMkYUDwD72-u4d6mWjUYuu_GPXpBvf0Cza4S4DtEHj5FgeYL_Qco2afxW9s97X0tQf6tIgNkj0ydpGqAQ887FxjGDanAJhQF425ZoaCloeQQ_vzEkJV5rc_YyzPnZgKeKMf9wja0ozsxNBy4JbPEDgmRFyjrKIlCFn3NFu7tYja_OiTOmH5PH903hz-vX_Ub48EggF8AeZGXKyvxiHmNyotJSXuAU4-j9OyPSzddOG4PiJZc4chiaoDj5M9o',
  },
];
