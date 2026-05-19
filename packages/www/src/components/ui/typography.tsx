import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const TypographyH1 = ({ className, ...props }: ComponentProps<"h1">) => (
	<h1
		className={cn(
			"scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance",
			className,
		)}
		{...props}
	/>
);

export const TypographyH2 = ({ className, ...props }: ComponentProps<"h2">) => (
	<h2
		className={cn(
			"scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
			className,
		)}
		{...props}
	/>
);

export const TypographyH3 = ({ className, ...props }: ComponentProps<"h3">) => (
	<h3
		className={cn(
			"scroll-m-20 text-2xl font-semibold tracking-tight",
			className,
		)}
		{...props}
	/>
);

export const TypographyH4 = ({ className, ...props }: ComponentProps<"h4">) => (
	<h4
		className={cn(
			"scroll-m-20 text-xl font-semibold tracking-tight",
			className,
		)}
		{...props}
	/>
);

export const TypographyP = ({ className, ...props }: ComponentProps<"p">) => (
	<p className={cn("leading-7 not-first:mt-6", className)} {...props} />
);

export const TypographyBlockquote = ({
	className,
	...props
}: ComponentProps<"blockquote">) => (
	<blockquote
		className={cn("mt-6 border-l-2 pl-6 italic", className)}
		{...props}
	/>
);

export const TypographyTable = ({
	className,
	...props
}: ComponentProps<"table">) => (
	<div className="my-6 w-full overflow-y-auto">
		<table className={cn("w-full", className)} {...props} />
	</div>
);

export const TypographyTR = ({ className, ...props }: ComponentProps<"tr">) => (
	<tr className={cn("m-0 border-t p-0 even:bg-muted", className)} {...props} />
);

export const TypographyTH = ({ className, ...props }: ComponentProps<"th">) => (
	<th
		className={cn(
			"border px-4 py-2 text-left font-bold [[align=center]]:text-center [[align=right]]:text-right",
			className,
		)}
		{...props}
	/>
);

export const TypographyTD = ({ className, ...props }: ComponentProps<"td">) => (
	<td
		className={cn(
			"border px-4 py-2 text-left [[align=center]]:text-center [[align=right]]:text-right",
			className,
		)}
		{...props}
	/>
);

export const TypographyList = ({
	className,
	...props
}: ComponentProps<"ul">) => (
	<ul className={cn("my-6 ml-6 list-disc [&>li]:mt-2", className)} {...props} />
);

export const TypographyInlineCode = ({
	className,
	...props
}: ComponentProps<"code">) => (
	<code
		className={cn(
			"relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
			className,
		)}
		{...props}
	/>
);

export const TypographyLead = ({
	className,
	...props
}: ComponentProps<"p">) => (
	<p className={cn("text-xl text-muted-foreground", className)} {...props} />
);

export const TypographyLarge = ({
	className,
	...props
}: ComponentProps<"div">) => (
	<div className={cn("text-lg font-semibold", className)} {...props} />
);

export const TypographySmall = ({
	className,
	...props
}: ComponentProps<"small">) => (
	<small
		className={cn("text-sm leading-none font-medium", className)}
		{...props}
	/>
);

export const TypographyMuted = ({
	className,
	...props
}: ComponentProps<"p">) => (
	<p className={cn("text-sm text-muted-foreground", className)} {...props} />
);
