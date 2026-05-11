import { getElection } from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";

export default async ({
	params,
}: PageProps<"/elections/[electionId]/edit">) => {
	const { electionId } = await params;

	const api = await getServerApi();
	const election = await getElection(api, electionId);

	return (
		<>
			<h1>TODO: Edit Election</h1>
			<pre>
				<code>{JSON.stringify(election, null, 2)}</code>
			</pre>
		</>
	);
};
