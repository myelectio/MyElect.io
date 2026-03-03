import "server-only";

import { initializeServerApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { cookies } from "next/headers";
import firebaseConfig from "./config";

export async function getAuthenticatedAppForUser() {
	const firebaseServerApp = initializeServerApp(firebaseConfig, {
		authIdToken: (await cookies()).get("__session")?.value,
	});

	const auth = getAuth(firebaseServerApp);
	await auth.authStateReady();

	return { firebaseServerApp, currentUser: auth.currentUser };
}
