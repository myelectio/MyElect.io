"use server";

import type { Club } from "@myelect.io/client";
import {
	deleteClubMembership,
	demoteClubAdmin,
	promoteClubAdmin,
	updateClub,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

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
