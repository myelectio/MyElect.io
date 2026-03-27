"use client";

import { initializeUI } from "@firebase-oss/ui-core";
import { FirebaseUIProvider } from "@firebase-oss/ui-react";
import { provider } from "@/lib/firebase/auth";
import { firebaseApp } from "@/lib/firebase/client-app";
import { GoogleSignInButton } from "./google-sign-in-button";

const ui = initializeUI({
	app: firebaseApp,
});

export default function LoginButton() {
	return (
		<FirebaseUIProvider ui={ui}>
			<GoogleSignInButton provider={provider} />
		</FirebaseUIProvider>
	);
}
