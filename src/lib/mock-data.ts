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
