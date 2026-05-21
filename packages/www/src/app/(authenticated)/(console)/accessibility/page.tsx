import { updateAccessibilitySettingsAction } from "./actions";
import AccessibilityClientPage from "./client-page";

export default () => {
	return (
		<div className="flex flex-col gap-y-4">
			<section>
				<h2 className="text-3xl font-semibold tracking-tight mb-2">
					Accessibility
				</h2>
				<p className="text-sm text-muted-foreground">
					Customise your experience. Changes apply instantly.
				</p>
			</section>

			<section className="space-y-1">
				<h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
					Text
				</h2>
				<AccessibilityClientPage
					onSettingsChange={updateAccessibilitySettingsAction}
				/>
			</section>
		</div>
	);
};
