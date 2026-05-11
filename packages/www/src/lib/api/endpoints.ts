import { notFound } from "next/navigation";
import type getApi from "./internal";

type API = ReturnType<typeof getApi>;

export const getClubs = (api: API) =>
	api.clubs
		.$get()
		.then((response) => response.json())
		.then((json) => json.data);

export const getClub = (api: API, clubId: string) =>
	api.clubs[":clubId"]
		.$get({ param: { clubId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const getClubAdmins = (api: API, clubId: string) =>
	api.clubs[":clubId"].members
		.$get({ param: { clubId } })
		.then((response) => response.json())
		.then(({ data }) => data.filter((member) => member.role === "ADMIN"));

export const getClubMembers = (api: API, clubId: string) =>
	api.clubs[":clubId"].members
		.$get({ param: { clubId } })
		.then((response) => response.json())
		.then(({ data }) => data.filter((member) => member.role === "MEMBER"));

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

export const deleteClubMembership = (
	api: API,
	clubId: string,
	userId: string,
) =>
	api.clubs[":clubId"].members[":userId"]
		.$delete({ param: { clubId, userId } })
		.then((response) =>
			response.status === 200 ? response.json() : Promise.reject(response),
		);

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

export const getElection = (api: API, electionId: string) =>
	api.elections[":electionId"]
		.$get({ param: { electionId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const getProfile = (api: API) =>
	api.settings.profile
		.$get()
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		);

export const getEscalationRequests = (api: API) =>
	api["escalation-requests"]
		.$get({ query: { status: "PENDING" } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const getUsers = (api: API) =>
	api.users
		.$get()
		.then((response) => response.json())
		.then((json) => json.data);

export const getNotifications = (api: API) =>
	api.notifications
		.$get({ query: {} })
		.then((response) => response.json())
		.then((json) => json.data);
