"use server";

import { deleteSession, setSession } from "@/lib/session";

export const handleIdTokenChange = async (idToken: string | null) =>
	idToken ? setSession(idToken) : deleteSession();
