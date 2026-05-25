import { mergeProps, useRender } from "@base-ui/react";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const NativeSelect = ({
	className,
	size = "default",
	render,
	...props
}: Omit<useRender.ComponentProps<"select">, "size"> & {
	size?: "sm" | "default";
}) => {
	const element = useRender({
		defaultTagName: "select",
		props: mergeProps<"select">(
			{
				className:
					"h-8 w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pe-8 ps-2.5 text-sm transition-colors outline-none select-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:py-0.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
			},
			props,
		),
		render,
		state: {
			slot: "native-select",
			size,
		},
	});

	return (
		<div
			className={cn(
				"group/native-select relative w-fit has-[select:disabled]:opacity-50",
				className,
			)}
			data-slot="native-select-wrapper"
			data-size={size}
		>
			{element}
			<ChevronDownIcon
				className="pointer-events-none absolute top-1/2 inset-e-2.5 size-4 -translate-y-1/2 text-muted-foreground select-none"
				aria-hidden="true"
				data-slot="native-select-icon"
			/>
		</div>
	);
};

export const NativeSelectOption = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"option">) => {
	return useRender({
		defaultTagName: "option",
		props: mergeProps<"option">(
			{
				className: cn("bg-[Canvas] text-[CanvasText]", className),
			},
			props,
		),
		render,
		state: {
			slot: "native-select-option",
		},
	});
};

export const NativeSelectOptGroup = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"optgroup">) => {
	return useRender({
		defaultTagName: "optgroup",
		props: mergeProps<"optgroup">(
			{
				className: cn("bg-[Canvas] text-[CanvasText]", className),
			},
			props,
		),
		render,
		state: {
			slot: "native-select-optgroup",
		},
	});
};
