"use client";

import { useQuery } from "@tanstack/react-query";
import { auth } from "@/lib/firebase/client-app";

const fetchAvatar = async () => {
	await auth.authStateReady();
	return auth.currentUser?.photoURL ?? undefined;
};

export default () =>
	useQuery({
		queryKey: ["avatar"],
		queryFn: async () => await fetchAvatar(),
	});
