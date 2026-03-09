export async function GET(
	_: Request,
	context: RouteContext<"/api/elections/[electionId]/candidates/[candidateId]">,
): Promise<Response> {
	// biome-ignore lint/correctness/noUnusedVariables: TODO
	const { candidateId, electionId } = await context.params;
	return new Response(null, { status: 404 });
}
