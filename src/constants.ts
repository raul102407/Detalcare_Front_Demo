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
    thumbnail: '/images/live-1.jpg',
    doctor: '陈医生',
    timeInfo: '正在直播',
    isLive: true,
    viewers: '1.2k',
  },
  {
    id: 'upcoming1',
    title: '儿童牙齿卫生习惯',
    description: '培养孩子刷牙兴趣',
    thumbnail: '/images/live-2.jpg',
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
    image: '/images/project-1.jpg',
    isHot: true,
  },
  {
    id: 'p2',
    title: '智能矫治器',
    price: '$2,450',
    unit: '全套',
    image: '/images/project-2.jpg',
  },
];
