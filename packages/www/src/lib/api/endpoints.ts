import { notFound } from "next/navigation";
import { getStore, isFixtureMode, nextId } from "./dev-fixtures";
import type getApi from "./internal";

type API = ReturnType<typeof getApi>;

export const getClubs = (api: API) => {
	const prod = () =>
		api.clubs
			.$get()
			.then((response) => response.json())
			.then((json) => json.data);
	if (isFixtureMode()) {
		return Promise.resolve(getStore().clubs) as ReturnType<typeof prod>;
	}
	return prod();
};

export const getClub = (api: API, clubId: string) => {
	const prod = () =>
		api.clubs[":clubId"]
			.$get({ param: { clubId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const club = getStore().clubs.find((c) => `${c.id}` === clubId);
		if (!club) return notFound();
		return Promise.resolve(club) as ReturnType<typeof prod>;
	}
	return prod();
};

export const getClubElections = (api: API, clubId: string) => {
	const prod = () =>
		api.elections
			.$get({ query: { clubId } })
			.then((response) => response.json())
			.then((json) => json.data);
	if (isFixtureMode()) {
		const elections = getStore().elections.filter(
			(e) => `${e.clubId}` === clubId,
		);
		return Promise.resolve(elections) as ReturnType<typeof prod>;
	}
	return prod();
};

export const getElections = (api: API) => {
	const prod = () =>
		api.elections
			.$get({ query: {} })
			.then((response) => response.json())
			.then((json) => json.data);
	if (isFixtureMode()) {
		return Promise.resolve(getStore().elections) as ReturnType<typeof prod>;
	}
	return prod();
};

export const createElection = (
	api: API,
	electionInit: Parameters<API["elections"]["$post"]>[0]["json"],
) => {
	const prod = () =>
		api.elections
			.$post({ json: electionInit })
			.then((response) =>
				response.status === 201
					? response.json()
					: Promise.reject(console.log(response)),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const store = getStore();
		const id = nextId();
		const nowISO = new Date().toISOString();
		const election = {
			id,
			createdAt: nowISO,
			updatedAt: nowISO,
			title: electionInit.title,
			description: electionInit.description,
			status: "PENDING" as const,
			clubId: electionInit.clubId,
			startedAt: null,
			endedAt: null,
		};
		store.elections.push(election);
		return Promise.resolve(election) as ReturnType<typeof prod>;
	}
	return prod();
};

export const updateElection = (
	api: API,
	electionId: string,
	json: Parameters<API["elections"][":electionId"]["$patch"]>[0]["json"],
) => {
	const prod = () =>
		api.elections[":electionId"]
			.$patch({ param: { electionId }, json })
			.then((response) =>
				response.status === 200
					? response.json()
					: Promise.reject(console.log(response)),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const store = getStore();
		const election = store.elections.find((e) => `${e.id}` === electionId);
		if (election) {
			if (json.title !== undefined) election.title = json.title;
			if (json.description !== undefined)
				election.description = json.description;
			if (json.startedAt !== undefined) {
				election.startedAt =
					typeof json.startedAt === "number"
						? new Date(json.startedAt).toISOString()
						: json.startedAt;
			}
			if (json.endedAt !== undefined) {
				election.endedAt =
					typeof json.endedAt === "number"
						? new Date(json.endedAt).toISOString()
						: json.endedAt;
			}
			election.updatedAt = new Date().toISOString();
		}
		return Promise.resolve(election) as ReturnType<typeof prod>;
	}
	return prod();
};

export const getElection = (api: API, electionId: string) => {
	const prod = () =>
		api.elections[":electionId"]
			.$get({ param: { electionId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const election = getStore().elections.find((e) => `${e.id}` === electionId);
		if (!election) return notFound();
		return Promise.resolve(election) as ReturnType<typeof prod>;
	}
	return prod();
};

export const getProfile = (api: API) =>
	api.settings.profile
		.$get()
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

export const getAdminClubs = async (api: API) => {
	const userId = await getProfile(api).then((profile) => profile.id);
	const clubs = await api.clubs
		.$get()
		.then((response) => response.json())
		.then((json) => json.data);
	const memberships = await Promise.all(
		clubs.map((club) =>
			api.clubs[":clubId"].members[":userId"]
				.$get({ param: { clubId: `${club.id}`, userId: `${userId}` } })
				.then((response) =>
					response.status === 200
						? response.json().then((json) => json.data)
						: null,
				)
				.then((membership) => ({ club, membership })),
		),
	);
	return memberships
		.filter(({ membership }) => membership?.role === "ADMIN")
		.map(({ club }) => ({ id: club.id, name: club.name }));
};

export const isClubAdminOf = async (api: API, clubId: string) => {
	const userId = await getProfile(api).then((profile) => profile.id);
	return api.clubs[":clubId"].members[":userId"]
		.$get({ param: { clubId, userId: `${userId}` } })
		.then((response) =>
			response.status === 200
				? response.json().then((json) => json.data.role === "ADMIN")
				: false,
		);
};

export const getEscalationRequests = (api: API) =>
	api["escalation-requests"]
		.$get({ query: { status: "PENDING" } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const getUsers = (api: API) => {
	const prod = () =>
		api.users
			.$get()
			.then((response) => response.json())
			.then((json) => json.data);
	if (isFixtureMode()) {
		return Promise.resolve(getStore().users) as ReturnType<typeof prod>;
	}
	return prod();
};

export const getPositions = (api: API, electionId: string) => {
	const prod = () =>
		api.elections[":electionId"].positions
			.$get({ param: { electionId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			);
	if (isFixtureMode()) {
		const positions = getStore().positions.filter(
			(p) => `${p.electionId}` === electionId,
		);
		return Promise.resolve(positions) as ReturnType<typeof prod>;
	}
	return prod();
};

export const createPosition = (
	api: API,
	electionId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"]["$post"]
	>[0]["json"],
) => {
	const prod = () =>
		api.elections[":electionId"].positions
			.$post({ param: { electionId }, json })
			.then((response) =>
				response.status === 201
					? response.json()
					: Promise.reject(console.log(response)),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const store = getStore();
		const id = nextId();
		const position = {
			id,
			electionId: parseInt(electionId, 10),
			title: json.title,
			winnersCount: json.winnersCount ?? 1,
			method: json.method ?? ("PLURALITY" as const),
		};
		store.positions.push(position);
		return Promise.resolve(position) as ReturnType<typeof prod>;
	}
	return prod();
};

export const updatePosition = (
	api: API,
	electionId: string,
	positionId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["$patch"]
	>[0]["json"],
) => {
	const prod = () =>
		api.elections[":electionId"].positions[":positionId"]
			.$patch({ param: { electionId, positionId }, json })
			.then((response) =>
				response.status === 200
					? response.json()
					: Promise.reject(console.log(response)),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const store = getStore();
		const position = store.positions.find(
			(p) => `${p.id}` === positionId && `${p.electionId}` === electionId,
		);
		if (position) {
			if (json.title !== undefined) position.title = json.title;
			if (json.winnersCount !== undefined)
				position.winnersCount = json.winnersCount;
			if (json.method !== undefined) position.method = json.method;
		}
		return Promise.resolve(position) as ReturnType<typeof prod>;
	}
	return prod();
};

export const deletePosition = (
	api: API,
	electionId: string,
	positionId: string,
) => {
	const prod = () =>
		api.elections[":electionId"].positions[":positionId"]
			.$delete({ param: { electionId, positionId } })
			.then((response) =>
				response.status === 200
					? response
					: Promise.reject(console.log(response)),
			);
	if (isFixtureMode()) {
		const store = getStore();
		store.positions = store.positions.filter(
			(p) => !(`${p.id}` === positionId && `${p.electionId}` === electionId),
		);
		store.candidates = store.candidates.filter(
			(c) => `${c.positionId}` !== positionId,
		);
		return Promise.resolve(undefined) as unknown as ReturnType<typeof prod>;
	}
	return prod();
};

export const getCandidates = (
	api: API,
	electionId: string,
	positionId: string,
) => {
	const prod = () =>
		api.elections[":electionId"].positions[":positionId"].candidates
			.$get({ param: { electionId, positionId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			);
	if (isFixtureMode()) {
		const candidates = getStore().candidates.filter(
			(c) => `${c.positionId}` === positionId,
		);
		return Promise.resolve(candidates) as ReturnType<typeof prod>;
	}
	return prod();
};

export const createCandidate = (
	api: API,
	electionId: string,
	positionId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["candidates"]["$post"]
	>[0]["json"],
) => {
	const prod = () =>
		api.elections[":electionId"].positions[":positionId"].candidates
			.$post({ param: { electionId, positionId }, json })
			.then((response) =>
				response.status === 201
					? response.json()
					: Promise.reject(console.log(response)),
			);
	if (isFixtureMode()) {
		const store = getStore();
		const candidate = {
			positionId: parseInt(positionId, 10),
			userId: json.userId,
			manifesto: json.manifesto,
		};
		store.candidates.push(candidate);
		return Promise.resolve(candidate) as ReturnType<typeof prod>;
	}
	return prod();
};

export const updateCandidate = (
	api: API,
	electionId: string,
	positionId: string,
	userId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["candidates"][":userId"]["$patch"]
	>[0]["json"],
) => {
	const prod = () =>
		api.elections[":electionId"].positions[":positionId"].candidates[":userId"]
			.$patch({ param: { electionId, positionId, userId }, json })
			.then((response) =>
				response.status === 200
					? response.json()
					: Promise.reject(console.log(response)),
			)
			.then((json) => json.data);
	if (isFixtureMode()) {
		const store = getStore();
		const candidate = store.candidates.find(
			(c) => `${c.positionId}` === positionId && `${c.userId}` === userId,
		);
		if (candidate && json.manifesto !== undefined) {
			candidate.manifesto = json.manifesto;
		}
		return Promise.resolve(candidate) as ReturnType<typeof prod>;
	}
	return prod();
};

export const deleteCandidate = (
	api: API,
	electionId: string,
	positionId: string,
	userId: string,
) => {
	const prod = () =>
		api.elections[":electionId"].positions[":positionId"].candidates[":userId"]
			.$delete({ param: { electionId, positionId, userId } })
			.then((response) =>
				response.status === 200
					? response.json()
					: Promise.reject(console.log(response)),
			);
	if (isFixtureMode()) {
		const store = getStore();
		store.candidates = store.candidates.filter(
			(c) => !(`${c.positionId}` === positionId && `${c.userId}` === userId),
		);
		return Promise.resolve(undefined) as unknown as ReturnType<typeof prod>;
	}
	return prod();
};
