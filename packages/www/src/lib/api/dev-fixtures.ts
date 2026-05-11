type Club = {
	id: number;
	name: string;
	shortName: string;
	category: string;
	status: "ACTIVE" | "INACTIVE";
	logoURL?: string | null;
};

type User = {
	id: number;
	email: string;
	firstName: string;
	lastName: string;
	clubMemberships: {
		role: "MEMBER" | "ADMIN";
		club: Club;
	}[];
	courseCode?: string | null;
	courseMode?: string | null;
	courseLocation?: string | null;
	courseStartDate?: string | null;
};

type Election = {
	id: number;
	createdAt: string;
	updatedAt: string;
	title: string;
	description: string;
	status: "ACTIVE" | "PENDING" | "ENDED";
	clubId: number;
	startedAt?: string | null;
	endedAt?: string | null;
};

type Position = {
	id: number;
	electionId: number;
	title: string;
	winnersCount: number;
	method: "PREFERENTIAL" | "PLURALITY";
};

type Candidate = {
	positionId: number;
	userId: number;
	manifesto: string;
};

type Store = {
	clubs: Club[];
	users: User[];
	elections: Election[];
	positions: Position[];
	candidates: Candidate[];
	nextId: number;
};

declare global {
	var __myelectFixtures: Store | undefined;
}

const now = new Date();
const daysFromNow = (days: number) =>
	new Date(now.getTime() + days * 86400000).toISOString();

