export enum LeaveStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected'
}

export enum LeaveType {
  ANNUAL = 'Annual Leave',
  SICK = 'Sick Leave',
  EMERGENCY = 'Emergency Leave',
  NON_PAY = 'Non Pay Leave',
  MATERNITY = 'Maternity Leave'
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  userInitials: string;
  userRole: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  status: LeaveStatus;
  userAvatar?: string;
  comment?: string;
}

export interface UserStats {
  totalAnnual: number;
  remaining: number;
  breakdown: Record<LeaveType, number>;
}
