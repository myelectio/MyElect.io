"use server";

import type { Club } from "@myelect.io/client";
import {
	deleteClubMembership,
	demoteClubAdmin,
	getClub,
	getClubElections,
	getClubMemberships,
	promoteClubAdmin,
	updateClub,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const getClubAction = async (clubId: Club["id"]) => {
	const api = await getServerApi();
	try {
		const club = await getClub(api, `${clubId}`);
		if (!club) throw new Error("Club not found.");
		return club;
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
};

export const getClubElectionsAction = async (clubId: Club["id"]) => {
	const api = await getServerApi();
	try {
		const club = await getClubElections(api, `${clubId}`);
		return club;
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
};

export const getClubMembershipsAction = async (clubId: Club["id"]) => {
	const api = await getServerApi();
	try {
		const club = await getClubMemberships(api, `${clubId}`);
		return club;
	} catch (error) {
		if (error instanceof Error) throw { message: error.message };
		throw error;
	}
};

export const updateClubStatusAction = async (
	clubId: Club["id"],
	status: Club["status"],
) => {
	const api = await getServerApi();
	await updateClub(api, `${clubId}`, { status });
};

export const promoteClubAdminAction = async (
	clubId: Club["id"],
	userId: number,
) => {
	const api = await getServerApi();
	await promoteClubAdmin(api, `${clubId}`, `${userId}`);
};

export const demoteClubAdminAction = async (
	clubId: Club["id"],
	userId: number,
) => {
	const api = await getServerApi();
	await demoteClubAdmin(api, `${clubId}`, `${userId}`);
};

export const deleteClubMemberAction = async (
	clubId: Club["id"],
	userId: number,
) => {
	const api = await getServerApi();
	await deleteClubMembership(api, `${clubId}`, `${userId}`);
};
