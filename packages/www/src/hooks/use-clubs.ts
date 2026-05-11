"use client";

import { useQuery } from "@tanstack/react-query";
import getClientApi from "@/lib/api/client";
import { getClubs } from "@/lib/api/endpoints";

const queryFn = () => getClientApi().then(getClubs);

export default () =>
	useQuery({
		queryKey: ["clubs"],
		queryFn,
	});
