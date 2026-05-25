import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = Awaited<PageProps<"/elections/[electionId]">["params"]>;

export default ({ electionId }: Props) => (
	<Button
		variant="outline"
		nativeButton={false}
		render={<Link href={`/elections/${electionId}`} />}
	>
		Back to election
	</Button>
);
