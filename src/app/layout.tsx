import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getServerAuth } from "@/lib/firebase/server-app";
import AuthHandler from "./auth-handler";

// const geistSans = Geist({
// 	variable: "--font-geist-sans",
// 	subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
// 	variable: "--font-geist-mono",
// 	subsets: ["latin"],
// });

export const metadata: Metadata = {
	title: "MyElect.io",
	description: "MyElect.io",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
	const { currentUser } = await getServerAuth();

	return (
		<html lang="en">
			<head>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin=""
				/>
				<link
					href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..900&family=Geist:wght@100..900&display=swap"
					rel="stylesheet"
				/>
			</head>
			<body
				className={`antialiased`}
				style={
					{
						"--font-geist-sans": '"Geist"',
						"--font-geist-mono": '"Geist Mono"',
					} as React.CSSProperties
				}
			>
				{currentUser?.uid !== undefined ? (
					<AuthHandler initialUid={currentUser.uid} />
				) : (
					<AuthHandler />
				)}
				<TooltipProvider>{children}</TooltipProvider>
			</body>
		</html>
	);
}
