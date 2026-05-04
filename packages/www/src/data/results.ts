// TODO: Replace with DB query — getElectionResult(electionId)

export type CandidateResult = {
  id: string;
  name: string;
  votes: number;
  isWinner: boolean;
};

export type PositionResult = {
  positionId: string;
  positionTitle: string;
  candidates: CandidateResult[];
};

export type DemographicBucket = {
  id: string;
  label: string;
  eligibleVoters: number;
  actualVoters: number;
};

export type DemographicBreakdown = {
  key: "faculty" | "yearLevel" | "campus" | "enrolmentType";
  label: string;
  description: string;
  buckets: DemographicBucket[];
};

export type VotingTimelinePoint = {
  date: string;
  votes: number;
  cumulativeVotes: number;
};

export type StatisticsVisibility = "hidden" | "visible_to_voters";

export type ElectionResult = {
  electionId: string;
  generatedAt: string;
  statisticsVisibility: StatisticsVisibility;
  privacy: {
    minBucketSize: number;
    suppressedBuckets: number;
  };
  eligibleVoters: number;
  actualVoters: number;
  demographics: DemographicBreakdown[];
  votingTimeline: VotingTimelinePoint[];
  positions: PositionResult[];
};

export const results: ElectionResult[] = [
  {
    electionId: "1",
    generatedAt: "2026-03-29T18:00:00+11:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 0,
    },
    eligibleVoters: 420,
    actualVoters: 287,
    demographics: [
      {
        key: "faculty",
        label: "Faculty",
        description: "Turnout by voters' primary faculty.",
        buckets: [
          {
            id: "it",
            label: "IT",
            eligibleVoters: 120,
            actualVoters: 88,
          },
          {
            id: "business",
            label: "Business",
            eligibleVoters: 90,
            actualVoters: 54,
          },
          {
            id: "engineering",
            label: "Engineering",
            eligibleVoters: 82,
            actualVoters: 61,
          },
          {
            id: "medicine",
            label: "Medicine",
            eligibleVoters: 54,
            actualVoters: 32,
          },
          {
            id: "arts",
            label: "Arts",
            eligibleVoters: 44,
            actualVoters: 30,
          },
          {
            id: "science",
            label: "Science",
            eligibleVoters: 30,
            actualVoters: 22,
          },
        ],
      },
      {
        key: "yearLevel",
        label: "Year Level",
        description: "Turnout by current study year.",
        buckets: [
          {
            id: "year-1",
            label: "1st Year",
            eligibleVoters: 110,
            actualVoters: 66,
          },
          {
            id: "year-2",
            label: "2nd Year",
            eligibleVoters: 104,
            actualVoters: 75,
          },
          {
            id: "year-3",
            label: "3rd Year",
            eligibleVoters: 96,
            actualVoters: 72,
          },
          {
            id: "year-4",
            label: "4th Year",
            eligibleVoters: 70,
            actualVoters: 48,
          },
          {
            id: "postgraduate",
            label: "Postgrad",
            eligibleVoters: 40,
            actualVoters: 26,
          },
        ],
      },
      {
        key: "campus",
        label: "Campus",
        description: "Turnout by campus affiliation.",
        buckets: [
          {
            id: "clayton",
            label: "Clayton",
            eligibleVoters: 250,
            actualVoters: 176,
          },
          {
            id: "caulfield",
            label: "Caulfield",
            eligibleVoters: 90,
            actualVoters: 56,
          },
          {
            id: "peninsula",
            label: "Peninsula",
            eligibleVoters: 44,
            actualVoters: 27,
          },
          {
            id: "online",
            label: "Online",
            eligibleVoters: 36,
            actualVoters: 28,
          },
        ],
      },
      {
        key: "enrolmentType",
        label: "Enrolment",
        description: "Turnout by domestic or international enrolment.",
        buckets: [
          {
            id: "domestic",
            label: "Domestic",
            eligibleVoters: 258,
            actualVoters: 177,
          },
          {
            id: "international",
            label: "International",
            eligibleVoters: 162,
            actualVoters: 110,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2026-03-23", votes: 22, cumulativeVotes: 22 },
      { date: "2026-03-24", votes: 41, cumulativeVotes: 63 },
      { date: "2026-03-25", votes: 48, cumulativeVotes: 111 },
      { date: "2026-03-26", votes: 52, cumulativeVotes: 163 },
      { date: "2026-03-27", votes: 61, cumulativeVotes: 224 },
      { date: "2026-03-28", votes: 43, cumulativeVotes: 267 },
      { date: "2026-03-29", votes: 20, cumulativeVotes: 287 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "President",
        candidates: [
          { id: "1", name: "Sarah Chen", votes: 134, isWinner: true },
          { id: "2", name: "James Okafor", votes: 98, isWinner: false },
          { id: "3", name: "Priya Nair", votes: 55, isWinner: false },
        ],
      },
      {
        positionId: "p2",
        positionTitle: "Vice President",
        candidates: [
          { id: "4", name: "Liam Nguyen", votes: 160, isWinner: true },
          { id: "5", name: "Amara Diallo", votes: 127, isWinner: false },
        ],
      },
      {
        positionId: "p3",
        positionTitle: "Secretary",
        candidates: [
          { id: "6", name: "Tom Whitfield", votes: 145, isWinner: true },
          { id: "7", name: "Maya Patel", votes: 89, isWinner: false },
          { id: "8", name: "Ethan Park", votes: 53, isWinner: false },
        ],
      },
    ],
  },
  {
    electionId: "2",
    generatedAt: "2026-03-29T18:00:00+11:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 1,
    },
    eligibleVoters: 310,
    actualVoters: 198,
    demographics: [
      {
        key: "faculty",
        label: "Faculty",
        description: "Turnout by voters' primary faculty.",
        buckets: [
          {
            id: "business",
            label: "Business",
            eligibleVoters: 132,
            actualVoters: 84,
          },
          {
            id: "it",
            label: "IT",
            eligibleVoters: 76,
            actualVoters: 51,
          },
          {
            id: "arts",
            label: "Arts",
            eligibleVoters: 54,
            actualVoters: 31,
          },
          {
            id: "science",
            label: "Science",
            eligibleVoters: 48,
            actualVoters: 32,
          },
        ],
      },
      {
        key: "yearLevel",
        label: "Year Level",
        description: "Turnout by current study year.",
        buckets: [
          {
            id: "year-1",
            label: "1st Year",
            eligibleVoters: 90,
            actualVoters: 49,
          },
          {
            id: "year-2",
            label: "2nd Year",
            eligibleVoters: 82,
            actualVoters: 59,
          },
          {
            id: "year-3",
            label: "3rd Year",
            eligibleVoters: 74,
            actualVoters: 51,
          },
          {
            id: "year-4",
            label: "4th Year",
            eligibleVoters: 42,
            actualVoters: 27,
          },
          {
            id: "postgraduate",
            label: "Postgrad",
            eligibleVoters: 22,
            actualVoters: 12,
          },
        ],
      },
      {
        key: "campus",
        label: "Campus",
        description: "Turnout by campus affiliation.",
        buckets: [
          {
            id: "clayton",
            label: "Clayton",
            eligibleVoters: 170,
            actualVoters: 112,
          },
          {
            id: "caulfield",
            label: "Caulfield",
            eligibleVoters: 96,
            actualVoters: 58,
          },
          {
            id: "peninsula",
            label: "Peninsula",
            eligibleVoters: 24,
            actualVoters: 14,
          },
          {
            id: "online",
            label: "Online",
            eligibleVoters: 20,
            actualVoters: 14,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2026-03-23", votes: 18, cumulativeVotes: 18 },
      { date: "2026-03-24", votes: 24, cumulativeVotes: 42 },
      { date: "2026-03-25", votes: 36, cumulativeVotes: 78 },
      { date: "2026-03-26", votes: 45, cumulativeVotes: 123 },
      { date: "2026-03-27", votes: 39, cumulativeVotes: 162 },
      { date: "2026-03-28", votes: 26, cumulativeVotes: 188 },
      { date: "2026-03-29", votes: 10, cumulativeVotes: 198 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "President",
        candidates: [
          { id: "9", name: "Fatima Al-Hassan", votes: 112, isWinner: true },
          { id: "10", name: "Daniel Russo", votes: 86, isWinner: false },
        ],
      },
    ],
  },
  {
    electionId: "3",
    generatedAt: "2026-03-25T18:00:00+11:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 0,
    },
    eligibleVoters: 275,
    actualVoters: 143,
    demographics: [
      {
        key: "faculty",
        label: "Faculty",
        description: "Turnout by voters' primary faculty.",
        buckets: [
          {
            id: "engineering",
            label: "Engineering",
            eligibleVoters: 98,
            actualVoters: 56,
          },
          {
            id: "it",
            label: "IT",
            eligibleVoters: 64,
            actualVoters: 38,
          },
          {
            id: "science",
            label: "Science",
            eligibleVoters: 58,
            actualVoters: 27,
          },
          {
            id: "business",
            label: "Business",
            eligibleVoters: 55,
            actualVoters: 22,
          },
        ],
      },
      {
        key: "yearLevel",
        label: "Year Level",
        description: "Turnout by current study year.",
        buckets: [
          {
            id: "year-1",
            label: "1st Year",
            eligibleVoters: 78,
            actualVoters: 36,
          },
          {
            id: "year-2",
            label: "2nd Year",
            eligibleVoters: 72,
            actualVoters: 43,
          },
          {
            id: "year-3",
            label: "3rd Year",
            eligibleVoters: 66,
            actualVoters: 35,
          },
          {
            id: "year-4",
            label: "4th Year",
            eligibleVoters: 39,
            actualVoters: 20,
          },
          {
            id: "postgraduate",
            label: "Postgrad",
            eligibleVoters: 20,
            actualVoters: 9,
          },
        ],
      },
      {
        key: "campus",
        label: "Campus",
        description: "Turnout by campus affiliation.",
        buckets: [
          {
            id: "clayton",
            label: "Clayton",
            eligibleVoters: 192,
            actualVoters: 101,
          },
          {
            id: "caulfield",
            label: "Caulfield",
            eligibleVoters: 48,
            actualVoters: 24,
          },
          {
            id: "online",
            label: "Online",
            eligibleVoters: 35,
            actualVoters: 18,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2026-03-23", votes: 31, cumulativeVotes: 31 },
      { date: "2026-03-24", votes: 67, cumulativeVotes: 98 },
      { date: "2026-03-25", votes: 45, cumulativeVotes: 143 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "President",
        candidates: [
          { id: "11", name: "Chloe Tanaka", votes: 79, isWinner: true },
          { id: "12", name: "Marcus Webb", votes: 64, isWinner: false },
        ],
      },
    ],
  },
  {
    electionId: "6",
    generatedAt: "2026-03-29T18:00:00+11:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 0,
    },
    eligibleVoters: 180,
    actualVoters: 116,
    demographics: [
      {
        key: "faculty",
        label: "Faculty",
        description: "Turnout by voters' primary faculty.",
        buckets: [
          {
            id: "it",
            label: "IT",
            eligibleVoters: 62,
            actualVoters: 45,
          },
          {
            id: "business",
            label: "Business",
            eligibleVoters: 44,
            actualVoters: 26,
          },
          {
            id: "engineering",
            label: "Engineering",
            eligibleVoters: 40,
            actualVoters: 27,
          },
          {
            id: "arts",
            label: "Arts",
            eligibleVoters: 34,
            actualVoters: 18,
          },
        ],
      },
      {
        key: "yearLevel",
        label: "Year Level",
        description: "Turnout by current study year.",
        buckets: [
          {
            id: "year-1",
            label: "1st Year",
            eligibleVoters: 180,
            actualVoters: 116,
          },
        ],
      },
      {
        key: "campus",
        label: "Campus",
        description: "Turnout by campus affiliation.",
        buckets: [
          {
            id: "clayton",
            label: "Clayton",
            eligibleVoters: 112,
            actualVoters: 78,
          },
          {
            id: "caulfield",
            label: "Caulfield",
            eligibleVoters: 44,
            actualVoters: 25,
          },
          {
            id: "online",
            label: "Online",
            eligibleVoters: 24,
            actualVoters: 13,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2026-03-23", votes: 12, cumulativeVotes: 12 },
      { date: "2026-03-24", votes: 18, cumulativeVotes: 30 },
      { date: "2026-03-25", votes: 20, cumulativeVotes: 50 },
      { date: "2026-03-26", votes: 24, cumulativeVotes: 74 },
      { date: "2026-03-27", votes: 22, cumulativeVotes: 96 },
      { date: "2026-03-28", votes: 15, cumulativeVotes: 111 },
      { date: "2026-03-29", votes: 5, cumulativeVotes: 116 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "First Year Representative",
        candidates: [
          { id: "13", name: "Ava Santoso", votes: 62, isWinner: true },
          { id: "14", name: "Noah Walker", votes: 54, isWinner: false },
        ],
      },
    ],
  },
  {
    electionId: "7",
    generatedAt: "2025-03-24T18:00:00+11:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 0,
    },
    eligibleVoters: 365,
    actualVoters: 248,
    demographics: [
      {
        key: "faculty",
        label: "Faculty",
        description: "Turnout by voters' primary faculty.",
        buckets: [
          {
            id: "it",
            label: "IT",
            eligibleVoters: 122,
            actualVoters: 91,
          },
          {
            id: "business",
            label: "Business",
            eligibleVoters: 104,
            actualVoters: 68,
          },
          {
            id: "engineering",
            label: "Engineering",
            eligibleVoters: 76,
            actualVoters: 51,
          },
          {
            id: "arts",
            label: "Arts",
            eligibleVoters: 63,
            actualVoters: 38,
          },
        ],
      },
      {
        key: "yearLevel",
        label: "Year Level",
        description: "Turnout by current study year.",
        buckets: [
          {
            id: "year-1",
            label: "1st Year",
            eligibleVoters: 88,
            actualVoters: 52,
          },
          {
            id: "year-2",
            label: "2nd Year",
            eligibleVoters: 96,
            actualVoters: 71,
          },
          {
            id: "year-3",
            label: "3rd Year",
            eligibleVoters: 104,
            actualVoters: 76,
          },
          {
            id: "year-4",
            label: "4th Year",
            eligibleVoters: 77,
            actualVoters: 49,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2025-03-18", votes: 28, cumulativeVotes: 28 },
      { date: "2025-03-19", votes: 35, cumulativeVotes: 63 },
      { date: "2025-03-20", votes: 42, cumulativeVotes: 105 },
      { date: "2025-03-21", votes: 50, cumulativeVotes: 155 },
      { date: "2025-03-22", votes: 47, cumulativeVotes: 202 },
      { date: "2025-03-23", votes: 31, cumulativeVotes: 233 },
      { date: "2025-03-24", votes: 15, cumulativeVotes: 248 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "President",
        candidates: [
          { id: "15", name: "Emily Wong", votes: 126, isWinner: true },
          { id: "16", name: "Arjun Mehta", votes: 84, isWinner: false },
          { id: "17", name: "Sophie Lim", votes: 38, isWinner: false },
        ],
      },
      {
        positionId: "p2",
        positionTitle: "Treasurer",
        candidates: [
          { id: "18", name: "Nathan Brooks", votes: 139, isWinner: true },
          { id: "19", name: "Ivy Tran", votes: 109, isWinner: false },
        ],
      },
    ],
  },
  {
    electionId: "8",
    generatedAt: "2026-02-16T18:00:00+11:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 0,
    },
    eligibleVoters: 220,
    actualVoters: 151,
    demographics: [
      {
        key: "yearLevel",
        label: "Year Level",
        description: "Turnout by current study year.",
        buckets: [
          {
            id: "year-1",
            label: "1st Year",
            eligibleVoters: 70,
            actualVoters: 43,
          },
          {
            id: "year-2",
            label: "2nd Year",
            eligibleVoters: 62,
            actualVoters: 47,
          },
          {
            id: "year-3",
            label: "3rd Year",
            eligibleVoters: 50,
            actualVoters: 36,
          },
          {
            id: "year-4",
            label: "4th Year",
            eligibleVoters: 38,
            actualVoters: 25,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2026-02-12", votes: 24, cumulativeVotes: 24 },
      { date: "2026-02-13", votes: 37, cumulativeVotes: 61 },
      { date: "2026-02-14", votes: 42, cumulativeVotes: 103 },
      { date: "2026-02-15", votes: 31, cumulativeVotes: 134 },
      { date: "2026-02-16", votes: 17, cumulativeVotes: 151 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "General Representative",
        candidates: [
          { id: "20", name: "Mika Tan", votes: 82, isWinner: true },
          { id: "21", name: "Lucas Hart", votes: 69, isWinner: false },
        ],
      },
    ],
  },
  {
    electionId: "9",
    generatedAt: "2025-09-08T18:00:00+10:00",
    statisticsVisibility: "hidden",
    privacy: {
      minBucketSize: 5,
      suppressedBuckets: 0,
    },
    eligibleVoters: 148,
    actualVoters: 96,
    demographics: [
      {
        key: "campus",
        label: "Campus",
        description: "Turnout by campus affiliation.",
        buckets: [
          {
            id: "clayton",
            label: "Clayton",
            eligibleVoters: 82,
            actualVoters: 56,
          },
          {
            id: "caulfield",
            label: "Caulfield",
            eligibleVoters: 48,
            actualVoters: 29,
          },
          {
            id: "online",
            label: "Online",
            eligibleVoters: 18,
            actualVoters: 11,
          },
        ],
      },
    ],
    votingTimeline: [
      { date: "2025-09-05", votes: 21, cumulativeVotes: 21 },
      { date: "2025-09-06", votes: 30, cumulativeVotes: 51 },
      { date: "2025-09-07", votes: 27, cumulativeVotes: 78 },
      { date: "2025-09-08", votes: 18, cumulativeVotes: 96 },
    ],
    positions: [
      {
        positionId: "p1",
        positionTitle: "Treasurer",
        candidates: [
          { id: "22", name: "Grace Lee", votes: 55, isWinner: true },
          { id: "23", name: "Hassan Ali", votes: 41, isWinner: false },
        ],
      },
    ],
  },
];

export function getTurnoutRate(actualVoters: number, eligibleVoters: number) {
  if (eligibleVoters === 0) {
    return 0;
  }

  return Math.round((actualVoters / eligibleVoters) * 100);
}
