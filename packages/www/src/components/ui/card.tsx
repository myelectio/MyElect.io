"use client";

import { mergeProps, useRender } from "@base-ui/react";
import { cn } from "@/lib/utils";

export type CardProps = useRender.ComponentProps<"div"> & {
	size?: "default" | "sm";
};

export const Card = ({
	className,
	size = "default",
	render,
	...props
}: CardProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn(
					"group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
					className,
				),
			},
			props,
		),
		state: {
			slot: "card",
			size,
		},
	});
};

export type CardHeaderProps = useRender.ComponentProps<"div">;

export const CardHeader = ({
	className,
	render,
	...props
}: CardHeaderProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn(
					"group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
					className,
				),
			},
			props,
		),
		state: {
			slot: "card-header",
		},
	});
};

export type CardTitleProps = useRender.ComponentProps<"div">;

export const CardTitle = ({ className, render, ...props }: CardTitleProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn(
					"text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
					className,
				),
			},
			props,
		),
		state: {
			slot: "card-title",
		},
	});
};

export type CardDescriptionProps = useRender.ComponentProps<"div">;

export const CardDescription = ({
	className,
	render,
	...props
}: CardDescriptionProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn("text-sm text-muted-foreground", className),
			},
			props,
		),
		state: {
			slot: "card-description",
		},
	});
};

export type CardActionProps = useRender.ComponentProps<"div">;

export const CardAction = ({
	className,
	render,
	...props
}: CardActionProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn(
					"col-start-2 row-span-2 row-start-1 self-start justify-self-end",
					className,
				),
			},
			props,
		),
		state: {
			slot: "card-action",
		},
	});
};

export type CardContentProps = useRender.ComponentProps<"div">;

export const CardContent = ({
	className,
	render,
	...props
}: CardContentProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn("px-4 group-data-[size=sm]/card:px-3", className),
			},
			props,
		),
		state: {
			slot: "card-content",
		},
	});
};

export type CardFooterProps = useRender.ComponentProps<"div">;

export const CardFooter = ({
	className,
	render,
	...props
}: CardFooterProps) => {
	return useRender({
		defaultTagName: "div",
		render,
		props: mergeProps<"div">(
			{
				className: cn(
					"flex items-center rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/card:p-3",
					className,
				),
			},
			props,
		),
		state: {
			slot: "card-footer",
		},
	});
};
