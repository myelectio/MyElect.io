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

export const shuffle = <T>(array: T[]) => {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j] as T, array[i] as T];
	}
	return array;
};
