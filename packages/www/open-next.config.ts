import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import { purgeCache } from "@opennextjs/cloudflare/overrides/cache-purge/index";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import doShardedTagCache from "@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache";

export default defineCloudflareConfig({
	incrementalCache: kvIncrementalCache,
	queue: doQueue,
	tagCache: doShardedTagCache({
		baseShardSize: 12,
		regionalCache: true,
		shardReplication: {
			numberOfSoftReplicas: 4,
			numberOfHardReplicas: 2,
			regionalReplication: {
				defaultRegion: "oc",
			},
		},
	}),
	cachePurge: purgeCache({ type: "durableObject" }),
});
