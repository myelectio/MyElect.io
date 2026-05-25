import ClubsBreadcrumbs from "../clubs-breadcrumbs";

export default ({ children }: LayoutProps<"/clubs/[clubId]">) => (
	<ClubsBreadcrumbs>{children}</ClubsBreadcrumbs>
);
