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

export const getClubMembers = (api: API, clubId: string) =>
	api.clubs[":clubId"].members
		.$get({ param: { clubId } })
		.then((response) =>
			response.status === 200 ? response.json() : notFound(),
		)
		.then((json) => json.data);

export const requestVotingToken = (api: API, electionId: string) =>
	api.elections[":electionId"].request
		.$post({ param: { electionId } })
		.then((response) =>
			response.status === 200
				? response.json()
				: Promise.reject(response.status),
		)
		.then((json) => json.data.token);

export const castBallot = (
	api: API,
	electionId: string,
	token: string,
	votes: {
		ballotId: number;
		positionId: number;
		candidateId: number;
		preference: number;
	}[],
) =>
	api.elections[":electionId"].cast.$post({
		param: { electionId },
		json: { token, votes },
	});
