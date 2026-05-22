import { updateAccessibilitySettingsAction } from "./actions";
import AccessibilityClientPage from "./client-page";

export default () => {
	return (
		<div className="flex flex-col gap-y-8">
			<section>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Accessibility
				</h2>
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
