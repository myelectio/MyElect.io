"use client";

import type { AccessibilitySettings } from "@myelect.io/client";
import { useQuery } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import {
	createContext,
	type PropsWithChildren,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import { applyAccessibilitySettings } from "@/lib/accessibility";

type AppendAccessibilityOverride = <K extends keyof AccessibilitySettings>(
	key: K,
	value: AccessibilitySettings[K],
) => void;

interface AccessibilityContextValue {
	settings: AccessibilitySettings;
	appendOverride: AppendAccessibilityOverride;
	clearOverride: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
	null,
);

type AccessibilityScriptProps = {
	settings: AccessibilitySettings;
};

const AccessibilityScript = ({ settings }: AccessibilityScriptProps) => (
	<script
		// biome-ignore lint/security/noDangerouslySetInnerHtml: synchronous inline init to avoid FOUC; runs on initial SSR HTML parse
		dangerouslySetInnerHTML={{
			__html: `(${applyAccessibilitySettings})(${JSON.stringify(settings)});`,
		}}
	/>
);

type AccessibilityProviderProps = PropsWithChildren<{
	fetchValue: () => Promise<AccessibilitySettings>;
	initialValue?: AccessibilitySettings;
}>;

export function AccessibilityProvider({
	fetchValue,
	initialValue,
	children,
}: AccessibilityProviderProps) {
	const { data } = useQuery({
		queryKey: ["accessibility-settings"],
		queryFn: fetchValue,
		...(initialValue && { initialData: initialValue }),
	});
	const settings: AccessibilitySettings = data ?? {
		fontFamily: "DEFAULT",
		fontSize: 1,
		highContrast: false,
		lineSpacing: "DEFAULT",
		pointerSize: "DEFAULT",
		reduceMotion: false,
		wordSpacing: "DEFAULT",
	};
	const [override, setOverride] = useState<Partial<AccessibilitySettings>>({});
	const appendOverride = useCallback<AppendAccessibilityOverride>(
		(key, value) => setOverride((prev) => ({ ...prev, [key]: value })),
		[],
	);
	const clearOverride = useCallback(() => setOverride({}), []);
	const settingsWithOverride = useMemo(
		() => ({ ...settings, ...override }),
		[settings, override],
	);
	useEffect(
		() => applyAccessibilitySettings(settingsWithOverride),
		[settingsWithOverride],
	);

	const value = useMemo(
		() => ({
			settings: settingsWithOverride,
			appendOverride,
			clearOverride,
		}),
		[appendOverride, clearOverride, settingsWithOverride],
	);

	return (
		<AccessibilityContext.Provider value={value}>
			<MotionConfig
				reducedMotion={settingsWithOverride.reduceMotion ? "always" : "never"}
			>
				{children}
			</MotionConfig>
			<AccessibilityScript settings={settingsWithOverride} />
		</AccessibilityContext.Provider>
	);
}

export function useAccessibility() {
	const context = useContext(AccessibilityContext);
	if (!context)
		throw new Error(
			"useAccessibility must be used within AccessibilityProvider",
		);

	const { clearOverride, ...accessibility } = context;
	useEffect(() => () => clearOverride(), [clearOverride]);
	return accessibility;
}
