"use client";

import { onIdTokenChanged } from "firebase/auth";
import { useEffect, useRef } from "react";
import { auth } from "@/lib/firebase/client-app";

type Props = {
	initialIdToken?: string;
	onIdTokenChange: (idToken: string | null) => void;
};

export default ({ initialIdToken, onIdTokenChange }: Props) => {
	const idTokenRef = useRef(initialIdToken ?? null);
	useEffect(() => {
		return onIdTokenChanged(auth, async (user) => {
			const newIdToken = user?.email?.match(/@(?:student\.)?monash\.edu$/)
				? ((await user?.getIdToken()) ?? null)
				: null;
			if (newIdToken === idTokenRef.current) return;
			onIdTokenChange(newIdToken);
			idTokenRef.current = newIdToken;
		});
	}, [onIdTokenChange]);

	return null;
};
