import { AccessibilityProvider } from "@/components/accessibility-provider";
import { ClientRedirect } from "@/components/client-redirect";
import { getAccessibilitySettings } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { getServerAuth } from "@/lib/firebase/server-app";
import { fetchAccessibilitySettings } from "./actions";

export default async function AuthenticatedLayout({
	children,
}: LayoutProps<"/">) {
	const { currentUser } = await getServerAuth();
	if (!(await currentUser?.getIdToken().catch(() => undefined)))
		return <ClientRedirect to="/login" />;

	const accessibilitySettings = await getAccessibilitySettings(
		await getServerApi(),
	);

	return (
		<AccessibilityProvider
			fetchValue={fetchAccessibilitySettings}
			initialValue={accessibilitySettings}
		>
			{children}
		</AccessibilityProvider>
	);
}
