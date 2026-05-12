export default async ({
	params,
}: PageProps<"/elections/[electionId]/positions/[positionId]">) => {
	const { electionId, positionId } = await params;

	return (
		<>
			<h1>TODO: View Position</h1>
			{electionId}
			{positionId}
		</>
	);
};
