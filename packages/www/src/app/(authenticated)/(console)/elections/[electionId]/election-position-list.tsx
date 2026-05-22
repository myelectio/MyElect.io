import type { ElectionPosition } from "@myelect.io/client";
import { Card } from "@/components/ui/card";

type Props = { positions: ElectionPosition[] };

export default ({ positions }: Props) => {
	return (
		<Card>
			{positions.map((position) => (
				<Card key={position.id}>{position.title}</Card>
			))}
		</Card>
	);
};
