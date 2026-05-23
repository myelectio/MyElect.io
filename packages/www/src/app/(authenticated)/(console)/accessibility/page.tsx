import { TypographyH2 } from "@/components/ui/typography";
import { updateAccessibilitySettingsAction } from "./actions";
import AccessibilityClientPage from "./client-page";

export default () => {
	return (
		<div className="flex flex-col gap-y-8">
			<section>
				<TypographyH2>Accessibility</TypographyH2>
				<p className="text-sm text-muted-foreground">
					Customise your experience.
				</p>
			</section>

			<AccessibilityClientPage
				onSettingsChange={updateAccessibilitySettingsAction}
			/>
		</div>
	);
};
