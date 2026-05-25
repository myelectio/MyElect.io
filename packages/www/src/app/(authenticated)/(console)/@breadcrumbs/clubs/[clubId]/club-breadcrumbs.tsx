import Link from "next/link";
import type { PropsWithChildren } from "react";
import {
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getClub } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

type Props = PropsWithChildren<{
	clubId: string;
}>;

export default async ({ clubId, children }: Props) => {
	const club = await getClub(await getServerApi(), clubId);
	return (
		<>
			<BreadcrumbItem>
				<BreadcrumbLink>{club?.name ?? `#${clubId}`}</BreadcrumbLink>
			</BreadcrumbItem>
			<BreadcrumbItem>
				<BreadcrumbLink
					className="hidden md:block"
					render={<Link href={`/clubs/${clubId}`} />}
				>
					{club?.name ?? `#${clubId}`}
				</BreadcrumbLink>
			</BreadcrumbItem>
			<BreadcrumbSeparator className="hidden md:block" />
			{children}
		</>
	);
};
