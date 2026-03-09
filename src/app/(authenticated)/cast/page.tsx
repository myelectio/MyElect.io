import { IconArrowLeft } from "@tabler/icons-react";
import { CandidateSelection } from "@/components/candidate-selection";
import { ElectionInfo } from "@/components/election-info";
import { Button } from "@/components/ui/button";

export default function CastPage() {
	return (
		<div className="grid min-h-svh lg:grid-cols-2">
			<div className="flex flex-col gap-4 p-6 md:p-10">
				<div className="flex gap-2 justify-start">
					<Button variant="ghost">
						<IconArrowLeft /> Back
					</Button>
				</div>
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-md">
						<ElectionInfo />
					</div>
				</div>
			</div>
			<div className="relative bg-muted">
				<div className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale">
					<div className="flex flex-col my-10 items-center">
						<CandidateSelection />
					</div>
				</div>
			</div>
		</div>
	);
}
