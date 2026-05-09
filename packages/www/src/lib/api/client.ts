import "client-only";

import { cache } from "react";
import { getSession } from "../session";
import getApi from "./internal";

const getConfiguration = cache(async (accessToken: string) =>
	getApi(
		process.env.NODE_ENV !== "production"
			? "http://localhost:3000/api"
			: "https://api.myelectio.workers.dev/",
		{
			headers: {
				Authorization: `Bearer ${accessToken}`,
			},
		},
	),
);

const getClientApi = async () =>
	await getConfiguration((await getSession()) ?? "");

export default getClientApi;
