"use server";

import { cookies } from "next/headers";

const SESSION_COOKIE_KEY = "session";

export async function getSession() {
	const cookieStore = await cookies();
	return cookieStore.get(SESSION_COOKIE_KEY)?.value;
}

export async function setSession(session: string) {
	const cookieStore = await cookies();
	cookieStore.set(SESSION_COOKIE_KEY, session);
}

export async function deleteSession() {
	const cookieStore = await cookies();
	cookieStore.delete(SESSION_COOKIE_KEY);
}
