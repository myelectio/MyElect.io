import { ClientRedirect } from "@/components/client-redirect";
import { getServerAuth } from "@/lib/firebase/server-app";

export default async function AuthenticatedLayout({
	children,
}: LayoutProps<"/">) {
	const { currentUser } = await getServerAuth();

	if (!currentUser) {
		return <ClientRedirect to="/login" />;
	}

	return children;
}
