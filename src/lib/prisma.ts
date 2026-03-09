import { getCloudflareContext } from "@opennextjs/cloudflare";
import { PrismaD1 } from "@prisma/adapter-d1";
import { cache } from "react";
import { PrismaClient } from "@/generated/prisma/client";

export const getPrisma = cache(async () => {
	const { env } = await getCloudflareContext({ async: true });
	const adapter = new PrismaD1(env.DATABASE);
	return new PrismaClient({ adapter });
});

export const prisma = await getPrisma();
