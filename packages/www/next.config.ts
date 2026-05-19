import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default async (phase: string): Promise<NextConfig> => {
	const rewrites = [
		{
			source: "/",
			destination: "/about",
		},
	];
	if (phase === PHASE_DEVELOPMENT_SERVER)
		rewrites.push({
			source: "/api/:slug*",
			destination: "https://api.myelectio.workers.dev/:slug*",
		});

	return {
		output: "standalone",
		images: {
			remotePatterns: [
				new URL("https://clubs.msa.monash.edu/asset/Organisation/*/*"),
			],
		},
		rewrites: () => rewrites,
		reactCompiler: true,
	};
};

initOpenNextCloudflareForDev();
