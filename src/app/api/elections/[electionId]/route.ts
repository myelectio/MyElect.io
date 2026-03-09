import { prisma } from "@/lib/prisma";

export async function GET(
	_: Request,
	context: RouteContext<"/api/elections/[electionId]">,
) {
	const { electionId } = await context.params;
	const election = await prisma.election.findUnique({
		where: {
			id: parseInt(electionId, 10),
		},
	});

	if (!election) return new Response(null, { status: 404 });
	return Response.json(election);
}
