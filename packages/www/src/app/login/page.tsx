import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { APP_NAME } from "@/lib/config";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getSearchParam } from "@/lib/utils";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
	const { currentUser } = await getServerAuth();
	if (currentUser) {
		const continueUrl = getSearchParam(await searchParams, "continue");
		redirect(continueUrl ?? "/dashboard");
	}

	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<Link
					href="/"
					className="flex items-center gap-2 self-center font-medium"
				>
					{APP_NAME}
				</Link>
				<LoginForm />
			</div>
		</div>
	);
}
