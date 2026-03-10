import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import { ArrowUpIcon, Link } from "lucide-react";

export function ContinueButton({ link }: { link: string }) {
	return (
		<div>
			<div className="text-center">
				<a href={link}>
					<Button variant="outline">Continue</Button>
				</a>
			</div>
		</div>
	);
}
