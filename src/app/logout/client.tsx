"use client";

import { useEffect } from "react";
import { auth } from "@/lib/firebase/client-app";

export default function ClientLogout() {
	useEffect(() => {
		(async () => {
			await auth.authStateReady();
			await auth.signOut();
		})();
	}, []);

	return null;
}
