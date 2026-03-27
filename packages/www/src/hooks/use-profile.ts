"use client";

import { useQuery } from "@tanstack/react-query";
import getApi from "@/lib/api/client";

export default function useProfile() {
	return useQuery({
		queryKey: ["profile"],
		queryFn: async () => {
			const api = await getApi();
			return await api.settings.getProfile();
		},
	});
}
