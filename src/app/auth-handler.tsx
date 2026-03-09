"use client";

import { onIdTokenChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "@/lib/firebase/client-app";
import { deleteSession, setSession } from "@/lib/session";

export default function AuthHandler({ initialUid }: { initialUid?: string }) {
	useEffect(() => {
		return onIdTokenChanged(auth, async (user) => {
			if (user) {
				const idToken = await user.getIdToken();
				await setSession(idToken);
			} else {
				await deleteSession();
			}
			if (initialUid === user?.uid) {
				return;
			}
			window.location.reload();
		});
	}, [initialUid]);

	return null;
}
