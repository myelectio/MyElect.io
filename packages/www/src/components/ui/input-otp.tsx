"use client";

import { mergeProps, useRender } from "@base-ui/react";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import { type ComponentProps, useContext } from "react";
import { cn } from "@/lib/utils";

export const InputOTP = ({
	className,
	containerClassName,
	...props
}: ComponentProps<typeof OTPInput> & {
	containerClassName?: string;
}) => (
	<OTPInput
		data-slot="input-otp"
		containerClassName={cn(
			"cn-input-otp flex items-center has-disabled:opacity-50",
			containerClassName,
		)}
		spellCheck={false}
		className={cn("disabled:cursor-not-allowed", className)}
		{...props}
	/>
);

export const InputOTPGroup = ({
	className,
	render,
	...props
}: useRender.ComponentProps<"div">) => {
	return useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn(
					"flex items-center rounded-lg has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
					className,
				),
			},
			props,
		),
		render,
		state: {
			slot: "input-otp-group",
		},
	});
};

export const InputOTPSlot = ({
	index,
	className,
	render,
	children: _,
	...props
}: useRender.ComponentProps<"div"> & {
	index: number;
}) => {
	const inputOTPContext = useContext(OTPInputContext);
	const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

	return useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn(
					"relative flex size-8 items-center justify-center border-y border-e border-input text-sm transition-all outline-none first:rounded-s-lg first:border-s last:rounded-e-lg aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
					className,
				),
				children: [
					char,
					hasFakeCaret && (
						<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
							<div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
						</div>
					),
				],
			},
			props,
		),
		render,
		state: {
			slot: "input-otp-slot",
			active: isActive,
		},
	});
};

export const InputOTPSeparator = ({
	className,
	render,
	children: _,
	...props
}: useRender.ComponentProps<"div">) => {
	return useRender({
		defaultTagName: "div",
		props: mergeProps<"div">(
			{
				className: cn(
					"flex items-center [&_svg:not([class*='size-'])]:size-4",
					className,
				),
				role: "separator",
				children: <MinusIcon />,
			},
			props,
		),
		render,
		state: {
			slot: "input-otp-separator",
		},
	});
};
