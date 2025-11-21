
export interface Election {
  id: string;
  name: string;
  description: string;
  startTime: string;
  endTime: string;
  electionType: 'UniVote' | 'Vote-E-9ja';
  status: 'Ongoing' | 'Concluded' | 'Pending Approval';
  turnout: number;
  createdBy: string;
}

export interface Candidate {
  id: string;
  electionId: string;
  name: string;
  party: string;
}

export type UserRole = 'voter' | 'officer' | 'admin' | 'sub-admin';
export type LoginType = 'national' | 'university';

export interface User {
  id: string; // PVC for national, StudentID for university
  otp: string; // Simulated OTP/password
  role: UserRole[];
  type: LoginType;
  name: string;
}

export interface Activity {
  text: string;
  time: string;
  type: LoginType;
}

export interface Kiosk {
  id: string;
  name: string;
  status: 'Active' | 'Inactive' | 'Needs Attention';
  type: LoginType;
}

export interface Stat {
  title: string;
  value: string;
  icon: string; // Storing icon name as string
  color: string;
  type: LoginType;
}

export interface AdminActivity {
  icon: string; // Storing icon name as string
  text: string;
  by: string;
  type: LoginType;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details: string;
  type: LoginType;
  icon: string;
}


const elections: Election[] = [
  {
    id: 'national-presidential-2024',
    name: 'National Presidential Election 2024',
    description: 'The 2024 general election for the president.',
    startTime: new Date('2024-10-01T09:00:00Z').toISOString(),
    endTime: new Date('2024-11-30T18:00:00Z').toISOString(),
    electionType: 'Vote-E-9ja',
    status: 'Ongoing',
    turnout: 65,
    createdBy: 'admin-nat',
  },
  {
    id: 'uni-student-union-2024',
    name: 'University Student Union President',
    description: 'Annual election for the university student union president.',
    startTime: new Date('2024-09-15T09:00:00Z').toISOString(),
    endTime: new Date('2024-09-20T17:00:00Z').toISOString(),
    electionType: 'UniVote',
    status: 'Ongoing',
    turnout: 82,
    createdBy: 'admin-uni',
  },
  {
    id: 'gubernatorial-federal-2023',
    name: 'Gubernatorial Election - Federal State',
    description: 'Gubernatorial election for the Federal State held in 2023.',
    startTime: new Date('2023-11-11T09:00:00Z').toISOString(),
    endTime: new Date('2023-11-11T18:00:00Z').toISOString(),
    electionType: 'Vote-E-9ja',
    status: 'Concluded',
    turnout: 55,
    createdBy: 'admin-nat',
  },
  {
    id: 'national-senate-2024',
    name: 'Kogi Central Senatorial Election',
    description: 'A senatorial election pending approval.',
    startTime: new Date('2024-12-01T09:00:00Z').toISOString(),
    endTime: new Date('2024-12-05T18:00:00Z').toISOString(),
    electionType: 'Vote-E-9ja',
    status: 'Pending Approval',
    turnout: 0,
    createdBy: 'sub-admin-nat',
  },
  {
    id: 'uni-src-2024',
    name: 'SRC Representatives - Faculty of Science',
    description: 'Election for student representatives in the Faculty of Science.',
    startTime: new Date('2024-11-01T09:00:00Z').toISOString(),
    endTime: new Date('2024-11-02T17:00:00Z').toISOString(),
    electionType: 'UniVote',
    status: 'Pending Approval',
    turnout: 0,
    createdBy: 'sub-admin-uni',
  },
];

const candidates: Candidate[] = [
  // National Presidential Election 2024
  {
    id: 'candidate-1',
    electionId: 'national-presidential-2024',
    name: 'Adebayo Chukwu',
    party: 'PDC',
  },
  {
    id: 'candidate-2',
    electionId: 'national-presidential-2024',
    name: 'Ngozi Okoro',
    party: 'NFP',
  },
  {
    id: 'candidate-3',
    electionId: 'national-presidential-2024',
    name: 'Chinedu Bello',
    party: 'ADP',
  },
  {
    id: 'candidate-4',
    electionId: 'national-presidential-2024',
    name: 'Fatima Aliyu',
    party: 'LPP',
  },
  {
    id: 'candidate-5',
    electionId: 'national-presidential-2024',
    name: 'Yusuf Ibrahim',
    party: 'UDP',
  },
  // University Student Union President
  {
    id: 'candidate-6',
    electionId: 'uni-student-union-2024',
    name: 'Tunde Adekunle',
    party: 'InnovateU',
  },
  {
    id: 'candidate-7',
    electionId: 'uni-student-union-2024',
    name: 'Chioma Nwosu',
    party: 'StudentFirst',
  },
  {
    id: 'candidate-8',
    electionId: 'uni-student-union-2024',
    name: 'Bayo Akinwunmi',
    party: 'Progressive Alliance',
  },
  {
    id: 'candidate-9',
    electionId: 'uni-student-union-2024',
    name: 'Aisha Lawal',
    party: 'United Scholars',
  },
];

