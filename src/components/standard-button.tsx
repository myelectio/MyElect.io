import { Button } from "@/components/ui/button";

export function StandardButton({
	label = "Continue",
	link,
}: {
	label?: string;
	link: string;
}) {
	return (
		<div className="text-center">
			<a href={link}>
				<Button variant="outline">{label}</Button>
			</a>
		</div>
	);
}
