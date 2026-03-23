"use client";

import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/components/accessibility-provider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

interface SettingRowProps {
	id: string;
	label: string;
	description: string;
	checked: boolean;
	onCheckedChange: (val: boolean) => void;
}

function SettingRow({
	id,
	label,
	description,
	checked,
	onCheckedChange,
}: SettingRowProps) {
	return (
		<div className="flex items-center justify-between gap-8 py-4">
			<div className="space-y-0.5">
				<Label htmlFor={id} className="text-base font-medium cursor-pointer">
					{label}
				</Label>
				<p className="text-sm text-muted-foreground">{description}</p>
			</div>
			<Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
		</div>
	);
}

export default function AccessibilityPage() {
	const router = useRouter();
	const { settings, updateSetting, saveSettings, isSaving, isDirty } =
		useAccessibility();

	async function handleSave() {
		await saveSettings();
	}

	return (
		<div className="min-h-svh bg-background">
			<div className="max-w-xl mx-auto px-6 py-8 space-y-8">
				{/* Header */}
				<div className="space-y-4">
					<Button
						variant="ghost"
						onClick={() => router.back()}
						className="-ml-2"
					>
						<IconArrowLeft /> Back
					</Button>
					<div>
						<h1 className="text-3xl font-semibold">Accessibility</h1>
						<p className="text-muted-foreground mt-1">
							Customise your experience. Changes apply instantly.
						</p>
					</div>
				</div>

				{/* Text */}
				<section className="space-y-1">
					<h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Text
					</h2>
					<div className="rounded-lg border bg-card divide-y">
						{/* Font size slider */}
						<div className="py-4 px-4 space-y-4">
							<div className="flex items-center justify-between">
								<div className="space-y-0.5">
									<Label className="text-base font-medium">Font size</Label>
									<p className="text-sm text-muted-foreground">
										Scale all text up or down
									</p>
								</div>
								<span className="text-sm font-semibold tabular-nums w-12 text-right">
									{settings.fontSize}%
								</span>
							</div>
							<div className="flex items-center gap-3">
								<span className="text-xs text-muted-foreground w-8">80%</span>
								<Slider
									min={80}
									max={150}
									step={5}
									value={settings.fontSize}
									onValueChange={(val) =>
										updateSetting("fontSize", Array.isArray(val) ? val[0] : val)
									}
									className="flex-1"
									aria-label="Font size"
								/>
								<span className="text-xs text-muted-foreground w-10">150%</span>
							</div>
							{/* Live preview */}
							<p
								className="text-muted-foreground rounded-md bg-muted px-3 py-2 text-sm"
								aria-live="polite"
							>
								Preview: The quick brown fox jumps over the lazy dog.
							</p>
						</div>

						<div className="px-4">
							<SettingRow
								id="dyslexic-font"
								label="Dyslexic-friendly font"
								description="Switches to OpenDyslexic, designed to improve readability"
								checked={settings.dyslexicFont}
								onCheckedChange={(v) => updateSetting("dyslexicFont", v)}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="line-spacing"
								label="Increased line spacing"
								description="Adds more space between lines of text"
								checked={settings.lineSpacing}
								onCheckedChange={(v) => updateSetting("lineSpacing", v)}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="word-spacing"
								label="Increased word spacing"
								description="Adds more space between words and letters"
								checked={settings.wordSpacing}
								onCheckedChange={(v) => updateSetting("wordSpacing", v)}
							/>
						</div>
					</div>
				</section>

				{/* Display */}
				<section className="space-y-1">
					<h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Display
					</h2>
					<div className="rounded-lg border bg-card divide-y">
						<div className="px-4">
							<SettingRow
								id="high-contrast"
								label="High contrast"
								description="Increases contrast to make content easier to distinguish"
								checked={settings.highContrast}
								onCheckedChange={(v) => updateSetting("highContrast", v)}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="reduce-motion"
								label="Reduce motion"
								description="Minimises animations and transitions throughout the app"
								checked={settings.reduceMotion}
								onCheckedChange={(v) => updateSetting("reduceMotion", v)}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="cursor-size"
								label="Large cursor"
								description="Uses a larger cursor for easier visibility"
								checked={settings.cursorSize}
								onCheckedChange={(v) => updateSetting("cursorSize", v)}
							/>
						</div>
					</div>
				</section>

				<Separator />

				{/* Save */}
				<div className="flex items-center justify-between">
					<p className="text-sm text-muted-foreground">
						{isDirty ? "You have unsaved changes" : "All changes saved"}
					</p>
					<Button onClick={handleSave} disabled={!isDirty || isSaving}>
						{isSaving ? (
							"Saving..."
						) : (
							<>
								<IconCheck size={16} /> Save settings
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}
