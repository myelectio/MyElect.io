import { getElectionPositions } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async ({
	params,
}: PageProps<"/elections/[electionId]/positions">) => {
	const { electionId } = await params;
	const api = await getServerApi();
	const positions = await getElectionPositions(api, electionId);

	return (
		<>
			<h1>TODO: View Positions</h1>
			<pre>
				<code>{JSON.stringify(positions, null, 2)}</code>
			</pre>
		</>
	);
};