const users: User[] = [
  // National Users
  {
    id: '123456789',
    otp: '1234',
    role: ['voter'],
    type: 'national',
    name: 'National Voter',
  },
  {
    id: 'admin-nat',
    otp: 'admin',
    role: ['admin'],
    type: 'national',
    name: 'National Admin',
  },
  {
    id: 'officer-nat',
    otp: 'officer',
    role: ['officer'],
    type: 'national',
    name: 'National Officer',
  },
  {
    id: 'sub-admin-nat',
    otp: 'subadmin',
    role: ['sub-admin'],
    type: 'national',
    name: 'National Sub-Admin',
  },
  // University Users
  {
    id: 'FUT/24/12345',
    otp: '5678',
    role: ['voter'],
    type: 'university',
    name: 'University Student',
  },
  {
    id: 'admin-uni',
    otp: 'admin',
    role: ['admin'],
    type: 'university',
    name: 'University Admin',
  },
  {
    id: 'officer-uni',
    otp: 'officer',
    role: ['officer'],
    type: 'university',
    name: 'University Officer',
  },
  {
    id: 'sub-admin-uni',
    otp: 'subadmin',
    role: ['sub-admin'],
    type: 'university',
    name: 'University Sub-Admin',
  },
];

const mockActivities: Activity[] = [
  { text: 'New vote cast at PU-01-LAG', time: '2 mins ago', type: 'national' },
  { text: 'PU-03-KAN came online', time: '15 mins ago', type: 'national' },
  {
    text: 'Voter authenticated at PU-02-ABJ',
    time: '22 mins ago',
    type: 'national',
  },
  {
    text: 'Kiosk KIOSK-ENG-01 session started',
    time: '5 mins ago',
    type: 'university',
  },
  {
    text: 'New vote cast at KIOSK-SCI-01',
    time: '8 mins ago',
    type: 'university',
  },
  {
    text: 'Voter authenticated at KIOSK-ENG-01',
    time: '12 mins ago',
    type: 'university',
  },
];

const mockKiosks: Kiosk[] = [
  {
    id: 'PU-01-LAG',
    name: 'Polling Unit 01, Lagos',
    status: 'Active',
    type: 'national',
  },
  {
    id: 'PU-02-ABJ',
    name: 'Polling Unit 02, Abuja',
    status: 'Active',
    type: 'national',
  },
  {
    id: 'PU-03-KAN',
    name: 'Polling Unit 03, Kano',
    status: 'Inactive',
    type: 'national',
  },
  {
    id: 'PU-04-PHC',
    name: 'Polling Unit 04, PH',
    status: 'Needs Attention',
    type: 'national',
  },
  {
    id: 'KIOSK-ENG-01',
    name: 'Faculty of Engineering Kiosk',
    status: 'Active',
    type: 'university',
  },
  {
    id: 'KIOSK-SCI-01',
    name: 'Faculty of Science Kiosk',
    status: 'Active',
    type: 'university',
  },
  {
    id: 'KIOSK-LAW-01',
    name: 'Faculty of Law Kiosk',
    status: 'Inactive',
    type: 'university',
  },
];

const mockStats: Stat[] = [
  // National Stats
  {
    title: 'Total Elections',
    value: '12',
    icon: 'ShieldCheck',
    color: 'text-primary',
    type: 'national',
  },
  {
    title: 'Total Voters',
    value: '85,302,122',
    icon: 'Users',
    color: 'text-green-600',
    type: 'national',
  },
  {
    title: 'Active Kiosks',
    value: '2,104',
    icon: 'UserCheck',
    color: 'text-yellow-600',
    type: 'national',
  },
  {
    title: 'Total Votes Cast',
    value: '45,102,833',
    icon: 'Vote',
    color: 'text-blue-600',
    type: 'national',
  },
  // University Stats
  {
    title: 'Total Elections',
    value: '5',
    icon: 'ShieldCheck',
    color: 'text-primary',
    type: 'university',
  },
  {
    title: 'Student Voters',
    value: '8,492',
    icon: 'Users',
    color: 'text-green-600',
    type: 'university',
  },
  {
    title: 'Active Kiosks',
    value: '34',
    icon: 'UserCheck',
    color: 'text-yellow-600',
    type: 'university',
  },
  {
    title: 'Total Votes Cast',
    value: '4,102',
    icon: 'Vote',
    color: 'text-blue-600',
    type: 'university',
  },
];

