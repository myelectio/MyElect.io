import {
	ClubsApi,
	type Configuration,
	ElectionsApi,
	NotificationsApi,
	SettingsApi,
} from "@myelect.io/client";
import { cache } from "react";

const getApi = cache((config: Configuration) => ({
	clubs: new ClubsApi(config),
	elections: new ElectionsApi(config),
	notifications: new NotificationsApi(config),
	settings: new SettingsApi(config),
}));

export default getApi;
