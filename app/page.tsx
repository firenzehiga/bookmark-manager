"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
	ArrowRight,
	Bookmark as BookmarkIcon,
	Layers,
	Cloud,
	BarChart3,
	Globe,
	Compass,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { usePublicBookmarks, useBookmarks } from "@/hooks/useBookmarks";
import { AuthModal } from "@/components/shared/AuthModal";
import { CategorySelector } from "@/components/shared/CategorySelector";
import { BookmarkMarquee } from "@/components/shared/ui/BookmarkMarquee";
import BookmarkSkeleton from "@/components/shared/skeleton/BookmarkSkeleton";
import { BrandLogo, NbButton } from "@/components/ui/NeubrutalUI";

const FEATURES = [
	{
		icon: Layers,
		bg: "bg-nb-primary",
		title: "Kategori & Filter Cepat",
		desc: "Kelompokkan link ke 6 kategori jelas, cari berdasarkan judul atau domain, dan pindah antara tampilan Grid & Tabel kapan saja.",
	},
	{
		icon: Cloud,
		bg: "bg-nb-secondary",
		title: "Cloud Sync & Quick Add",
		desc: "Tersimpan aman di Supabase dengan auto-fetch judul halaman dan kontrol visibilitas Public atau Private per bookmark.",
	},
	{
		icon: BarChart3,
		bg: "bg-nb-mint",
		title: "Analytics & Portabilitas",
		desc: "Pantau statistik bulanan, distribusi tag, domain teratas, serta backup penuh dalam format JSON maupun Netscape HTML.",
	},
];

