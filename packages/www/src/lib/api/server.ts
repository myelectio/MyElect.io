import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cache } from "react";
import { getSession } from "../session";
import getApi from "./internal";

const getConfiguration = cache(async (accessToken: string) => {
	const { env } = await getCloudflareContext({ async: true });
	return getApi("https://api.myelectio.workers.dev/", {
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
		...(process.env.NODE_ENV === "production" && {
			fetch: env.API.fetch.bind(env.API),
		}),
	});
});

const getServerApi = async () =>
	await getConfiguration((await getSession()) ?? "");

export default getServerApi;
