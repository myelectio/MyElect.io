import { redirect } from "next/navigation";
import getServerApi from "@/lib/api/server";
import { RequestAccessClientPage } from "./client-page";
import RequestAccessLayout from "./layout-wrapper";

const handleSubmit = async (formData: { clubId: string; reason: string }) => {
	"use server";
	const api = await getServerApi();
	const response = await api.clubs[":clubId"].escalations.$post({
		param: { clubId: formData.clubId },
		json: { reason: formData.reason },
	});
	console.log(response);
	redirect("/requests");
};

export default function RequestAccessPage() {
	return (
		<RequestAccessLayout>
			<RequestAccessClientPage onSubmit={handleSubmit} />
		</RequestAccessLayout>
	);
}
