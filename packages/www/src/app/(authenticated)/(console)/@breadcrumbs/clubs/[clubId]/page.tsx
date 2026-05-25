import { BreadcrumbItem, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { getClub } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const dynamic = "force-dynamic";

export default async ({ params }: PageProps<"/clubs/[clubId]">) => {
	const { clubId } = await params;
	const club = await getClub(await getServerApi(), clubId);
	return (
		<BreadcrumbItem>
			<BreadcrumbPage>{club?.name ?? `#${clubId}`}</BreadcrumbPage>
		</BreadcrumbItem>
	);
};
