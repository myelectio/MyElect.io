"use client";

import { redirect, usePathname } from "next/navigation";

export function ClientRedirect({ to }: { to: string }): undefined {
	const pathname = usePathname();
	redirect(`${to}?continue=${encodeURIComponent(pathname)}`);
}
