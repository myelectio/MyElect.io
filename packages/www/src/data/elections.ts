import type { ElectionPosition } from "@myelect.io/client";

export const methodLabels: { [K in ElectionPosition["method"]]: string } = {
	PREFERENTIAL: "Preferential",
	PLURALITY: "Plurality",
};
