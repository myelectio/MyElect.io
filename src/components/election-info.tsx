import Image from "next/image";
import monashLogo from "@/assets/monash-logo-mono.svg";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ElectionInfo({
	className,
	...props
}: React.ComponentProps<"form">) {
	return (
		<form className={cn("flex flex-col gap-6", className)} {...props}>
			<div className="flex flex-col items-start gap-1 text-start">
				<Image src={monashLogo} alt="Election icon" />
				<h1 className="text-2xl font-bold">%ELECTION_TITLE%</h1>
				<p>%ELECTION_OWNER%</p>
				<p className="text-sm text-balance text-muted-foreground">
					%CASTING_RULE%
				</p>
				<div className="flex w-full flex-wrap justify-start gap-2">
					<Badge variant="secondary">Opens at %ELECTION_START_DATE%</Badge>
					<Badge variant="secondary">Closes at %ELECTION_END_DATE%</Badge>
					<Badge variant="secondary">%ELECTION_MODE%</Badge>
					<Badge variant="secondary">%ELECTION_RANDOMIZATION_ALGORITHM%</Badge>
				</div>
			</div>
		</form>
	);
}
