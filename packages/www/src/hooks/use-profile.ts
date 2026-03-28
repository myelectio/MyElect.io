"use client";

import { useQuery } from "@tanstack/react-query";
import getClientApi from "@/lib/api/client";

export default function useProfile() {
	return useQuery({
		queryKey: ["profile"],
		queryFn: async () => {
			const api = await getClientApi();
			return await api.settings.getProfile();
		},
	});
}
