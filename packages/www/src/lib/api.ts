import {
	ClubsApi,
	Configuration,
	ElectionsApi,
	SettingsApi,
} from "@myelect.io/client";
import { cache } from "react";
import { getSession } from "./session";

const getAuthenticatedApi = cache(async (accessToken: string) => {
	const config = new Configuration({
		accessToken,
		...(process.env.NODE_ENV !== "production" && {
			basePath: "http://localhost:3000/api",
		}),
	});

	return {
		clubs: new ClubsApi(config),
		elections: new ElectionsApi(config),
		settings: new SettingsApi(config),
	};
});

const getApi = async () => getAuthenticatedApi((await getSession()) ?? "");

export default getApi;
