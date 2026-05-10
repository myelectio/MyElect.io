"use client";

import { useQuery } from "@tanstack/react-query";
import getClientApi from "@/lib/api/client";

const getClubs = async () => {
	const api = await getClientApi();
	const response = await api.clubs.$get();
	return await response.json();
};

export default () =>
	useQuery({
		queryKey: ["clubs"],
		queryFn: getClubs,
	});