export default function Home() {
	const [showAuthModal, setShowAuthModal] = useState(false);
	const [selectedCategoryForPublic, setSelectedCategoryForPublic] = useState<
		string[]
	>([]);
	const { user, loading: authLoading } = useAuth();

	const { data: publicBookmarks = [], isLoading: loadingPublic } =
		usePublicBookmarks();
	const { data: userBookmarks = [] } = useBookmarks();

	const handleStartNow = useCallback(
		(e: React.MouseEvent<HTMLAnchorElement>) => {
			if (!user) {
				e.preventDefault();
				setShowAuthModal(true);
			}
		},
		[user]
	);

	const filteredPublicBookmarks = useMemo(() => {
		if (selectedCategoryForPublic.length === 0) return publicBookmarks;
		const activeCat = selectedCategoryForPublic[0];
		return publicBookmarks.filter((b) => b.tags?.includes(activeCat));
	}, [publicBookmarks, selectedCategoryForPublic]);

	if (authLoading) {
		return (
			<div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
				<div className="nb-card px-8 py-7 flex flex-col items-center gap-3 text-center">
					<div className="w-10 h-10 rounded-full border-[3px] border-nb-border border-t-nb-primary animate-spin-mechanical" />
					<p className="font-heading text-sm font-extrabold text-nb-fg">
						Memverifikasi sesi...
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen flex flex-col">
			<main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 space-y-16">
				{/* Hero Section with Centered Brand Lockup (Logo + App Name) */}
				<section className="text-center max-w-3xl mx-auto space-y-6">
					<motion.div
						initial={{ scale: 0.8, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ type: "spring", stiffness: 260, damping: 18 }}
						className="flex items-center justify-center gap-3.5">
						<motion.div
							whileHover={{ scale: 1.12, rotate: 6 }}
							whileTap={{ scale: 0.94 }}
							className="animate-nb-float cursor-pointer shrink-0">
							<BrandLogo size={72} />
						</motion.div>
						<div className="text-left">
							<p className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-nb-fg leading-none">
								Bookmark
							</p>
							<p className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-nb-fg leading-tight">
								Manager
							</p>
						</div>
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, delay: 0.08 }}
						className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-nb-fg leading-[1.08]">
						Simpan, Kelola &amp; Temukan{" "}
						<motion.span
							initial={{ opacity: 0, scale: 0.92, rotate: -1.5 }}
							animate={{ opacity: 1, scale: 1, rotate: -1 }}
							whileHover={{ rotate: 0, scale: 1.03 }}
							transition={{
								type: "spring",
								stiffness: 280,
								damping: 18,
								delay: 0.16,
							}}
							className="inline-block px-3.5 py-1 mt-1.5 rounded-xl border-2 border-nb-border bg-nb-invert-bg text-nb-invert-fg nb-shadow-md">
							Link Penting Anda
						</motion.span>
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, delay: 0.2 }}
						className="text-base sm:text-lg text-nb-fg-muted max-w-2xl mx-auto leading-relaxed">
						Satu workspace rapi dengan kategori terstruktur, tampilan Grid &amp;
						Tabel, analitik domain, serta sinkronisasi cloud real-time.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, delay: 0.28 }}
						className="flex flex-wrap items-center justify-center gap-3 pt-2">
						<motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
							<Link
								href="/bookmarks"
								onClick={handleStartNow}
								className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-nb-border bg-nb-primary text-nb-on-primary font-heading text-base font-extrabold nb-shadow-md nb-press">
								<BookmarkIcon className="w-5 h-5" />
								<span>{user ? "Buka Workspace" : "Mulai Sekarang"}</span>
								<ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
							</Link>
						</motion.div>

						<motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
							<a
								href="#public-showcase"
								className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-base font-bold nb-shadow-md nb-press">
								<Compass className="w-5 h-5" />
								<span>Jelajahi Publik</span>
							</a>
						</motion.div>
					</motion.div>
				</section>

				{/* Feature Bento Grid */}
				<section className="grid grid-cols-1 md:grid-cols-3 gap-5">
					{FEATURES.map((feat, i) => {
						const Icon = feat.icon;
						return (
							<motion.div
								key={feat.title}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.35, delay: 0.12 + i * 0.08 }}
								className="nb-card nb-card-hover p-6 space-y-3">
								<div
									className={`w-11 h-11 rounded-xl border-2 border-nb-border ${feat.bg} text-nb-ink flex items-center justify-center nb-shadow-sm`}>
									<Icon className="w-5 h-5" />
								</div>
								<h2 className="font-heading text-lg font-extrabold text-nb-fg">
									{feat.title}
								</h2>
								<p className="text-sm text-nb-fg-muted leading-relaxed">
									{feat.desc}
								</p>
							</motion.div>
						);
					})}
				</section>

				{/* Logged-in User Recent Bookmarks (Rolling Marquee) */}
				{user && userBookmarks.length > 0 && (
					<motion.section
						initial={{ opacity: 0, y: 18 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.4 }}
						className="space-y-4">
						<div className="flex flex-wrap items-center justify-between gap-3">
							<div>
								<h2 className="font-heading text-2xl font-extrabold text-nb-fg">
									Bookmark Terbaru Anda
								</h2>
								<p className="text-sm text-nb-fg-muted">
									Hover kartu untuk berhenti sejenak atau klik langsung untuk
									membuka link
								</p>
							</div>
							<Link
								href="/bookmarks"
								className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-xs font-bold nb-shadow-sm nb-press-sm">
								<span>Lihat Semua ({userBookmarks.length})</span>
								<ArrowRight className="w-3.5 h-3.5" />
							</Link>
						</div>

						<BookmarkMarquee
							bookmarks={userBookmarks.slice(0, 12)}
							dualRow={false}
						/>
					</motion.section>
				)}

				{/* Public Bookmarks Showcase (Rolling Dual-Row Marquee + Filter) */}
				<motion.section
					id="public-showcase"
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.1 }}
					transition={{ duration: 0.4 }}
					className="space-y-5 scroll-mt-24">
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
						<div>
							<span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border-2 border-nb-border bg-nb-mint text-nb-ink font-mono text-[11px] font-bold uppercase nb-shadow-sm mb-2">
								<Globe className="w-3 h-3" />
								<span>Community Feed</span>
							</span>
							<h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-nb-fg">
								Public Bookmarks
							</h2>
							<p className="text-sm text-nb-fg-muted mt-1">
								Koleksi link yang dibagikan secara publik, filter langsung per
								kategori.
							</p>
						</div>

						{selectedCategoryForPublic.length > 0 && (
							<NbButton
								type="button"
								variant="secondary"
								size="sm"
								onClick={() => setSelectedCategoryForPublic([])}>
								Reset Filter
							</NbButton>
						)}
					</div>

					{/* Category Filter Card */}
					<div className="nb-card p-4 sm:p-5">
						<CategorySelector
							selectedTags={selectedCategoryForPublic}
							onTagToggle={(tagId) => {
								setSelectedCategoryForPublic((prev) => {
									if (prev.length === 1 && prev[0] === tagId) return [];
									return [tagId];
								});
							}}
							singleSelect
							showTags={false}
						/>
					</div>

					{/* Rolling Public Cards */}
					{loadingPublic ? (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
							{[...Array(3)].map((_, i) => (
								<BookmarkSkeleton key={i} />
							))}
						</div>
					) : filteredPublicBookmarks.length === 0 ? (
						<div className="nb-card p-10 text-center">
							<div className="w-12 h-12 mx-auto mb-3 rounded-xl border-2 border-nb-border bg-nb-surface-mid flex items-center justify-center">
								<Globe className="w-6 h-6 text-nb-fg" />
							</div>
							<p className="font-heading text-base font-extrabold text-nb-fg">
								Belum ada bookmark publik pada kategori ini
							</p>
							<p className="text-xs text-nb-fg-muted mt-1">
								Coba pilih kategori lain atau reset filter di atas.
							</p>
						</div>
					) : (
						<BookmarkMarquee
							bookmarks={filteredPublicBookmarks.slice(0, 16)}
							dualRow
						/>
					)}
				</motion.section>
			</main>

			{/* Footer */}
			<footer className="border-t-2 border-nb-border bg-nb-surface mt-12">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
					<div className="flex items-center gap-2.5">
						<BrandLogo size={24} />
						<span className="font-heading text-sm font-extrabold text-nb-fg">
							Bookmark Manager
						</span>
					</div>
					<p className="font-mono text-xs text-nb-fg-muted">
						Crafted by @frenzehiga_ · Neubrutalism Design System
					</p>
				</div>
			</footer>

			<AuthModal
				isOpen={showAuthModal}
				onClose={() => setShowAuthModal(false)}
			/>
		</div>
	);
}
