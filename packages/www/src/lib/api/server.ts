import "server-only";

import { Configuration } from "@myelect.io/client";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cache } from "react";
import { getSession } from "../session";
import getApi from "./internal";

const getConfiguration = cache(async (accessToken: string) => {
	const { env } = await getCloudflareContext();
	return new Configuration({
		accessToken,
		fetchApi: env.API.fetch,
	});
});

const getServerApi = async () => {
	const configuration = await getConfiguration((await getSession()) ?? "");
	return getApi(configuration);
};

export default getServerApi;
