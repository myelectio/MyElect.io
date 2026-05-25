import { mergeProps, useRender } from "@base-ui/react";
import {
	ChevronLeftIcon,
	ChevronRightIcon,
	MoreHorizontalIcon,
} from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Pagination = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"nav">) => {
	return useRender({
		defaultTagName: "nav",
		props: mergeProps<"nav">(
			{
				"aria-label": "pagination",
				className: cn("mx-auto flex w-full justify-center", className),
			},
			props,
		),
		render,
		state: {
			slot: "pagination",
		},
	});
};

export const PaginationContent = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"ul">) => {
	return useRender({
		defaultTagName: "ul",
		props: mergeProps<"ul">(
			{
				className: cn("flex items-center gap-0.5", className),
			},
			props,
		),
		render,
		state: {
			slot: "pagination-content",
		},
	});
};

export const PaginationItem = ({
	render,
	...props
}: useRender.ComponentProps<"li">) => {
	return useRender({
		defaultTagName: "li",
		props,
		render,
		state: {
			slot: "pagination-item",
		},
	});
};

export const PaginationButton = ({
	isActive,
	size = "icon",
	...props
}: ComponentProps<typeof Button> & {
	isActive?: boolean;
}) => (
	<Button
		data-slot="pagination-button"
		data-active={isActive}
		variant={isActive ? "outline" : "ghost"}
		size={size}
		aria-current={isActive ? "page" : undefined}
		{...props}
	/>
);

export const PaginationLink = ({
	isActive,
	size,
	render,
	children,
	...props
}: Pick<
	ComponentProps<typeof PaginationButton>,
	"size" | "isActive" | "render"
> &
	ComponentProps<typeof Link>) => (
	<PaginationButton
		data-slot="pagination-link"
		{...(isActive !== undefined && { isActive })}
		size={size}
		nativeButton={false}
		render={render ?? <Link {...props} />}
	>
		{children}
	</PaginationButton>
);

export const PaginationPreviousButton = ({
	className,
	text = "Previous",
	...props
}: ComponentProps<typeof PaginationButton> & { text?: string }) => (
	<PaginationButton
		aria-label="Go to previous page"
		size="default"
		className={cn("ps-1.5!", className)}
		{...props}
	>
		<ChevronLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
		<span className="hidden sm:block">{text}</span>
	</PaginationButton>
);

export const PaginationPreviousLink = ({
	className,
	text = "Previous",
	...props
}: ComponentProps<typeof PaginationLink> & { text?: string }) => (
	<PaginationLink
		aria-label="Go to previous page"
		size="default"
		className={cn("ps-1.5!", className)}
		{...props}
	>
		<ChevronLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
		<span className="hidden sm:block">{text}</span>
	</PaginationLink>
);

export const PaginationNextButton = ({
	className,
	text = "Next",
	...props
}: ComponentProps<typeof PaginationButton> & { text?: string }) => (
	<PaginationButton
		aria-label="Go to next page"
		size="default"
		className={cn("pe-1.5!", className)}
		{...props}
	>
		<span className="hidden sm:block">{text}</span>
		<ChevronRightIcon data-icon="inline-end" className="rtl:rotate-180" />
	</PaginationButton>
);

export const PaginationNextLink = ({
	className,
	text = "Next",
	...props
}: ComponentProps<typeof PaginationLink> & { text?: string }) => (
	<PaginationLink
		aria-label="Go to next page"
		size="default"
		className={cn("pe-1.5!", className)}
		{...props}
	>
		<span className="hidden sm:block">{text}</span>
		<ChevronRightIcon data-icon="inline-end" className="rtl:rotate-180" />
	</PaginationLink>
);

export const PaginationEllipsis = ({
	className,
	render,
	children: _,
	...props
}: useRender.ComponentProps<"span">) => {
	return useRender({
		defaultTagName: "span",
		props: mergeProps<"span">(
			{
				"aria-hidden": true,
				className: cn(
					"flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
					className,
				),
				children: (
					<>
						<MoreHorizontalIcon />
						<span className="sr-only">More pages</span>
					</>
				),
			},
			props,
		),
		render,
		state: {
			slot: "pagination-ellipsis",
		},
	});
};
