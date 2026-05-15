import { notFound } from "next/navigation";
import type getApi from "./internal";

type API = ReturnType<typeof getApi>;

export const getClubs = async (api: API) => {
	const response = await api.clubs.$get({ query: {} });
	const json = await response.json();
	return json.data;
};

export const getClubsAsAdmin = async (api: API) => {
	const response = await api.clubs.$get({ query: { as: "ADMIN" } });
	const json = await response.json();
	return json.data;
};

export const getClubsAsMember = async (api: API) => {
	const response = await api.clubs.$get({ query: { as: "MEMBER" } });
	const json = await response.json();
	return json.data;
};

export const getClub = async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].$get({ param: { clubId } });
	if (response.status === 404) return null;
	const json = await response.json();
	return json.data;
};

export const updateClub = async (
	api: API,
	clubId: string,
	clubUpdate: Parameters<API["clubs"][":clubId"]["$patch"]>[0]["json"],
) => {
	const response = await api.clubs[":clubId"].$patch({
		param: { clubId },
		json: clubUpdate,
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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

export const getClubMembership = async (
	api: API,
	clubId: string,
	userId: string,
) => {
	const response = await api.clubs[":clubId"].members[":userId"].$get({
		param: { clubId, userId },
	});
	if (response.status === 404) return null;
	const json = await response.json();
	return json.data;
};

export const addClubMembership = async (
	api: API,
	clubId: string,
	clubMembershipInit: Parameters<
		API["clubs"][":clubId"]["members"]["$post"]
	>[0]["json"],
) => {
	const response = await api.clubs[":clubId"].members.$post({
		param: { clubId },
		json: clubMembershipInit,
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const promoteClubAdmin = async (
	api: API,
	clubId: string,
	userId: string,
) => {
	const response = await api.clubs[":clubId"].members[":userId"].$patch({
		param: { clubId, userId },
		json: { role: "ADMIN" },
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const demoteClubAdmin = async (
	api: API,
	clubId: string,
	userId: string,
) => {
	const response = await api.clubs[":clubId"].members[":userId"].$patch({
		param: { clubId, userId },
		json: { role: "MEMBER" },
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const updateClubMembership = async (
	api: API,
	clubId: string,
	userId: string,
	role: "MEMBER" | "ADMIN",
) => {
	const response = await api.clubs[":clubId"].members[":userId"].$patch({
		param: { clubId, userId },
		json: { role },
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const deleteClubMembership = async (
	api: API,
	clubId: string,
	userId: string,
) => {
	const response = await api.clubs[":clubId"].members[":userId"].$delete({
		param: { clubId, userId },
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const getClubElections = async (api: API, clubId: string) => {
	const response = await api.elections.$get({ query: { clubId } });
	const json = await response.json();
	return json.data;
};

export const getElections = async (api: API) => {
	const response = await api.elections.$get({ query: {} });
	const json = await response.json();
	return json.data;
};

export const createElection = async (
	api: API,
	electionInit: Parameters<API["elections"]["$post"]>[0]["json"],
) => {
	const response = await api.elections.$post({ json: electionInit });
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const updateElection = async (
	api: API,
	electionId: string,
	data: Parameters<API["elections"][":electionId"]["$patch"]>[0]["json"],
) => {
	const response = await api.elections[":electionId"].$patch({
		param: { electionId },
		json: data,
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getElection = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].$get({
		param: { electionId },
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const getElectionPositions = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].positions.$get({
		param: { electionId },
	});
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const getElectionPosition = async (
	api: API,
	electionId: string,
	positionId: string,
) => {
	const positions = await getElectionPositions(api, electionId);
	const position = positions.find((p) => `${p.id}` === `${positionId}`);
	if (!position) return notFound();
	return position;
};

export const getElectionCandidates = async (
	api: API,
	electionId: string,
	positionId: string,
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].candidates.$get({ param: { electionId, positionId } });
	if (response.status === 404) return notFound();
	const json = await response.json();
	return json.data;
};

export const getProfile = async (api: API) => {
	const response = await api.settings.profile.$get();
	const json = await response.json();
	return json.data;
};

export const isClubAdminOf = async (api: API, clubId: string) => {
	const { id: userId } = await getProfile(api);
	const membership = await getClubMembership(api, clubId, `${userId}`);
	if (!membership) return false;
	return membership.role === "ADMIN";
};

export const getEscalationRequests = (api: API) =>
	api["escalation-requests"]
		.$get({ query: { status: "PENDING" } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const createEscalationRequest = async (
	api: API,
	clubId: string,
	escalationRequestInit: Parameters<
		API["clubs"][":clubId"]["escalations"]["$post"]
	>[0]["json"],
) => {
	const response = await api.clubs[":clubId"].escalations.$post({
		param: { clubId },
		json: escalationRequestInit,
	});
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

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

export const createCandidate = async (
	api: API,
	electionId: string,
	positionId: string,
	candidateInit: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["candidates"]["$post"]
	>[0]["json"],
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].candidates.$post({
		param: { electionId, positionId },
		json: candidateInit,
	});
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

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
	if (response.status === 404) notFound();
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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
export const deleteNotification = async (api: API, notificationId: string) => {
	const response = await api.notifications[":notificationId"].$delete({
		param: { notificationId },
	});
	if (response.status === 404) notFound();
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
	if (response.status === 404) return notFound();
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};
