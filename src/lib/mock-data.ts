
export interface Election {
  id: string;
  name: string;
  description: string;
  startTime: string;
  endTime: string;
  electionType: 'UniVote' | 'Vote-E-9ja';
  status: 'Ongoing' | 'Concluded';
  turnout: number;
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
];

const mockActivities: Activity[] = [
  { text: 'New vote cast at PU-01-LAG', time: '2 mins ago', type: 'national' },
  { text: 'PU-03-KAN came online', time: '15 mins ago', type: 'national' },
  { text: 'Voter authenticated at PU-02-ABJ', time: '22 mins ago', type: 'national' },
  { text: 'Kiosk KIOSK-ENG-01 session started', time: '5 mins ago', type: 'university' },
  { text: 'New vote cast at KIOSK-SCI-01', time: '8 mins ago', type: 'university' },
  { text: 'Voter authenticated at KIOSK-ENG-01', time: '12 mins ago', type: 'university' },
];


// Simulate a network request
export const getElections = (): Promise<Election[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(elections);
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
