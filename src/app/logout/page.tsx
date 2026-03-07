import { redirect } from "next/navigation";
import { deleteSession } from "@/lib/session";
import { getSearchParam } from "@/lib/utils";

export default async function LogoutPage({
	searchParams,
}: PageProps<"/logout">) {
	const continueUrl = getSearchParam(await searchParams, "continue");
	await deleteSession();
	redirect(continueUrl ?? "/");
}
