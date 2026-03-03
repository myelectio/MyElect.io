"use client";

import { signInWithPopup } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { auth, provider } from "@/lib/firebase";

async function signIn() {
	const provider = new GoogleAuthProvider();
	try {
		await signInWithPopup(auth, provider);
	} catch (error) {
		console.error("Error signing in with Google", error);
	}
	if (!result.user.email?.endsWith("monash.edu")) {
		await auth.signOut();
		throw new Error("Only Monash accounts are allowed.");
	}
}

export async function signOut() {
	try {
		return auth.signOut();
	} catch (error) {
		console.error("Error signing out with Google", error);
	}
}

export default function LoginButton() {
	return (
		<Button onClick={signIn} className="w-full">
			Sign in with Google
		</Button>
	);
}
