"use client";

import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import monashLogo from "@/assets/monash-logo-mono.svg";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { FieldDescription } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import LoginButton from "./login-button";

export function LoginForm({ className, ...props }: ComponentProps<"div">) {
	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card>
				<CardHeader className="text-center">
					<CardTitle className="text-xl">Welcome back</CardTitle>
					<CardDescription>Sign in with your Monash account</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="flex flex-col gap-4">
						<Image
							src={monashLogo}
							alt="Monash Logo"
							className="mx-auto my-4"
						/>
						<LoginButton />

						{/* {isUnauthorizedDomain && (
							<p className="text-center text-xs text-destructive">
								Only <span className="font-medium">@monash.edu</span> or{" "}
								<span className="font-medium">@student.monash.edu</span>{" "}
								accounts are allowed.
							</p>
						)} */}

						<p className="text-center text-xs text-muted-foreground">
							Only <span className="font-medium">@monash.edu</span> or{" "}
							<span className="font-medium">@student.monash.edu</span> accounts
							are allowed.
						</p>
					</div>
				</CardContent>
			</Card>
			<FieldDescription className="px-6 text-center">
				By signing in, you agree to our <Link href="#">Terms of Service</Link>{" "}
				and <Link href="#">Privacy Policy</Link>.
			</FieldDescription>
		</div>
	);
}
