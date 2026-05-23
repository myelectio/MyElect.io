import { redirect } from "next/navigation";
import { createEscalationRequest, getClubsAsMember } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { RequestAccessClientPage } from "./client-page";

const handleSubmit = async (formData: { clubId: string; reason: string }) => {
	"use server";

	await createEscalationRequest(await getServerApi(), formData.clubId, {
		reason: formData.reason,
	});
	redirect("/role-escalation");
};

export default async () => {
	const api = await getServerApi();
	const clubs = await getClubsAsMember(api);

	return (
		<div className="flex flex-col gap-y-8">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">
					Role escalation request
				</h1>
				<p className="text-sm text-muted-foreground">
					Submit a request to gain access to manage a club.
				</p>
			</div>
			<RequestAccessClientPage clubs={clubs} onSubmit={handleSubmit} />
		</div>
	);
};
