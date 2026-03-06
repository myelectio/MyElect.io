"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export function ClientRedirect({ to }: { to: string }) {
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		router.push(`${to}?callbackUrl=${encodeURIComponent(pathname)}`);
	}, [router, to, pathname]);

	return null;
}
