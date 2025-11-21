export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

export enum ReservationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  IN_USE = 'IN_USE',
  COMPLETED = 'COMPLETED',
  ISSUE_REPORTED = 'ISSUE_REPORTED'
}

export enum EquipmentStatus {
  AVAILABLE = 'AVAILABLE',
  BORROWED = 'BORROWED',
  MAINTENANCE = 'MAINTENANCE'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: EquipmentStatus;
  image: string;
}

export interface Reservation {
  id: string;
  userId: string;
  userName: string;
  studioName: string;
  startTime: string;
  endTime: string;
  status: ReservationStatus;
  purpose: string;
  equipmentIds: string[];
  checkInPhoto?: string; // Base64 or URL
  checkOutPhoto?: string; // Base64 or URL
  aiCheckInAnalysis?: string;
  aiCheckOutAnalysis?: string;
  createdAt: string;
}

export interface DutySchedule {
  id: string;
  date: string;
  personnelName: string;
  shift: string; // e.g., "Morning", "Afternoon"
  phone: string;
}