import { cookies } from "next/headers";
import type { PropsWithChildren } from "react";
import { adminAuth } from "@/lib/firebase-admin";
import { ClientRedirect } from "@/components/client-redirect";

async function getSessionStatus(): Promise<"valid" | "missing" | "invalid"> {
	const cookieStore = await cookies();
	const session = cookieStore.get("session")?.value;

	if (!session) return "missing";

	try {
		await adminAuth.verifySessionCookie(session, true);
		return "valid";
	} catch {
		return "invalid";
	}
}

export default async function AuthenticatedLayout({
	children,
}: PropsWithChildren) {
	const status = await getSessionStatus();

	if (status !== "valid") {
		return <ClientRedirect to="/login" />;
	}

	return children;
}
