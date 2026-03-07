import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getServerAuth } from "@/lib/firebase/server-app";
import AuthHandler from "./auth-handler";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "MyElect.io",
	description: "MyElect.io",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
	const { currentUser } = await getServerAuth();

	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<AuthHandler initialUid={currentUser?.uid} />
				<TooltipProvider>{children}</TooltipProvider>
			</body>
		</html>
	);
}