const initialStore = (): Store => {
	const cca: Club = {
		id: 1,
		name: "Computing and Commerce Association",
		shortName: "CCA",
		category: "Academic",
		status: "ACTIVE",
		logoURL: "https://placehold.co/64x64?text=CCA",
	};
	const mac: Club = {
		id: 2,
		name: "Monash Association of Coding",
		shortName: "MAC",
		category: "Academic",
		status: "ACTIVE",
		logoURL: "https://placehold.co/64x64?text=MAC",
	};
	const sama: Club = {
		id: 3,
		name: "Society for Anime & Manga Appreciation",
		shortName: "SAMA",
		category: "Cultural",
		status: "ACTIVE",
		logoURL: "https://placehold.co/64x64?text=SAMA",
	};
	const mega: Club = {
		id: 4,
		name: "Monash Electronic Gaming Association",
		shortName: "MEGA",
		category: "Recreational",
		status: "INACTIVE",
		logoURL: "https://placehold.co/64x64?text=MEGA",
	};
	const unit: Club = {
		id: 5,
		name: "University Network for Investing & Trading Monash",
		shortName: "UNIT",
		category: "Academic",
		status: "ACTIVE",
		logoURL: "https://placehold.co/64x64?text=UNIT",
	};
	const clubs: Club[] = [cca, mac, sama, mega, unit];

	const users: User[] = [
		{
			id: 101,
			email: "alice.wong@student.monash.edu",
			firstName: "Alice",
			lastName: "Wong",
			clubMemberships: [{ role: "ADMIN", club: cca }],
		},
		{
			id: 102,
			email: "ben.tan@student.monash.edu",
			firstName: "Ben",
			lastName: "Tan",
			clubMemberships: [{ role: "MEMBER", club: cca }],
		},
		{
			id: 103,
			email: "chloe.lim@student.monash.edu",
			firstName: "Chloe",
			lastName: "Lim",
			clubMemberships: [{ role: "MEMBER", club: cca }],
		},
		{
			id: 104,
			email: "daniel.park@student.monash.edu",
			firstName: "Daniel",
			lastName: "Park",
			clubMemberships: [{ role: "MEMBER", club: cca }],
		},
		{
			id: 105,
			email: "emma.singh@student.monash.edu",
			firstName: "Emma",
			lastName: "Singh",
			clubMemberships: [{ role: "MEMBER", club: cca }],
		},
		{
			id: 106,
			email: "felix.kumar@student.monash.edu",
			firstName: "Felix",
			lastName: "Kumar",
			clubMemberships: [{ role: "MEMBER", club: mac }],
		},
		{
			id: 107,
			email: "grace.huang@student.monash.edu",
			firstName: "Grace",
			lastName: "Huang",
			clubMemberships: [{ role: "MEMBER", club: mac }],
		},
		{
			id: 108,
			email: "henry.choi@student.monash.edu",
			firstName: "Henry",
			lastName: "Choi",
			clubMemberships: [{ role: "MEMBER", club: mac }],
		},
	];

	const elections: Election[] = [
		{
			id: 1,
			createdAt: daysFromNow(-7),
			updatedAt: daysFromNow(-2),
			title: "CCA 2026 Executive Election",
			description:
				"Vote for the next executive team of the Computing and Commerce Association.",
			status: "ACTIVE",
			clubId: 1,
			startedAt: daysFromNow(-2),
			endedAt: daysFromNow(5),
		},
		{
			id: 2,
			createdAt: daysFromNow(-3),
			updatedAt: daysFromNow(-1),
			title: "CCA Sub-Committee Selection",
			description:
				"Upcoming election to select sub-committee members for the new academic year.",
			status: "PENDING",
			clubId: 1,
			startedAt: daysFromNow(3),
			endedAt: daysFromNow(10),
		},
		{
			id: 3,
			createdAt: daysFromNow(-30),
			updatedAt: daysFromNow(-7),
			title: "CCA 2025 By-Election",
			description: "By-election to fill vacant officer positions for 2025.",
			status: "ENDED",
			clubId: 1,
			startedAt: daysFromNow(-14),
			endedAt: daysFromNow(-7),
		},
	];

	const positions: Position[] = [
		// Ongoing — CCA 2026 Executive Election
		{
			id: 1,
			electionId: 1,
			title: "President",
			winnersCount: 1,
			method: "PLURALITY",
		},
		{
			id: 2,
			electionId: 1,
			title: "Vice President",
			winnersCount: 1,
			method: "PREFERENTIAL",
		},
		{
			id: 3,
			electionId: 1,
			title: "Treasurer",
			winnersCount: 1,
			method: "PLURALITY",
		},
		// Upcoming — CCA Sub-Committee Selection
		{
			id: 4,
			electionId: 2,
			title: "Events Officer",
			winnersCount: 2,
			method: "PLURALITY",
		},
		{
			id: 5,
			electionId: 2,
			title: "Marketing Officer",
			winnersCount: 1,
			method: "PLURALITY",
		},
		// Closed — CCA 2025 By-Election
		{
			id: 6,
			electionId: 3,
			title: "Secretary",
			winnersCount: 1,
			method: "PLURALITY",
		},
		{
			id: 7,
			electionId: 3,
			title: "Sponsorships Officer",
			winnersCount: 1,
			method: "PLURALITY",
		},
	];

	const candidates: Candidate[] = [
		// President (position 1)
		{
			positionId: 1,
			userId: 101,
			manifesto:
				"I will focus on expanding industry partnerships and creating more networking opportunities.",
		},
		{
			positionId: 1,
			userId: 102,
			manifesto:
				"My priority is improving member experience through better events and resources.",
		},
		{
			positionId: 1,
			userId: 103,
			manifesto:
				"Let's build a stronger CCA with transparent decision-making and inclusive culture.",
		},
		// Vice President (position 2)
		{
			positionId: 2,
			userId: 104,
			manifesto: "I'll work to streamline operations across the committee.",
		},
		{
			positionId: 2,
			userId: 105,
			manifesto:
				"Focused on supporting the President and championing member welfare.",
		},
		// Treasurer (position 3)
		{
			positionId: 3,
			userId: 106,
			manifesto:
				"Promising fully transparent budgeting and regular financial updates.",
		},
		{
			positionId: 3,
			userId: 107,
			manifesto:
				"I'll secure additional funding through stronger sponsor relationships.",
		},
		// Events Officer (position 4) — upcoming
		{
			positionId: 4,
			userId: 102,
			manifesto: "Bigger flagship events and more frequent socials.",
		},
		{
			positionId: 4,
			userId: 108,
			manifesto: "Themed events that reflect our diverse membership.",
		},
		// Marketing Officer (position 5) — upcoming
		{
			positionId: 5,
			userId: 103,
			manifesto: "Stronger social media presence and consistent branding.",
		},
		// Secretary (position 6) — closed
		{
			positionId: 6,
			userId: 104,
			manifesto: "Better meeting minutes and clearer comms.",
		},
		{
			positionId: 6,
			userId: 105,
			manifesto: "Streamlining internal documentation.",
		},
		// Sponsorships Officer (position 7) — closed
		{
			positionId: 7,
			userId: 106,
			manifesto: "Onboarded 3 new sponsors during my candidacy.",
		},
	];

	return {
		clubs,
		users,
		elections,
		positions,
		candidates,
		nextId: 1000,
	};
};

// Fixtures are on by default in dev. Set MYELECT_USE_FIXTURES=false (or =0)
// to hit the real API at https://api.myelectio.workers.dev/ instead.
// Production always uses the real API regardless of this env var.
export const isFixtureMode = () => {
	if (process.env.NODE_ENV === "production") return false;
	// biome-ignore lint/complexity/useLiteralKeys: ts(4111)
	const flag = process.env["MYELECT_USE_FIXTURES"];
	if (flag === "false" || flag === "0") return false;
	return true;
};

export const getStore = (): Store => {
	if (!globalThis.__myelectFixtures) {
		globalThis.__myelectFixtures = initialStore();
	}
	return globalThis.__myelectFixtures;
};

export const nextId = () => {
	const store = getStore();
	store.nextId += 1;
	return store.nextId;
};
