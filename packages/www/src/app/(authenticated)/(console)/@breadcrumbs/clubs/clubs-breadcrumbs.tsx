import Link from "next/link";
import type { PropsWithChildren } from "react";
import {
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default ({ children }: PropsWithChildren) => (
	<>
		<BreadcrumbItem>
			<BreadcrumbLink
				className="hidden md:block"
				render={<Link href="/clubs" />}
			>
				Clubs
			</BreadcrumbLink>
		</BreadcrumbItem>
		<BreadcrumbSeparator className="hidden md:block" />
		{children}
	</>
);
