import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { ToastProvider } from "@/components/shared/ui/ToastProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { QueryProvider } from "@/providers/QueryProvider";
import { Navbar } from "@/components/layout/Navbar";
import { QuickAddBookmark } from "@/components/shared/QuickAddBookmark";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
	variable: "--font-jakarta",
	subsets: ["latin"],
	weight: ["600", "700", "800"],
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains",
	subsets: ["latin"],
	weight: ["500", "600", "700"],
});

export const metadata = {
	metadataBase: new URL(
		process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
	),
	title: {
		default: "Bookmark Manager",
		template: "%s | Bookmark Manager",
	},
	description: "Kelola semua bookmark Anda dengan mudah dan terorganisir",
	openGraph: {
		type: "website",
		locale: "id_ID",
		url: "/",
		siteName: "Bookmark Manager",
		title: "Bookmark Manager",
		description: "Kelola semua bookmark Anda dengan mudah dan terorganisir",
	},
	twitter: {
		card: "summary_large_image",
		title: "Bookmark Manager",
		description: "Kelola semua bookmark Anda dengan mudah dan terorganisir",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="id" suppressHydrationWarning>
			<body
				className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen`}>
				<ThemeProvider>
					<QueryProvider>
						<AuthProvider>
							<Navbar />
							<main className="min-h-screen">{children}</main>
							<QuickAddBookmark />
							<ToastProvider />
						</AuthProvider>
					</QueryProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
