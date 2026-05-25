import { mergeProps, useRender } from "@base-ui/react";
import { cn } from "@/lib/utils";

export const TypographyH1 = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"h1">) => {
	return useRender({
		defaultTagName: "h1",
		props: mergeProps<"h1">(
			{
				className: cn(
					"scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-h1",
		},
	});
};

export const TypographyH2 = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"h2">) => {
	return useRender({
		defaultTagName: "h2",
		props: mergeProps<"h2">(
			{
				className: cn(
					"scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-h2",
		},
	});
};

export const TypographyH3 = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"h3">) => {
	return useRender({
		defaultTagName: "h3",
		props: mergeProps<"h3">(
			{
				className: cn(
					"scroll-m-20 text-2xl font-semibold tracking-tight",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-h3",
		},
	});
};

export const TypographyH4 = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"h4">) => {
	return useRender({
		defaultTagName: "h4",
		props: mergeProps<"h4">(
			{
				className: cn(
					"scroll-m-20 text-xl font-semibold tracking-tight",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-h4",
		},
	});
};

export const TypographyP = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"p">) => {
	return useRender({
		defaultTagName: "p",
		props: mergeProps<"p">(
			{
				className: cn("leading-7 not-first:mt-6", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-p",
		},
	});
};

export const TypographyBlockquote = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"blockquote">) => {
	return useRender({
		defaultTagName: "blockquote",
		props: mergeProps<"blockquote">(
			{
				className: cn("mt-6 border-l-2 pl-6 italic", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-blockquote",
		},
	});
};

export const TypographyTable = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"table">) => {
	const element = useRender({
		defaultTagName: "table",
		props: mergeProps<"table">(
			{
				className: cn("w-full", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-table",
		},
	});
	return <div className="my-6 w-full overflow-y-auto">{element}</div>;
};

export const TypographyTR = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"tr">) => {
	return useRender({
		defaultTagName: "tr",
		props: mergeProps<"tr">(
			{
				className: cn("m-0 border-t p-0 even:bg-muted", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-tr",
		},
	});
};

export const TypographyTH = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"th">) => {
	return useRender({
		defaultTagName: "th",
		props: mergeProps<"th">(
			{
				className: cn(
					"border px-4 py-2 text-left font-bold [[align=center]]:text-center [[align=right]]:text-right",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-th",
		},
	});
};

export const TypographyTD = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"td">) => {
	return useRender({
		defaultTagName: "th",
		props: mergeProps<"th">(
			{
				className: cn(
					"border px-4 py-2 text-left [[align=center]]:text-center [[align=right]]:text-right",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-th",
		},
	});
};

export const TypographyList = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"ul">) => {
	return useRender({
		defaultTagName: "ul",
		props: mergeProps<"ul">(
			{
				className: cn("my-6 ml-6 list-disc [&>li]:mt-2", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-list",
		},
	});
};

export const TypographyInlineCode = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"code">) => {
	return useRender({
		defaultTagName: "code",
		props: mergeProps<"code">(
			{
				className: cn(
					"relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "typography-inline-code",
		},
	});
};

export const TypographyLead = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"p">) => {
	return useRender({
		defaultTagName: "p",
		props: mergeProps<"p">(
			{
				className: cn("text-xl text-muted-foreground", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-lead",
		},
	});
};

export const TypographyLarge = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"div">) => {
	return useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn("text-lg font-semibold", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-large",
		},
	});
};

export const TypographySmall = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"small">) => {
	return useRender({
		defaultTagName: "small",
		props: mergeProps<"small">(
			{
				className: cn("text-sm leading-none font-medium", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-small",
		},
	});
};

export const TypographyMuted = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"p">) => {
	return useRender({
		defaultTagName: "p",
		props: mergeProps<"p">(
			{
				className: cn("text-sm text-muted-foreground", className),
			},
			props,
		),
		render,
		state: {
			slot: "typography-muted",
		},
	});
};
