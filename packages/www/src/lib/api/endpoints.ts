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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getElection = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].$get({
		param: { electionId },
	});
	if (response.status === 404) return null;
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

export const getEscalationRequests = async (api: API) => {
	const response = await api["escalation-requests"].$get({
		query: { status: "PENDING" },
	});
	const json = await response.json();
	return json.data;
};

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

export const updateEscalationRequest = async (
	api: API,
	escalationRequestId: string,
	escalationRequestUpdate: Parameters<
		API["escalation-requests"][":escalationRequestId"]["$patch"]
	>[0]["json"],
) => {
	const response = await api["escalation-requests"][
		":escalationRequestId"
	].$patch({
		param: { escalationRequestId },
		json: escalationRequestUpdate,
	});
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const deleteEscalationRequest = async (
	api: API,
	escalationRequestId: string,
) => {
	const response = await api["escalation-requests"][
		":escalationRequestId"
	].$delete({
		param: { escalationRequestId },
	});
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getPositions = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].positions.$get({
		param: { electionId },
	});
	if (response.status === 404) notFound();
	const json = await response.json();
	return json.data;
};

export const createPosition = async (
	api: API,
	electionId: string,
	positionInit: Parameters<
		API["elections"][":electionId"]["positions"]["$post"]
	>[0]["json"],
) => {
	const response = await api.elections[":electionId"].positions.$post({
		param: { electionId },
		json: positionInit,
	});
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const updatePosition = async (
	api: API,
	electionId: string,
	positionId: string,
	positionUpdate: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["$patch"]
	>[0]["json"],
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].$patch({ param: { electionId, positionId }, json: positionUpdate });
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const deletePosition = async (
	api: API,
	electionId: string,
	positionId: string,
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].$delete({ param: { electionId, positionId } });
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getCandidates = async (
	api: API,
	electionId: string,
	positionId: string,
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].candidates.$get({ param: { electionId, positionId } });
	if (response.status === 404) notFound();
	const json = await response.json();
	return json.data;
};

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

export const updateCandidate = async (
	api: API,
	electionId: string,
	positionId: string,
	userId: string,
	candidateUpdate: Parameters<
		API["elections"][":electionId"]["positions"][":positionId"]["candidates"][":userId"]["$patch"]
	>[0]["json"],
) => {
	const response = await api.elections[":electionId"].positions[
		":positionId"
	].candidates[":userId"].$patch({
		param: { electionId, positionId, userId },
		json: candidateUpdate,
	});
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getUsers = async (api: API) => {
	const response = await api.users.$get();
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getUser = async (api: API, userId: string) => {
	const response = await api.users[":userId"].$get({ param: { userId } });
	if (response.status === 404) return null;
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const clearNotifications = async (api: API) => {
	const response = await api.notifications.$delete();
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
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};
