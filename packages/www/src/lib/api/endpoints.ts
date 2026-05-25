import { notFound } from "next/navigation";
import { cache } from "react";
import type getApi from "./internal";

export type API = ReturnType<typeof getApi>;

export const getClubs = cache(async (api: API) => {
	const response = await api.clubs.$get({ query: {} });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getClubs",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const getClubsAsAdmin = cache(async (api: API) => {
	const response = await api.clubs.$get({ query: { as: "ADMIN" } });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getClubsAsAdmin",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const getClubsAsMember = cache(async (api: API) => {
	const response = await api.clubs.$get({ query: { as: "MEMBER" } });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getClubsAsMember",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const getClub = cache(async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].$get({ param: { clubId } });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getClub",
			response.status,
			await response.clone().text(),
		);
	if (response.status === 404) return null;
	const json = await response.json();
	return json.data;
});

export const updateClub = cache(
	async (
		api: API,
		clubId: string,
		clubUpdate: Parameters<API["clubs"][":clubId"]["$patch"]>[0]["json"],
	) => {
		const response = await api.clubs[":clubId"].$patch({
			param: { clubId },
			json: clubUpdate,
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updateClub",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const getClubMemberships = cache(async (api: API, clubId: string) => {
	const response = await api.clubs[":clubId"].members.$get({
		param: { clubId },
	});
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getClubMemberships",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const getClubAdmins = cache(async (api: API, clubId: string) => {
	const memberships = await getClubMemberships(api, clubId);
	return memberships.filter((membership) => membership.role === "ADMIN");
});

export const getClubMembers = cache(async (api: API, clubId: string) => {
	const memberships = await getClubMemberships(api, clubId);
	return memberships.filter((membership) => membership.role === "MEMBER");
});

export const getClubMembership = cache(
	async (api: API, clubId: string, userId: string) => {
		const response = await api.clubs[":clubId"].members[":userId"].$get({
			param: { clubId, userId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: getClubMembership",
				response.status,
				await response.clone().text(),
			);
		if (response.status === 404) return null;
		const json = await response.json();
		return json.data;
	},
);

export const getMyClubMembership = cache(async (api: API, clubId: string) => {
	const { id: userId } = await getProfile(api);
	const membership = await getClubMembership(api, clubId, `${userId}`);
	return membership;
});

export const isClubAdminOf = cache(async (api: API, clubId: string) => {
	const membership = await getMyClubMembership(api, clubId);
	if (!membership) return false;
	return membership.role === "ADMIN";
});

export const addClubMembership = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: addClubMembership",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const promoteClubAdmin = cache(
	async (api: API, clubId: string, userId: string) => {
		const response = await api.clubs[":clubId"].members[":userId"].$patch({
			param: { clubId, userId },
			json: { role: "ADMIN" },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: promoteClubAdmin",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const demoteClubAdmin = cache(
	async (api: API, clubId: string, userId: string) => {
		const response = await api.clubs[":clubId"].members[":userId"].$patch({
			param: { clubId, userId },
			json: { role: "MEMBER" },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: demoteClubAdmin",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const updateClubMembership = cache(
	async (
		api: API,
		clubId: string,
		userId: string,
		role: "MEMBER" | "ADMIN",
	) => {
		const response = await api.clubs[":clubId"].members[":userId"].$patch({
			param: { clubId, userId },
			json: { role },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updateClubMembership",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const deleteClubMembership = cache(
	async (api: API, clubId: string, userId: string) => {
		const response = await api.clubs[":clubId"].members[":userId"].$delete({
			param: { clubId, userId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: deleteClubMembership",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const getClubElections = cache(async (api: API, clubId: string) => {
	const response = await api.elections.$get({ query: { clubId } });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getClubElections",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

//#region Elections
export const getElections = cache(async (api: API) => {
	const response = await api.elections.$get({ query: {} });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getElections",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const getElection = cache(async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].$get({
		param: { electionId },
	});
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getElection",
			response.status,
			await response.clone().text(),
		);
	if (response.status === 404) return null;
	const json = await response.json();
	return json.data;
});

export const createElection = cache(
	async (
		api: API,
		electionInit: Parameters<API["elections"]["$post"]>[0]["json"],
	) => {
		const response = await api.elections.$post({ json: electionInit });
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: createElection",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const updateElection = cache(
	async (
		api: API,
		electionId: string,
		data: Parameters<API["elections"][":electionId"]["$patch"]>[0]["json"],
	) => {
		const response = await api.elections[":electionId"].$patch({
			param: { electionId },
			json: data,
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updateElection",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const deleteElection = async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].$delete({
		param: { electionId },
	});

	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: deleteElection",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
};

//#endregion

export const getProfile = cache(async (api: API) => {
	const response = await api.settings.profile.$get();
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getProfile",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const getEscalationRequests = cache(async (api: API) => {
	const response = await api["escalation-requests"].$get({
		query: { status: "PENDING" },
	});
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getEscalationRequests",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const createEscalationRequest = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: createEscalationRequest",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const updateEscalationRequest = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updateEscalationRequest",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const deleteEscalationRequest = cache(
	async (api: API, escalationRequestId: string) => {
		const response = await api["escalation-requests"][
			":escalationRequestId"
		].$delete({
			param: { escalationRequestId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: deleteEscalationRequest",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

//#region Election Positions
export const getPositions = cache(async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].positions.$get({
		param: { electionId },
	});
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getPositions",
			response.status,
			await response.clone().text(),
		);
	if (response.status === 404) notFound();
	const json = await response.json();
	return json.data;
});

export const getPosition = cache(
	async (api: API, electionId: string, positionId: string) => {
		const response = await api.elections[":electionId"].positions[
			":positionId"
		].$get({
			param: { electionId, positionId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: getPosition",
				response.status,
				await response.clone().text(),
			);
		if (response.status === 404) return null;
		const json = await response.json();
		return json.data;
	},
);

export const createPosition = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: createPosition",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const updatePosition = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updatePosition",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const deletePosition = cache(
	async (api: API, electionId: string, positionId: string) => {
		const response = await api.elections[":electionId"].positions[
			":positionId"
		].$delete({ param: { electionId, positionId } });
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: deletePosition",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);
//#endregion

//#region Election Candidates
export const getCandidates = cache(
	async (api: API, electionId: string, positionId: string) => {
		const response = await api.elections[":electionId"].positions[
			":positionId"
		].candidates.$get({ param: { electionId, positionId } });
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: getCandidates",
				response.status,
				await response.clone().text(),
			);
		if (response.status === 404) notFound();
		const json = await response.json();
		return json.data;
	},
);

export const getCandidate = cache(
	async (api: API, electionId: string, positionId: string, userId: string) => {
		const response = await api.elections[":electionId"].positions[
			":positionId"
		].candidates[":userId"].$get({ param: { electionId, positionId, userId } });
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: getCandidate",
				response.status,
				await response.clone().text(),
			);
		if (response.status === 404) return null;
		const json = await response.json();
		return json.data;
	},
);

export const createCandidate = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: createCandidate",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const updateCandidate = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updateCandidate",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const deleteCandidate = cache(
	async (api: API, electionId: string, positionId: string, userId: string) => {
		const response = await api.elections[":electionId"].positions[
			":positionId"
		].candidates[":userId"].$delete({
			param: { electionId, positionId, userId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: deleteCandidate",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);
//#endregion

export const getElectionDemographics = cache(
	async (api: API, electionId: string) => {
		const response = await api.elections[":electionId"].demographics.$get({
			param: { electionId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: getElectionDemographics",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const getElectionTimelineStatistics = cache(
	async (
		api: API,
		electionId: string,
		query: Parameters<
			API["elections"][":electionId"]["statistics"]["timeline"]["$get"]
		>[0]["query"] = {},
	) => {
		const response = await api.elections[
			":electionId"
		].statistics.timeline.$get({
			param: { electionId },
			query,
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: getElectionTimelineStatistics",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const getAccessibilitySettings = cache(async (api: API) => {
	const response = await api.settings.accessibility.$get();
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getAccessibilitySettings",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const updateAccessibilitySettings = cache(
	async (
		api: API,
		accessibilitySettingsUpdate: Parameters<
			API["settings"]["accessibility"]["$patch"]
		>[0]["json"],
	) => {
		const response = await api.settings.accessibility.$patch({
			json: accessibilitySettingsUpdate,
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: updateAccessibilitySettings",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		return json.data;
	},
);

export const getUsers = cache(async (api: API) => {
	const response = await api.users.$get();
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getUsers",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
});

export const getUser = cache(async (api: API, userId: string) => {
	const response = await api.users[":userId"].$get({ param: { userId } });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getUser",
			response.status,
			await response.clone().text(),
		);
	if (response.status === 404) return null;
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
});

export const getNotifications = cache(async (api: API) => {
	const response = await api.notifications.$get({ query: {} });
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getNotifications",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});
export const deleteNotification = cache(
	async (api: API, notificationId: string) => {
		const response = await api.notifications[":notificationId"].$delete({
			param: { notificationId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: deleteNotification",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const clearNotifications = cache(async (api: API) => {
	const response = await api.notifications.$delete();
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: clearNotifications",
			response.status,
			await response.clone().text(),
		);
	const json = await response.json();
	return json.data;
});

export const requestVotingToken = cache(
	async (api: API, electionId: string) => {
		const response = await api.elections[":electionId"].request.$post({
			param: { electionId },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: requestVotingToken",
				response.status,
				await response.clone().text(),
			);
		if (response.status === 200) {
			const json = await response.json();
			return json.data.token;
		}
		throw await response
			.json()
			.catch(() => ({ message: "Failed to request voting token." }));
	},
);

export const castBallot = cache(
	async (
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
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: castBallot",
				response.status,
				await response.clone().text(),
			);
		return response;
	},
);

export const verifyBallot = cache(
	async (api: API, electionId: string, token: string) => {
		const response = await api.elections[":electionId"].verify.$get({
			param: { electionId },
			query: { token },
		});
		if (process.env.NODE_ENV === "development" && !response.ok)
			console.error(
				"API: verifyBallot",
				response.status,
				await response.clone().text(),
			);
		const json = await response.json();
		if (!json.success) throw new Error(json.error.message, { cause: response });
		return json.data;
	},
);

export const getResults = cache(async (api: API, electionId: string) => {
	const response = await api.elections[":electionId"].results.$get({
		param: { electionId },
	});
	if (process.env.NODE_ENV === "development" && !response.ok)
		console.error(
			"API: getResults",
			response.status,
			await response.clone().text(),
		);
	if (response.status === 202) return null;
	const json = await response.json();
	if (!json.success) throw new Error(json.error.message, { cause: response });
	return json.data;
});
