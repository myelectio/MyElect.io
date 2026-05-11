export default async ({
	params,
}: PageProps<"/elections/[electionId]/positions/new">) => {
	const { electionId } = await params;

	return (
		<>
			<h1>TODO: Create Position</h1>
			{electionId}
		</>
	);
};
