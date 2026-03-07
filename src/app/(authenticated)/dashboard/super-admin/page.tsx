import { redirect } from "next/navigation";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getUserRoles, isSuperAdmin } from "@/lib/roles";

export default async function SuperAdminPage() {
	const { currentUser } = await getServerAuth();
	if (!currentUser) throw new Error();

	const roles = await getUserRoles(currentUser.uid);

	if (!isSuperAdmin(roles)) redirect("/unauthorized");

	return <div>Super Admin Dashboard</div>;
}
