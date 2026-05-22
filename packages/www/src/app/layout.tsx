import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { APP_NAME } from "@/lib/config";
import { getServerAuth } from "@/lib/firebase/server-app";
import AuthHandler from "./auth-handler";
import Providers from "./providers";
import "./globals.css";
import { handleIdTokenChange } from "./actions";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const opendyslexic = localFont({
	src: [
		{
			path: "../../node_modules/@fontsource/opendyslexic/files/opendyslexic-latin-400-normal.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../node_modules/@fontsource/opendyslexic/files/opendyslexic-latin-700-normal.woff2",
			weight: "700",
			style: "normal",
		},
	],
	variable: "--font-opendyslexic",
});

export const metadata: Metadata = {
	title: APP_NAME,
	description: APP_NAME,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
	const { currentUser } = await getServerAuth();
	const idToken = await currentUser?.getIdToken().catch(() => undefined);

	return (
		<html suppressHydrationWarning lang="en">
			<body
				suppressHydrationWarning
				className={`${geistSans.variable} ${geistMono.variable} ${opendyslexic.variable} antialiased`}
			>
				<AuthHandler
					{...(idToken && { initialIdToken: idToken })}
					onIdTokenChange={handleIdTokenChange}
				/>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
