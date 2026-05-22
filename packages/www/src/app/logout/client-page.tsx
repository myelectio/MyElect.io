"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { auth } from "@/lib/firebase/client-app";
import Loading from "./loading";

export default () => {
	const router = useRouter();
	const searchParams = useSearchParams();

	useEffect(() => {
		(async () => {
			await auth.authStateReady();
			await auth.signOut();

			const continueUrl = searchParams.get("continue");
			router.push(continueUrl ?? "/");
		})();
	}, [searchParams, router]);

	return <Loading />;
};
