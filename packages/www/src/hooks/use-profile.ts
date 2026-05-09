"use client";

import { useQuery } from "@tanstack/react-query";
import getClientApi from "@/lib/api/client";
import { auth } from "@/lib/firebase/client-app";

const getProfile = async () => {
	const api = await getClientApi();
	return await api.settings.profile.$get().then((response) => response.json());
};

const getAvatar = async () => {
	await auth.authStateReady();
	return auth.currentUser?.photoURL ?? undefined;
};

export default function useProfile() {
	return useQuery({
		queryKey: ["profile"],
		queryFn: async () => {
			const [profile, avatar] = await Promise.all([getProfile(), getAvatar()]);

			return {
				...profile,
				avatar,
			};
		},
	});
}
