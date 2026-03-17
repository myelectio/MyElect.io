"use client";

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";
import {
	type AccessibilitySettings,
	applyAccessibilitySettings,
	defaultSettings,
} from "@/lib/accessibility";

interface AccessibilityContextValue {
	settings: AccessibilitySettings;
	updateSetting: <K extends keyof AccessibilitySettings>(
		key: K,
		value: AccessibilitySettings[K],
	) => void;
	saveSettings: () => Promise<void>;
	isSaving: boolean;
	isDirty: boolean;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
	null,
);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
	const [settings, setSettings] =
		useState<AccessibilitySettings>(defaultSettings);
	const [savedSettings, setSavedSettings] =
		useState<AccessibilitySettings>(defaultSettings);
	const [isSaving, setIsSaving] = useState(false);

	// Fetch from API on mount
	useEffect(() => {
		async function fetchSettings() {
			try {
				const res = await fetch("/api/accessibility");
				if (res.ok) {
					const data = await res.json();
					setSettings(data);
					setSavedSettings(data);
					applyAccessibilitySettings(data);
				}
			} catch {
				// Fall back to defaults silently
			}
		}
		fetchSettings();
	}, []);

	// Apply instantly whenever settings change
	useEffect(() => {
		applyAccessibilitySettings(settings);
	}, [settings]);

	const updateSetting = useCallback(
		<K extends keyof AccessibilitySettings>(
			key: K,
			value: AccessibilitySettings[K],
		) => {
			setSettings((prev) => ({ ...prev, [key]: value }));
		},
		[],
	);

	const saveSettings = useCallback(async () => {
		setIsSaving(true);
		try {
			await fetch("/api/accessibility", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(settings),
			});
			setSavedSettings(settings);
		} finally {
			setIsSaving(false);
		}
	}, [settings]);

	const isDirty = JSON.stringify(settings) !== JSON.stringify(savedSettings);

	return (
		<AccessibilityContext.Provider
			value={{ settings, updateSetting, saveSettings, isSaving, isDirty }}
		>
			{children}
		</AccessibilityContext.Provider>
	);
}

export function useAccessibility() {
	const ctx = useContext(AccessibilityContext);
	if (!ctx)
		throw new Error(
			"useAccessibility must be used within AccessibilityProvider",
		);
	return ctx;
}
