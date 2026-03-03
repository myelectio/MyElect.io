import Image from "next/image";
import monashLogo from "@/assets/monash-logo-mono.svg";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from "@/components/ui/card";

export default function LoginPage() {
	return (
		<main className="mx-auto h-full">
			<Card className="w-full max-w-sm">
				<CardHeader>
					<CardTitle>Sign in</CardTitle>
					<CardDescription>Use your Monash Account</CardDescription>
				</CardHeader>
				<CardContent>
					<Image src={monashLogo} alt="Monash logo" />
				</CardContent>
				<CardFooter className="flex-col gap-2">
					<Button className="w-full">Sign in with Google</Button>
				</CardFooter>
			</Card>
		</main>
	);
}
