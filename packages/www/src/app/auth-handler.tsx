"use client";

import { onIdTokenChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "@/lib/firebase/client-app";
import { deleteSession, setSession } from "@/lib/session";

const ALLOWED_DOMAINS = ["@monash.edu", "@student.monash.edu"];

const isAllowedEmail = (email: string | null) =>
	email !== null && ALLOWED_DOMAINS.some((d) => email.endsWith(d));

export default function AuthHandler({ initialUid }: { initialUid?: string }) {
	useEffect(() => {
		return onIdTokenChanged(auth, async (user) => {
			if (user) {
				if (!isAllowedEmail(user.email)) {
					await auth.signOut();
					location.href = "/login?error=unauthorized_domain";
					return;
				}
				const idToken = await user.getIdToken();
				await setSession(idToken);
			} else {
				await deleteSession();
			}
			if (initialUid !== user?.uid) location.reload();
		});
	}, [initialUid]);

	return null;
}
