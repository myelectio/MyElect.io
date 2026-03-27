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

export type ElectionResult = {
	electionId: string;
	eligibleVoters: number;
	actualVoters: number;
	positions: PositionResult[];
};

export const results: ElectionResult[] = [
	{
		electionId: "1",
		eligibleVoters: 420,
		actualVoters: 287,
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
		eligibleVoters: 310,
		actualVoters: 198,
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
		eligibleVoters: 275,
		actualVoters: 143,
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
];
