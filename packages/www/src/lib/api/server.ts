import "server-only";

import { Configuration } from "@myelect.io/client";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cache } from "react";
import { getSession } from "../session";
import getApi from "./internal";

const getConfiguration = cache(async (accessToken: string) => {
	const { env } = await getCloudflareContext({ async: true });
	return new Configuration({
		accessToken,
		...(process.env.NODE_ENV === "production" && {
			fetchApi: env.API.fetch.bind(env.API),
		}),
	});
});

const getServerApi = async () => {
	const configuration = await getConfiguration((await getSession()) ?? "");
	return getApi(configuration);
};

export default getServerApi;
