import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import { ArrowUpIcon, Link } from "lucide-react";

export function StandardButton({
	label = "Continue",
	link,
}: {
	label?: string;
	link: string;
}) {
	return (
		<div>
			<div className="text-center">
				<a href={link}>
					<Button variant="outline">{label}</Button>
				</a>
			</div>
		</div>
	);
}
