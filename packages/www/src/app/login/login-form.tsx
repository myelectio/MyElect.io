"use client";

import { onAuthStateChanged } from "firebase/auth";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type ComponentProps, useEffect, useState } from "react";
import monashLogo from "@/assets/monash-logo-mono.svg";
import LoginButton from "@/components/login-button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { FieldDescription } from "@/components/ui/field";
import { auth } from "@/lib/firebase/client-app";
import { cn } from "@/lib/utils";

export function LoginForm({ className, ...props }: ComponentProps<"div">) {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [isUnauthorizedDomain, setUnauthorizedDomain] = useState(false);

	useEffect(() => {
		return onAuthStateChanged(auth, (user) => {
			if (!user?.email) return;
			if (!user.email.match(/@(?:student\.)?monash\.edu$/)) {
				auth.signOut();
				setUnauthorizedDomain(true);
			}
			const continueUrl = searchParams.get("continue");
			router.push(continueUrl ?? "/dashboard");
		});
	}, [router, searchParams]);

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

						<p
							className={`text-center text-xs ${isUnauthorizedDomain ? "text-destructive" : "text-muted-foreground"} text-balance`}
						>
							Only <span className="font-medium">@monash.edu</span> or{" "}
							<span className="font-medium">@student.monash.edu</span> accounts
							are allowed.
						</p>
					</div>
				</CardContent>
			</Card>
			<FieldDescription className="text-center text-balance">
				By signing in, you agree to our{" "}
				<Link href="/terms">terms of service</Link> and{" "}
				<Link href="/privacy">privacy policy</Link>.
			</FieldDescription>
		</div>
	);
}
