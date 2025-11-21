'use client';

import {
  collection,
  doc,
  writeBatch,
  getDocs,
  Firestore,
} from 'firebase/firestore';

// Mock Data
const elections = [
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

const candidates = [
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

export async function seedDatabase(db: Firestore) {
  const electionsCollection = collection(db, 'elections');
  const electionsSnapshot = await getDocs(electionsCollection);

  if (electionsSnapshot.empty) {
    console.log('No elections found, seeding database...');
    const batch = writeBatch(db);

    elections.forEach((election) => {
      const electionRef = doc(db, 'elections', election.id);
      batch.set(electionRef, election);

      const electionCandidates = candidates.filter(
        (c) => c.electionId === election.id
      );
      electionCandidates.forEach((candidate) => {
        const candidateRef = doc(
          db,
          'elections',
          election.id,
          'candidates',
          candidate.id
        );
        batch.set(candidateRef, candidate);
      });
    });

    try {
      await batch.commit();
      console.log('Database seeded successfully!');
    } catch (error) {
      console.error('Error seeding database:', error);
    }
  } else {
    console.log('Database already contains data, skipping seed.');
  }
}
