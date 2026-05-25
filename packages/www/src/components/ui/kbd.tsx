import { mergeProps, useRender } from "@base-ui/react";
import { cn } from "@/lib/utils";

export const Kbd = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"kbd">) => {
	return useRender({
		defaultTagName: "kbd",
		props: mergeProps<"kbd">(
			{
				className: cn(
					"pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "kbd",
		},
	});
};

export const KbdGroup = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"div">) => {
	return useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn("inline-flex items-center gap-1", className),
			},
			props,
		),
		render,
		state: {
			slot: "kbd-group",
		},
	});
};
