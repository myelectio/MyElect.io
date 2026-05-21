import type { AccessibilitySettings } from "@myelect.io/client";
import type { CSSProperties } from "react";

const CLASS_NAME_FONT_FAMILY_OPENDYSLEXIC = "font-dyslexic";
const CLASS_NAME_REDUCE_MOTION = "reduce-motion";
const CLASS_NAME_HIGH_CONTRAST = "high-contrast";
const CLASS_NAME_POINTER_SIZE_LARGE = "cursor-large";
const CLASS_NAME_LINE_SPACING_LARGE = "line-spacing";
const CLASS_NAME_WORD_SPACING_LARGE = "word-spacing";

export const accessibilityClasses = (settings: AccessibilitySettings) => {
	const classList = [];
	if (settings.fontFamily === "OPENDYSLEXIC")
		classList.push(CLASS_NAME_FONT_FAMILY_OPENDYSLEXIC);
	if (settings.reduceMotion) classList.push(CLASS_NAME_REDUCE_MOTION);
	if (settings.highContrast) classList.push(CLASS_NAME_HIGH_CONTRAST);
	if (settings.pointerSize === "LARGE")
		classList.push(CLASS_NAME_POINTER_SIZE_LARGE);
	if (settings.lineSpacing === "LARGE")
		classList.push(CLASS_NAME_LINE_SPACING_LARGE);
	if (settings.wordSpacing === "LARGE")
		classList.push(CLASS_NAME_WORD_SPACING_LARGE);
	return classList;
};

export const accessibilityStyles = (settings: AccessibilitySettings) =>
	({
		"--a11y-font-size": `${settings.fontSize * 100}%`,
	}) as CSSProperties;

export function applyAccessibilitySettings(settings: AccessibilitySettings) {
	// Dyslexic font
	document.body.classList.toggle(
		"font-dyslexic",
		settings.fontFamily === "OPENDYSLEXIC",
	);

	// Font size via CSS variable
	document.documentElement.style.setProperty(
		"--a11y-font-size",
		`${settings.fontSize * 100}%`,
	);

	// Reduce motion
	document.body.classList.toggle("reduce-motion", settings.reduceMotion);

	// High contrast
	document.body.classList.toggle("high-contrast", settings.highContrast);

	// Cursor size
	document.body.classList.toggle(
		"cursor-large",
		settings.pointerSize === "LARGE",
	);

	// Line spacing
	document.body.classList.toggle(
		"line-spacing",
		settings.lineSpacing === "LARGE",
	);

	// Word spacing
	document.body.classList.toggle(
		"word-spacing",
		settings.wordSpacing === "LARGE",
	);
}
