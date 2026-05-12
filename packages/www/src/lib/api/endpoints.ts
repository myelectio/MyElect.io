import { notFound } from "next/navigation";
import type getApi from "./internal";

type API = ReturnType<typeof getApi>;

export const getClubs = async (api: API) => {
	const response = await api.clubs.$get();
	const json = await response.json();
	return json.data;
};

export const getClub = async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].$get({ param: { clubId } });
	if (response.status !== 200) return notFound();
	const json = await response.json();
	return json.data;
};

export const getClubMemberships = async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].members.$get({
		param: { clubId },
	});
	const json = await response.json();
	return json.data;
};

export const getClubAdmins = async (api: API, clubId: string) => {
	const memberships = await getClubMemberships(api, clubId);
	return memberships.filter((membership) => membership.role === "ADMIN");
};

export const getClubMembers = async (api: API, clubId: string) => {
	const memberships = await getClubMemberships(api, clubId);
	return memberships.filter((membership) => membership.role === "MEMBER");
};

export const getClubMembership = (api: API, clubId: string, userId: string) =>
	api.clubs[":clubId"].members[":userId"]
		.$get({ param: { clubId, userId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const demoteClubAdmin = (api: API, clubId: string, userId: string) =>
	api.clubs[":clubId"].members[":userId"]
		.$patch({ param: { clubId, userId }, json: { role: "MEMBER" } })
		.then((response) =>
			response.status === 200 ? response.json() : Promise.reject(response),
		);

export const addClubMembership = (
	api: API,
	clubId: string,
	json: { userId: number; role?: "MEMBER" | "ADMIN" },
) =>
	api.clubs[":clubId"].members
		.$post({ param: { clubId }, json })
		.then((response) =>
			response.status === 201
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const updateClubMembership = (
	api: API,
	clubId: string,
	userId: string,
	role: "MEMBER" | "ADMIN",
) =>
	api.clubs[":clubId"].members[":userId"]
		.$patch({ param: { clubId, userId }, json: { role } })
		.then((response) =>
			response.status === 200
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const deleteClubMembership = async (
	api: API,
	clubId: string,
	userId: string,
) => {
	const response = await api.clubs[":clubId"].members[":userId"].$delete({
		param: { clubId, userId },
	});
	if (response.status === 200) return await response.json();
	const message = await response
		.json()
		.then((body: unknown) =>
			body && typeof body === "object" && "message" in body
				? `${(body as { message: unknown }).message}`
				: `Request failed with status ${response.status}`,
		)
		.catch(() => `Request failed with status ${response.status}`);
	throw new Error(message);
};

export const getClubElections = (api: API, clubId: string) =>
	api.elections
		.$get({ query: { clubId } })
		.then((response) => response.json())
		.then((json) => json.data);

export const getElections = (api: API) =>
	api.elections
		.$get({ query: {} })
		.then((response) => response.json())
		.then((json) => json.data);

export const createElection = (
	api: API,
	electionInit: Parameters<API["elections"]["$post"]>[0]["json"],
) =>
	api.elections
		.$post({ json: electionInit })
		.then((response) =>
			response.status === 201
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const updateElection = (
	api: API,
	electionId: string,
	json: Parameters<API["elections"][":electionId"]["$patch"]>[0]["json"],
) =>
	api.elections[":electionId"]
		.$patch({ param: { electionId }, json })
		.then((response) =>
			response.status === 200
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const getElection = (api: API, electionId: string) =>
	api.elections[":electionId"]
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const getElectionPositions = (api: API, electionId: string) =>
	api.elections[":electionId"].positions
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

export const getElectionPosition = (
	api: API,
	electionId: string,
	positionId: string,
) =>
	api.elections[":electionId"].positions
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((positions) => positions.find((p) => `${p.id}` === `${positionId}`))
		.then((position) => position ?? notFound());

export const getElectionCandidates = (
	api: API,
	electionId: string,
	positionId: string,
) =>
	api.elections[":electionId"].positions[":positionId"].candidates
		.$get({ param: { electionId, positionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

export const getProfile = (api: API) =>
	api.settings.profile
		.$get()
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

export const getAdminClubs = async (api: API) => {
	const { id: userId } = await getProfile(api);
	const clubs = await getClubs(api);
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
	const { id: userId } = await getProfile(api);
	const { role } = await getClubMembership(api, clubId, `${userId}`);
	return role === "ADMIN";
};

export const getEscalationRequests = (api: API) =>
	api["escalation-requests"]
		.$get({ query: { status: "PENDING" } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const getPositions = (api: API, electionId: string) =>
	api.elections[":electionId"].positions
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

export const createPosition = (
	api: API,
	electionId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"]["$post"]
	>[0]["json"],
) =>
	api.elections[":electionId"].positions
		.$post({ param: { electionId }, json })
		.then((response) =>
			response.status === 201
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const updatePosition = (
	api: API,
	electionId: string,
	positionId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["$patch"]
	>[0]["json"],
) =>
	api.elections[":electionId"].positions[":positionId"]
		.$patch({ param: { electionId, positionId }, json })
		.then((response) =>
			response.status === 200
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const deletePosition = (
	api: API,
	electionId: string,
	positionId: string,
) =>
	api.elections[":electionId"].positions[":positionId"]
		.$delete({ param: { electionId, positionId } })
		.then((response) =>
			response.status === 200
				? response
				: Promise.reject(console.log(response)),
		);

export const getCandidates = (
	api: API,
	electionId: string,
	positionId: string,
) =>
	api.elections[":electionId"].positions[":positionId"].candidates
		.$get({ param: { electionId, positionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);
export const createCandidate = (
	api: API,
	electionId: string,
	positionId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["candidates"]["$post"]
	>[0]["json"],
) =>
	api.elections[":electionId"].positions[":positionId"].candidates
		.$post({ param: { electionId, positionId }, json })
		.then((response) =>
			response.status === 201
				? response.json()
				: Promise.reject(console.log(response)),
		);

export const updateCandidate = (
	api: API,
	electionId: string,
	positionId: string,
	userId: string,
	json: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["candidates"][":userId"]["$patch"]
	>[0]["json"],
) =>
	api.elections[":electionId"].positions[":positionId"].candidates[":userId"]
		.$patch({ param: { electionId, positionId, userId }, json })
		.then((response) =>
			response.status === 200
				? response.json()
				: Promise.reject(console.log(response)),
		)
		.then((json) => json.data);

export const deleteCandidate = async (
	api: API,
	electionId: string,
	positionId: string,
	userId: string,
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].candidates[":userId"].$delete({
		param: { electionId, positionId, userId },
	});
	if (response.status !== 200) {
		console.error(response.json());
		return Promise.reject(response);
	}
	const json = await response.json();
	return json.data;
};

export const getUsers = async (api: API) => {
	const response = await api.users.$get();
	const json = await response.json();
	return json.data;
};

export const getNotifications = async (api: API) => {
	const response = await api.notifications.$get({ query: {} });
	const json = await response.json();
	return json.data;
};

export const requestVotingToken = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].request.$post({
		param: { electionId },
	});
	if (response.status === 200) {
		const json = await response.json();
		return json.data.token;
	}
	throw await response
		.json()
		.catch(() => ({ message: "Failed to request voting token." }));
};

export const castBallot = (
	api: API,
	electionId: string,
	token: string,
	votes: {
		positionId: number;
		candidateId: number;
		preference: number;
	}[],
) =>
	api.elections[":electionId"].cast.$post({
		param: { electionId },
		json: { token, votes },
	});

export const verifyBallot = async (
	api: API,
	electionId: string,
	token: string,
) => {
	const response = await api.elections[":electionId"].verify.$get({
		param: { electionId },
		query: { token },
	});
	if (response.status === 200) return response.json();
	throw await response
		.json()
		.catch(() => ({ message: "Could not verify ballot." }));
};
