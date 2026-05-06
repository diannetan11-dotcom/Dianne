import { LeaveType, LeaveStatus, LeaveRequest } from './types';

export const DUMMY_USER_STATS = {
  totalAnnual: 25,
  remaining: 12,
  breakdown: {
    [LeaveType.ANNUAL]: 8,
    [LeaveType.SICK]: 3,
    [LeaveType.EMERGENCY]: 2,
    [LeaveType.NON_PAY]: 0,
    [LeaveType.MATERNITY]: 0,
  }
};

export const RECENT_REQUESTS: LeaveRequest[] = [
  {
    id: '1',
    userId: 'u1',
    userName: 'Jane Doe',
    userInitials: 'JD',
    userRole: 'Frontend Developer',
    type: LeaveType.ANNUAL,
    startDate: 'Oct 14',
    endDate: 'Oct 18',
    status: LeaveStatus.PENDING,
    comment: 'Family vacation scheduled months ago.'
  },
  {
    id: '2',
    userId: 'u2',
    userName: 'Marcus Smith',
    userInitials: 'MS',
    userRole: 'Product Manager',
    type: LeaveType.SICK,
    startDate: 'Oct 10',
    endDate: 'Oct 11',
    status: LeaveStatus.APPROVED
  },
  {
    id: '3',
    userId: 'u3',
    userName: 'Elena Luna',
    userInitials: 'EL',
    userRole: 'UX Designer',
    type: LeaveType.EMERGENCY,
    startDate: 'Oct 05',
    endDate: 'Oct 05',
    status: LeaveStatus.APPROVED
  }
];

export const TEAM_MEMBERS_OUT = [
  {
    name: 'Sarah Jenkins',
    role: 'Senior Product Designer',
    type: LeaveType.ANNUAL,
    status: 'Until Oct 5',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    name: 'David Chen',
    role: 'Full Stack Developer',
    type: LeaveType.SICK,
    status: 'Return Tomorrow',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    name: 'Marcus Knight',
    role: 'Marketing Manager',
    type: LeaveType.MATERNITY,
    status: 'Returning Jan 12',
    initials: 'MK'
  }
];
