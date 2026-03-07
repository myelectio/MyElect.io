import { redirect } from "next/navigation";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getSearchParam } from "@/lib/utils";
import ClientLogout from "./client";

export default async function LogoutPage({
	searchParams,
}: PageProps<"/logout">) {
	const { currentUser } = await getServerAuth();
	if (!currentUser) {
		const continueUrl = getSearchParam(await searchParams, "continue");
		redirect(continueUrl ?? "/");
	}

	return (
		<>
			<ClientLogout />
			Signing out...
		</>
	);
}
