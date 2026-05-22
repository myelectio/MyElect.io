"use client";

import { onIdTokenChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase/client-app";
import { deleteSession, setSession } from "@/lib/session";

type Props = {
	initialIdToken?: string;
};

export default ({ initialIdToken }: Props) => {
	const [idToken, setIdToken] = useState(initialIdToken);
	useEffect(() => {
		return onIdTokenChanged(auth, async (user) => {
			setIdToken(await user?.getIdToken());
		});
	}, []);
	if (idToken) setSession(idToken);
	else deleteSession();

	return null;
};
