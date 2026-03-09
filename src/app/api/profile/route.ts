import { getServerAuth } from "@/lib/firebase/server-app";
import { prisma } from "@/lib/prisma";

export async function GET(): Promise<Response> {
	const { currentUser } = await getServerAuth();
	if (!currentUser) return new Response(null, { status: 401 });
	if (!currentUser.email) return new Response(null, { status: 404 });

	const user = await prisma.user.findUnique({
		where: { email: currentUser.email },
	});
	if (!user) return new Response(null, { status: 404 });
	return Response.json(user);
}
