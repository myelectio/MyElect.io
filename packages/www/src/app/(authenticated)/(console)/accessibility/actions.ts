"use server";

import type { AccessibilitySettings } from "@myelect.io/client";
import { updateAccessibilitySettings } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export const updateAccessibilitySettingsAction = async (
	accessibilitySettings: Partial<AccessibilitySettings>,
) =>
	void (await updateAccessibilitySettings(
		await getServerApi(),
		accessibilitySettings,
	));
