"use server";

import { cookies } from "next/headers";

const SESSION_COOKIE_KEY = "session";

export const getSession = async () => {
	const cookieStore = await cookies();
	return cookieStore.get(SESSION_COOKIE_KEY)?.value;
};

export const setSession = async (session: string) => {
	const cookieStore = await cookies();
	cookieStore.set(SESSION_COOKIE_KEY, session);
};

export const deleteSession = async () => {
	const cookieStore = await cookies();
	cookieStore.delete(SESSION_COOKIE_KEY);
};
