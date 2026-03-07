import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function getSearchParam(
	searchParams: Record<string, string | string[] | undefined>,
	name: string,
) {
	const value = searchParams[name];
	if (Array.isArray(value)) return value[0];
	return value;
}
