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
  const html = document.documentElement;

  // Dyslexic font
  html.classList.toggle("font-dyslexic", settings.dyslexicFont);

  // Font size via CSS variable
  html.style.setProperty("--a11y-font-size", `${settings.fontSize}%`);

  // Reduce motion
  html.classList.toggle("reduce-motion", settings.reduceMotion);

  // High contrast
  html.classList.toggle("high-contrast", settings.highContrast);

  // Cursor size
  html.classList.toggle("cursor-large", settings.cursorSize);

  // Line spacing
  html.classList.toggle("line-spacing", settings.lineSpacing);

  // Word spacing
  html.classList.toggle("word-spacing", settings.wordSpacing);
}
