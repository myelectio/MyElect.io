import ElectionsBreadcrumbs from "../elections-breadcrumbs";

export default ({ children }: LayoutProps<"/elections/[electionId]">) => (
	<ElectionsBreadcrumbs>{children}</ElectionsBreadcrumbs>
);
