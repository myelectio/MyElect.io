import { notFound } from "next/navigation";
import type getApi from "./internal";

export type API = ReturnType<typeof getApi>;

export const getClubs = async (api: API) => {
	const response = await api.clubs.$get({ query: {} });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubs", response.status);
	const json = await response.json();
	return json.data;
};

export const getClubsAsAdmin = async (api: API) => {
	const response = await api.clubs.$get({ query: { as: "ADMIN" } });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubsAsAdmin", response.status);
	const json = await response.json();
	return json.data;
};

export const getClubsAsMember = async (api: API) => {
	const response = await api.clubs.$get({ query: { as: "MEMBER" } });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubsAsMember", response.status);
	const json = await response.json();
	return json.data;
};

export const getClub = async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].$get({ param: { clubId } });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClub", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: updateClub", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getClubMemberships = async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].members.$get({
		param: { clubId },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubMemberships", response.status);
	const json = await response.json();
	return json.data;
};

export const getClubAdmins = async (api: API, clubId: string) => {
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubAdmins");
	const memberships = await getClubMemberships(api, clubId);
	return memberships.filter((membership) => membership.role === "ADMIN");
};

export const getClubMembers = async (api: API, clubId: string) => {
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubMembers");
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubMembership", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: addClubMembership", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: promoteClubAdmin", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: demoteClubAdmin", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: updateClubMembership", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: deleteClubMembership", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getClubElections = async (api: API, clubId: string) => {
	const response = await api.elections.$get({ query: { clubId } });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getClubElections", response.status);
	const json = await response.json();
	return json.data;
};

export const getElections = async (api: API) => {
	const response = await api.elections.$get({ query: {} });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getElections", response.status);
	const json = await response.json();
	return json.data;
};

export const createElection = async (
	api: API,
	electionInit: Parameters<API["elections"]["$post"]>[0]["json"],
) => {
	const response = await api.elections.$post({ json: electionInit });
	if (process.env.NODE_ENV === "development")
		console.debug("API: createElection", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: updateElection", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getElection = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].$get({
		param: { electionId },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: getElection", response.status);
	if (response.status === 404) return null;
	const json = await response.json();
	return json.data;
};

export const getProfile = async (api: API) => {
	const response = await api.settings.profile.$get();
	if (process.env.NODE_ENV === "development")
		console.debug("API: getProfile", response.status);
	const json = await response.json();
	return json.data;
};

export const isClubAdminOf = async (api: API, clubId: string) => {
	if (process.env.NODE_ENV === "development")
		console.debug("API: isClubAdminOf");
	const { id: userId } = await getProfile(api);
	const membership = await getClubMembership(api, clubId, `${userId}`);
	if (!membership) return false;
	return membership.role === "ADMIN";
};

export const getEscalationRequests = async (api: API) => {
	const response = await api["escalation-requests"].$get({
		query: { status: "PENDING" },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: getEscalationRequests", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: createEscalationRequest", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: updateEscalationRequest", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: deleteEscalationRequest", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getPositions = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].positions.$get({
		param: { electionId },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: getPositions", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: createPosition", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: updatePosition", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: deletePosition", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: getCandidates", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: createCandidate", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: updateCandidate", response.status);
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
	if (process.env.NODE_ENV === "development")
		console.debug("API: deleteCandidate", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getAccessibilitySettings = async (api: API) => {
	const response = await api.settings.accessibility.$get();
	if (process.env.NODE_ENV === "development")
		console.debug("API: getAccessibilitySettings", response.status);
	const json = await response.json();
	return json.data;
};

export const updateAccessibilitySettings = async (
	api: API,
	accessibilitySettingsUpdate: Parameters<
		API["settings"]["accessibility"]["$patch"]
	>[0]["json"],
) => {
	const response = await api.settings.accessibility.$patch({
		json: accessibilitySettingsUpdate,
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: updateAccessibilitySettings", response.status);
	const json = await response.json();
	return json.data;
};

export const getUsers = async (api: API) => {
	const response = await api.users.$get();
	if (process.env.NODE_ENV === "development")
		console.debug("API: getUsers", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getUser = async (api: API, userId: string) => {
	const response = await api.users[":userId"].$get({ param: { userId } });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getUser", response.status);
	if (response.status === 404) return null;
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const getNotifications = async (api: API) => {
	const response = await api.notifications.$get({ query: {} });
	if (process.env.NODE_ENV === "development")
		console.debug("API: getNotifications", response.status);
	const json = await response.json();
	return json.data;
};
export const deleteNotification = async (api: API, notificationId: string) => {
	const response = await api.notifications[":notificationId"].$delete({
		param: { notificationId },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: deleteNotification", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

export const clearNotifications = async (api: API) => {
	const response = await api.notifications.$delete();
	if (process.env.NODE_ENV === "development")
		console.debug("API: clearNotifications", response.status);
	const json = await response.json();
	return json.data;
};

export const requestVotingToken = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].request.$post({
		param: { electionId },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: requestVotingToken", response.status);
	if (response.status === 200) {
		const json = await response.json();
		return json.data.token;
	}
	throw await response
		.json()
		.catch(() => ({ message: "Failed to request voting token." }));
};

export const castBallot = async (
	api: API,
	electionId: string,
	token: string,
	votes: {
		positionId: number;
		candidateId: number;
		preference: number;
	}[],
) => {
	const response = await api.elections[":electionId"].cast.$post({
		param: { electionId },
		json: { token, votes },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: castBallot", response.status);
	return response;
};

export const verifyBallot = async (
	api: API,
	electionId: string,
	token: string,
) => {
	const response = await api.elections[":electionId"].verify.$get({
		param: { electionId },
		query: { token },
	});
	if (process.env.NODE_ENV === "development")
		console.debug("API: verifyBallot", response.status);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};
