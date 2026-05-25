import { redirect } from "next/navigation";
import { getPositions } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const dynamic = "force-dynamic";

export default async function Page({
	params,
}: PageProps<"/elections/[electionId]/cast">) {
	const { electionId } = await params;
	const api = await getServerApi();
	const positions = await getPositions(api, electionId);
	const firstPosition = positions[0];
	if (!firstPosition) throw new Error();
	redirect(`/elections/${electionId}/cast/positions/${firstPosition.id}`);
}
