"use client";

import { Button } from "@/components/ui/button";
import { signInWithGoogle } from "@/lib/firebase/auth";

export default function LoginButton() {
	return (
		<Button onClick={signInWithGoogle} className="w-full">
			Sign in with Google
		</Button>
	);
}