const mockAdminActivities: AdminActivity[] = [
  // National Activities
  {
    icon: 'BarChart',
    text: '"National Presidential Election 2024" was created.',
    by: 'by admin-nat - 2 hours ago',
    type: 'national',
  },
  {
    icon: 'Users',
    text: 'New election officer "officer-nat-lagos" was registered.',
    by: 'by admin-nat - 6 hours ago',
    type: 'national',
  },
  {
    icon: 'Vote',
    text: 'Voting concluded for "Gubernatorial Election - Federal State".',
    by: 'System - 3 days ago',
    type: 'national',
  },
  // University Activities
  {
    icon: 'BarChart',
    text: '"Faculty of Engineering Dean Election" was created.',
    by: 'by admin-uni - 5 minutes ago',
    type: 'university',
  },
  {
    icon: 'Users',
    text: 'New sub-admin "officer-uni-compsci" was added.',
    by: 'by admin-uni - 1 day ago',
    type: 'university',
  },
  {
    icon: 'Vote',
    text: 'Voting started for "SUG Presidential Election 2024".',
    by: 'System - 2 days ago',
    type: 'university',
  },
];

const mockAuditLogs: AuditLog[] = [
  // National Logs
  {
    id: 'nat-log-1',
    action: 'User Login',
    actor: 'admin-nat',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    details: 'Admin logged in from IP 192.168.1.1',
    type: 'national',
    icon: 'User',
  },
  {
    id: 'nat-log-2',
    action: 'Election Approved',
    actor: 'admin-nat',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    details: 'Election "National Presidential Election 2024" was approved.',
    type: 'national',
    icon: 'ShieldCheck',
  },
  {
    id: 'nat-log-3',
    action: 'Settings Changed',
    actor: 'admin-nat',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    details: 'Changed blockchain endpoint to new_l2_node.',
    type: 'national',
    icon: 'Settings',
  },
  // University Logs
  {
    id: 'uni-log-1',
    action: 'User Login',
    actor: 'officer-uni',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    details: 'Officer logged in from IP 10.0.0.5',
    type: 'university',
    icon: 'User',
  },
  {
    id: 'uni-log-2',
    action: 'Kiosk Activated',
    actor: 'officer-uni',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    details: 'Kiosk KIOSK-ENG-01 was activated for voting.',
    type: 'university',
    icon: 'Monitor',
  },
  {
    id: 'uni-log-3',
    action: 'Election Created',
    actor: 'sub-admin-uni',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    details: 'Election "SRC Representatives - Faculty of Science" created and pending approval.',
    type: 'university',
    icon: 'PlusCircle',
  },
];

// Simulate a network request
export const getElections = (userType: LoginType): Promise<Election[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredElections = elections.filter((e) => {
        if (userType === 'university') return e.electionType === 'UniVote';
        if (userType === 'national') return e.electionType === 'Vote-E-9ja';
        return false;
      });
      resolve(filteredElections);
    }, 500);
  });
};

export const getCandidates = (electionId: string): Promise<Candidate[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(candidates.filter((c) => c.electionId === electionId));
    }, 500);
  });
};

export const getActivities = (type: LoginType): Promise<Activity[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockActivities.filter((a) => a.type === type));
    }, 500);
  });
};

export const getKiosks = (type: LoginType): Promise<Kiosk[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockKiosks.filter((k) => k.type === type));
    }, 500);
  });
};

export const getStats = (type: LoginType): Promise<Stat[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockStats.filter((s) => s.type === type));
    }, 500);
  });
};

export const getAdminActivities = (
  type: LoginType
): Promise<AdminActivity[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAdminActivities.filter((a) => a.type === type));
    }, 500);
  });
};

export const getUsers = (type: LoginType): Promise<User[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users.filter((u) => u.type === type));
    }, 500);
  });
};

export const getAuditLogs = (type: LoginType): Promise<AuditLog[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAuditLogs.filter((log) => log.type === type));
    }, 500);
  });
};

export const authenticateUser = (
  id: string,
  otp: string,
  type: LoginType
): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = users.find(
        (u) => u.id === id && u.otp === otp && u.type === type
      );
      resolve(user || null);
    }, 1000);
  });
};
