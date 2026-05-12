import { redirect } from "next/navigation";
import { createEscalationRequest } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { RequestAccessClientPage } from "./client-page";
import RequestAccessLayout from "./layout-wrapper";

const handleSubmit = async (formData: { clubId: string; reason: string }) => {
	"use server";
	const api = await getServerApi();
	await createEscalationRequest(api, formData.clubId, {
		reason: formData.reason,
	});
	redirect("/role-escalation");
};

export default function RequestAccessPage() {
	return (
		<RequestAccessLayout>
			<RequestAccessClientPage onSubmit={handleSubmit} />
		</RequestAccessLayout>
	);
}
