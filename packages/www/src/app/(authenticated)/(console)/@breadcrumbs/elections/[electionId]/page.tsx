import { BreadcrumbItem, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const dynamic = "force-dynamic";

export default async ({ params }: PageProps<"/elections/[electionId]">) => {
	const { electionId } = await params;
	const election = await getElection(await getServerApi(), electionId);
	return (
		<BreadcrumbItem>
			<BreadcrumbPage>{election?.title ?? `#${electionId}`}</BreadcrumbPage>
		</BreadcrumbItem>
	);
};
