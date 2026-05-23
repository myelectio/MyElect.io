import { mergeProps, useRender } from "@base-ui/react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export const AspectRatio = ({
	ratio,
	className,
	render,
	...props
}: useRender.ComponentProps<"div"> & { ratio: number }) => {
	return useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn("relative aspect-(--ratio)", className),
				style: {
					"--ratio": ratio,
				} as CSSProperties,
			},
			props,
		),
		render,
		state: {
			slot: "aspect-ratio",
		},
	});
};
