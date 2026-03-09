export async function GET(
	_: Request,
	context: RouteContext<"/api/elections/[electionId]/candidates">,
): Promise<Response> {
	// biome-ignore lint/correctness/noUnusedVariables: TODO
	const { electionId } = await context.params;
	return new Response(null, { status: 404 });
}
