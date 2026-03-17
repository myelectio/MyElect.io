import "server-only";

import { initializeServerApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { cache } from "react";
import { getSession } from "../session";
import firebaseConfig from "./config";

const _getServerApp = cache((authIdToken: string | undefined) =>
	initializeServerApp(
		firebaseConfig,
		authIdToken !== undefined ? { authIdToken } : {},
	),
);

export async function getServerApp() {
	return _getServerApp(await getSession());
}

const _getServerAuth = cache(async (authIdToken: string | undefined) => {
	const firebaseServerApp = _getServerApp(authIdToken);

	const auth = getAuth(firebaseServerApp);
	await auth.authStateReady();

	return auth;
});

export async function getServerAuth() {
	return await _getServerAuth(await getSession());
}
