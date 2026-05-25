import Link from "next/link";
import type { PropsWithChildren } from "react";
import {
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

type Props = PropsWithChildren<{
	electionId: string;
}>;

export default async ({ electionId, children }: Props) => {
	const election = await getElection(await getServerApi(), electionId);
	return (
		<>
			<BreadcrumbItem>
				<BreadcrumbLink
					className="hidden md:block"
					render={<Link href={`/elections/${electionId}`} />}
				>
					{election?.title ?? `#${electionId}`}
				</BreadcrumbLink>
			</BreadcrumbItem>
			<BreadcrumbSeparator className="hidden md:block" />
			{children}
		</>
	);
};
