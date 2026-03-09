"use client";

import { redirect, usePathname } from "next/navigation";

export function ClientRedirect({ to }: { to: string }) {
	const pathname = usePathname();
	redirect(`${to}?continue=${encodeURIComponent(pathname)}`);

	return null;
}
