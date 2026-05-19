"use server";

import getApi from "@/lib/api/server";

export async function addMembership(
	clubId: number,
	studentId: number,
	role: "MEMBER" | "ADMIN",
) {
	const api = await getApi();
	await api.clubs.addClubMembership({
		clubId,
		addClubMembershipRequest: { studentId, role },
	});
}
