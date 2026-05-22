"use server";

import { getAccessibilitySettings } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const fetchAccessibilitySettings = async () =>
	await getAccessibilitySettings(await getServerApi());
