"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	Home,
	Bookmark,
	Table2,
	BarChart3,
	ArrowUpDown,
	LogOut,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "../shared/AuthModal";
import { ThemeToggle } from "@/components/ui/NeubrutalUI";
import { cn } from "@/lib/utils";

const WORKSPACE_LINKS = [
	{ name: "Home", href: "/", icon: Home },
	{ name: "Bookmarks", href: "/bookmarks", icon: Bookmark },
	{ name: "Table", href: "/table", icon: Table2 },
	{ name: "Analytics", href: "/analytics", icon: BarChart3 },
	{ name: "Import / Export", href: "/import-export", icon: ArrowUpDown },
];

export function Navbar() {
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [showAuthModal, setShowAuthModal] = useState(false);
	const pathname = usePathname();
	const { user, signOut, loading } = useAuth();

	const handleSignOut = async () => {
		try {
			await signOut();
			setIsProfileOpen(false);
		} catch (error) {
			console.error("Error signing out:", error);
		}
	};

	return (
		<>
			{/* Floating Top-Right Controls (no full-width navbar bar) */}
			<div className="fixed top-4 right-4 sm:top-5 sm:right-6 z-40 flex items-center gap-2.5">
				<ThemeToggle />

				{loading ? (
					<div className="h-9 w-24 rounded-full border-2 border-nb-border bg-nb-surface-mid nb-shadow-sm" />
				) : user ? (
					<div className="relative">
						<button
							type="button"
							onClick={() => setIsProfileOpen((prev) => !prev)}
							className="inline-flex items-center gap-2 px-3.5 py-1.5 h-9 rounded-full bg-nb-surface text-nb-fg border-2 border-nb-border nb-shadow-sm nb-press-sm font-heading font-bold text-xs cursor-pointer">
							<span className="w-5 h-5 rounded-full bg-nb-primary text-nb-ink border border-nb-border inline-flex items-center justify-center text-[11px] font-extrabold">
								{user.email?.charAt(0).toUpperCase() || "U"}
							</span>
							<span className="hidden sm:inline max-w-28 truncate">
								{user.email?.split("@")[0]}
							</span>
						</button>

						{isProfileOpen && (
							<>
								<div
									className="fixed inset-0 z-40"
									onClick={() => setIsProfileOpen(false)}
								/>
								<div className="absolute right-0 mt-2 w-60 nb-card p-2 z-50">
									<div className="px-3 py-2.5 border-b-2 border-nb-border mb-1.5">
										<p className="text-[11px] font-heading font-bold uppercase tracking-wider text-nb-muted">
											Masuk sebagai
										</p>
										<p className="text-xs font-mono font-semibold text-nb-fg truncate mt-0.5">
											{user.email}
										</p>
									</div>

									<div className="space-y-0.5">
										{WORKSPACE_LINKS.map((item) => {
											const Icon = item.icon;
											const isActive = pathname === item.href;
											return (
												<Link
													key={item.href}
													href={item.href}
													onClick={() => setIsProfileOpen(false)}
													className={cn(
														"flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-xs font-heading font-bold transition-colors",
														isActive
															? "bg-nb-primary text-nb-ink border-2 border-nb-border"
															: "text-nb-fg hover:bg-nb-surface-mid border-2 border-transparent"
													)}>
													<Icon className="w-4 h-4 shrink-0" />
													<span>{item.name}</span>
												</Link>
											);
										})}
									</div>

									<div className="mt-1.5 pt-1.5 border-t-2 border-nb-border">
										<button
											type="button"
											onClick={handleSignOut}
											className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-xs font-heading font-bold text-nb-on-error-container hover:bg-nb-error-container cursor-pointer">
											<LogOut className="w-4 h-4 shrink-0" />
											<span>Sign Out</span>
										</button>
									</div>
								</div>
							</>
						)}
					</div>
				) : (
					<button
						type="button"
						onClick={() => setShowAuthModal(true)}
						className="inline-flex items-center justify-center px-4 h-9 rounded-full bg-nb-primary text-nb-ink border-2 border-nb-border nb-shadow-sm nb-press-sm font-heading font-extrabold text-xs cursor-pointer">
						Masuk
					</button>
				)}
			</div>

			<AuthModal
				isOpen={showAuthModal}
				onClose={() => setShowAuthModal(false)}
			/>
		</>
	);
}
