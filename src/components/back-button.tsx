import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import { ArrowUpIcon, Link } from "lucide-react";

export function BackButton({ link }: { link: string }) {
	return (
		<div>
			<div className="py-2">
				<a href={link}>
					<Button variant="outline">back</Button>
				</a>
			</div>
		</div>
	);
}
