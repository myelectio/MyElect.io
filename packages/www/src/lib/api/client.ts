import "client-only";

import { Configuration } from "@myelect.io/client";
import { cache } from "react";
import { getSession } from "../session";
import getApi from "./internal";

const getConfiguration = cache(async (accessToken: string) => {
	return new Configuration({
		accessToken,
		...(process.env.NODE_ENV !== "production" && {
			basePath: "http://localhost:3000/api",
		}),
	});
});

const getClientApi = async () => {
	const configuration = await getConfiguration((await getSession()) ?? "");
	return getApi(configuration);
};

export default getClientApi;
