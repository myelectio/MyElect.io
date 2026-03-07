import "server-only";

import { initializeServerApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { cookies } from "next/headers";
import firebaseConfig from "./config";

export async function getAuthenticatedAppForUser() {
	const authIdToken = (await cookies()).get("__session")?.value;
	const firebaseServerApp = initializeServerApp(
		firebaseConfig,
		authIdToken != null ? { authIdToken } : undefined,
	);

	const auth = getAuth(firebaseServerApp);
	await auth.authStateReady();

	return { firebaseServerApp, currentUser: auth.currentUser };
}
