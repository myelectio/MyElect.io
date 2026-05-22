"use client";

import type { AccessibilitySettings } from "@myelect.io/client";
import { IconCheck } from "@tabler/icons-react";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useCallback, useMemo, useOptimistic } from "react";
import { toast } from "sonner";
import { useAccessibility } from "@/components/accessibility-provider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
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

type Props = {
	onSettingsChange: (settings: AccessibilitySettings) => Promise<void>;
};

export default ({ onSettingsChange }: Props) => {
	const queryClient = useQueryClient();
	const [isSaving, setSaving] = useOptimistic(false);
	const { settings, appendOverride } = useAccessibility();

	const handleSave = useCallback(() => {
		startTransition(async () => {
			setSaving(true);
			try {
				await onSettingsChange(settings);
				queryClient.setQueryData(["accessibility-settings"], settings);
				toast.success("Settings saved");
			} catch {
				toast.error("Settings saving failed");
			}
		});
	}, [setSaving, onSettingsChange, settings, queryClient]);

	const handleChange = useMemo(
		(): {
			[K in keyof AccessibilitySettings]: (
				value: AccessibilitySettings[K],
			) => void;
		} => ({
			fontSize: (value) => appendOverride("fontSize", value),
			fontFamily: (value) => appendOverride("fontFamily", value),
			lineSpacing: (value) => appendOverride("lineSpacing", value),
			wordSpacing: (value) => appendOverride("wordSpacing", value),
			highContrast: (value) => appendOverride("highContrast", value),
			reduceMotion: (value) => appendOverride("reduceMotion", value),
			pointerSize: (value) => appendOverride("pointerSize", value),
		}),
		[appendOverride],
	);

	return (
		<div>
			<form className="space-y-8">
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
									{Math.round(settings.fontSize * 100)}%
								</span>
							</div>
							<div className="flex items-center gap-3">
								<span className="text-xs text-muted-foreground w-8">80%</span>
								<Slider
									min={0.8}
									max={1.5}
									step={0.05}
									value={settings.fontSize}
									onValueChange={handleChange.fontSize}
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
								checked={settings.fontFamily === "OPENDYSLEXIC"}
								onCheckedChange={(checked) =>
									handleChange.fontFamily(checked ? "OPENDYSLEXIC" : "DEFAULT")
								}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="line-spacing"
								label="Increased line spacing"
								description="Adds more space between lines of text"
								checked={settings.lineSpacing === "LARGE"}
								onCheckedChange={(checked) =>
									handleChange.lineSpacing(checked ? "LARGE" : "DEFAULT")
								}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="word-spacing"
								label="Increased word spacing"
								description="Adds more space between words and letters"
								checked={settings.wordSpacing === "LARGE"}
								onCheckedChange={(checked) =>
									handleChange.wordSpacing(checked ? "LARGE" : "DEFAULT")
								}
							/>
						</div>
					</div>
				</section>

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
								onCheckedChange={handleChange.highContrast}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="reduce-motion"
								label="Reduce motion"
								description="Minimises animations and transitions throughout the app"
								checked={settings.reduceMotion}
								onCheckedChange={handleChange.reduceMotion}
							/>
						</div>
						<div className="px-4">
							<SettingRow
								id="cursor-size"
								label="Large cursor"
								description="Uses a larger cursor for easier visibility"
								checked={settings.pointerSize === "LARGE"}
								onCheckedChange={(checked) =>
									handleChange.pointerSize(checked ? "LARGE" : "DEFAULT")
								}
							/>
						</div>
					</div>
				</section>

				<div className="flex items-center justify-between">
					<Button onClick={handleSave} disabled={isSaving}>
						{isSaving ? (
							<>
								<Spinner /> Saving...
							</>
						) : (
							<>
								<IconCheck className="size-4" /> Save settings
							</>
						)}
					</Button>
				</div>
			</form>
		</div>
	);
};
