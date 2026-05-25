import { Breadcrumb, BreadcrumbList } from "@/components/ui/breadcrumb";

export default ({ children }: LayoutProps<"/">) => (
	<Breadcrumb>
		<BreadcrumbList>{children}</BreadcrumbList>
	</Breadcrumb>
);
