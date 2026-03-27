import {
	ClubsApi,
	type Configuration,
	ElectionsApi,
	SettingsApi,
} from "@myelect.io/client";
import { cache } from "react";

const getApi = cache((config: Configuration) => ({
	clubs: new ClubsApi(config),
	elections: new ElectionsApi(config),
	settings: new SettingsApi(config),
}));

export default getApi;
