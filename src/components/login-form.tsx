"use client";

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
import { useState } from "react";

export function LoginForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	const [error, setError] = useState<string | null>(null);

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card>
				<CardHeader className="text-center">
					<CardTitle className="text-xl">Welcome back</CardTitle>
					<CardDescription>Sign in with your Monash account</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="flex flex-col gap-4">
						{error && (
							<div className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
								{error}
							</div>
						)}

						<LoginButton onError={setError} />

						<p className="text-center text-xs text-muted-foreground">
							Only <span className="font-medium">@monash.edu</span> or{" "}
							<span className="font-medium">@student.monash.edu</span> accounts
							are allowed.
						</p>
					</div>
				</CardContent>
			</Card>
			<FieldDescription className="px-6 text-center">
				By signing in, you agree to our <a href="#">Terms of Service</a> and{" "}
				<a href="#">Privacy Policy</a>.
			</FieldDescription>
		</div>
	);
}
