export interface AccessibilitySettings {
	dyslexicFont: boolean;
	fontSize: number;
	reduceMotion: boolean;
	highContrast: boolean;
	cursorSize: boolean;
	lineSpacing: boolean;
	wordSpacing: boolean;
}

export const defaultSettings: AccessibilitySettings = {
	dyslexicFont: false,
	fontSize: 100,
	reduceMotion: false,
	highContrast: false,
	cursorSize: false,
	lineSpacing: false,
	wordSpacing: false,
};

export function applyAccessibilitySettings(settings: AccessibilitySettings) {
	const body = document.documentElement;

	// Dyslexic font
	body.classList.toggle("font-dyslexic", settings.dyslexicFont);

	// Font size via CSS variable
	body.style.setProperty("--a11y-font-size", `${settings.fontSize}%`);

	// Reduce motion
	body.classList.toggle("reduce-motion", settings.reduceMotion);

	// High contrast
	body.classList.toggle("high-contrast", settings.highContrast);

	// Cursor size
	body.classList.toggle("cursor-large", settings.cursorSize);

	// Line spacing
	body.classList.toggle("line-spacing", settings.lineSpacing);

	// Word spacing
	body.classList.toggle("word-spacing", settings.wordSpacing);
}
