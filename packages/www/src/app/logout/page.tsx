import { redirect } from "next/navigation";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getSearchParam } from "@/lib/utils";
import LogoutPage from "./client-page";

export const dynamic = "force-dynamic";

export default async ({ searchParams }: PageProps<"/logout">) => {
	const { currentUser } = await getServerAuth();
	if (!currentUser) {
		const continueUrl = getSearchParam(await searchParams, "continue");
		redirect(continueUrl ?? "/");
	}

	return <LogoutPage />;
};
