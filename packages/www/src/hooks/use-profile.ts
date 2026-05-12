"use client";

import { useQuery } from "@tanstack/react-query";
import getClientApi from "@/lib/api/client";
import { getProfile } from "@/lib/api/endpoints";
import { auth } from "@/lib/firebase/client-app";

const fetchProfile = async () => {
	const api = await getClientApi();
	return await getProfile(api);
};

const getAvatar = async () => {
	await auth.authStateReady();
	return auth.currentUser?.photoURL ?? undefined;
};

export default function useProfile() {
	return useQuery({
		queryKey: ["profile"],
		queryFn: async () => {
			const [profile, avatar] = await Promise.all([
				fetchProfile(),
				getAvatar(),
			]);

			return {
				...profile,
				avatar,
			};
		},
	});
}
