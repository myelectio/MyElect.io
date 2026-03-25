"use client";

import { use, useState } from "react";
import { auth } from "@/lib/firebase/client-app";

export default function ClientLogout() {
	const [promise] = useState(async () => {
		await auth.authStateReady();
		await auth.signOut();
	});
	use(promise);

	return null;
}
