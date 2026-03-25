import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

export default {
	rewrites: () => [
		{
			source: "/",
			destination: "/about",
		},
	],
	reactCompiler: true,
} satisfies NextConfig;

initOpenNextCloudflareForDev();
