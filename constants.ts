import { Equipment, EquipmentStatus, Reservation, ReservationStatus, User, UserRole, DutySchedule } from './types';

export const MOCK_CURRENT_USER: User = {
  id: 'u1',
  name: '张同学',
  role: UserRole.STUDENT,
  avatar: 'https://picsum.photos/100/100'
};

export const MOCK_EQUIPMENT: Equipment[] = [
  { id: 'e1', name: 'Sony A7S III', type: 'Camera', status: EquipmentStatus.AVAILABLE, image: 'https://picsum.photos/200/200?random=1' },
  { id: 'e2', name: 'Godox SL60W', type: 'Lighting', status: EquipmentStatus.AVAILABLE, image: 'https://picsum.photos/200/200?random=2' },
  { id: 'e3', name: 'DJI Ronin RS3', type: 'Stabilizer', status: EquipmentStatus.BORROWED, image: 'https://picsum.photos/200/200?random=3' },
  { id: 'e4', name: 'Sennheiser MKH 416', type: 'Audio', status: EquipmentStatus.AVAILABLE, image: 'https://picsum.photos/200/200?random=4' },
  { id: 'e5', name: 'Green Screen Background', type: 'Prop', status: EquipmentStatus.MAINTENANCE, image: 'https://picsum.photos/200/200?random=5' },
];

export const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: '张同学',
    studioName: '1号影棚 (绿幕)',
    startTime: new Date(new Date().setHours(14, 0, 0, 0)).toISOString(),
    endTime: new Date(new Date().setHours(16, 0, 0, 0)).toISOString(),
    status: ReservationStatus.APPROVED,
    purpose: '期末作业拍摄',
    equipmentIds: ['e1', 'e2'],
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: '李同学',
    studioName: '2号影棚 (静物)',
    startTime: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
    endTime: new Date(new Date().setHours(12, 0, 0, 0)).toISOString(),
    status: ReservationStatus.COMPLETED,
    purpose: '产品摄影练习',
    equipmentIds: [],
    checkInPhoto: 'https://picsum.photos/400/300?random=10',
    checkOutPhoto: 'https://picsum.photos/400/300?random=11',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: 'r3',
    userId: 'u3',
    userName: '王老师',
    studioName: '3号影棚 (实景)',
    startTime: new Date(new Date().setHours(9, 0, 0, 0)).toISOString(),
    endTime: new Date(new Date().setHours(18, 0, 0, 0)).toISOString(),
    status: ReservationStatus.PENDING,
    purpose: '教学演示',
    equipmentIds: ['e1', 'e3', 'e4'],
    createdAt: new Date().toISOString()
  }
];

export const MOCK_DUTY_SCHEDULE: DutySchedule[] = [
  { id: 'd1', date: new Date().toISOString(), personnelName: '赵管理员', shift: '08:00 - 16:00', phone: '13800138000' },
  { id: 'd2', date: new Date().toISOString(), personnelName: '钱助教', shift: '16:00 - 22:00', phone: '13900139000' },
];
