"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
	BarChart3,
	Bookmark,
	Tag,
	Calendar,
	TrendingUp,
	ArrowLeft,
	Globe,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { AnalyticsData } from "@/types/analytics";
import { BOOKMARK_CATEGORIES } from "@/types/bookmark";
import { CategoryBadge } from "@/components/ui/NeubrutalUI";
import AnalyticSkeleton from "@/components/shared/skeleton/AnalyticSkeleton";

const BAR_PALETTE = [
	"#00D2FF",
	"#7E30E1",
	"#FFDC60",
	"#4ADE80",
	"#FFA2D2",
	"#FF4B13",
];

export default function AnalyticsPage() {
	const { user } = useAuth();
	const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (user && !analytics) {
			fetchAnalytics();
		}
	}, [user]); // eslint-disable-line react-hooks/exhaustive-deps

	const fetchAnalytics = async () => {
		try {
			setLoading(true);

			const { data: allBookmarks, error: totalError } = await supabase
				.from("bookmarks")
				.select("*")
				.eq("user_id", user?.id);

			if (totalError) throw totalError;

			const currentMonth = new Date();
			currentMonth.setDate(1);
			const { data: monthlyBookmarks, error: monthlyError } = await supabase
				.from("bookmarks")
				.select("*")
				.eq("user_id", user?.id)
				.gte("created_at", currentMonth.toISOString());

			if (monthlyError) throw monthlyError;

			const tagCounts: { [key: string]: number } = {};
			allBookmarks?.forEach((bookmark) => {
				bookmark.tags?.forEach((tag: string) => {
					tagCounts[tag] = (tagCounts[tag] || 0) + 1;
				});
			});

			const topTags = Object.entries(tagCounts)
				.map(([tag, count]) => ({ tag, count }))
				.sort((a, b) => b.count - a.count)
				.slice(0, 5);

			const monthlyStats = [];
			for (let i = 5; i >= 0; i--) {
				const date = new Date();
				date.setMonth(date.getMonth() - i);
				const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
				const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);

				const { data: monthData } = await supabase
					.from("bookmarks")
					.select("id")
					.eq("user_id", user?.id)
					.gte("created_at", monthStart.toISOString())
					.lte("created_at", monthEnd.toISOString());

				monthlyStats.push({
					month: date.toLocaleDateString("id-ID", {
						month: "short",
						year: "2-digit",
					}),
					count: monthData?.length || 0,
				});
			}

			const domainCounts: { [key: string]: number } = {};
			allBookmarks?.forEach((bookmark) => {
				try {
					const url = new URL(bookmark.url);
					const domain = url.hostname.replace("www.", "");
					domainCounts[domain] = (domainCounts[domain] || 0) + 1;
				} catch {
					// Skip invalid URLs
				}
			});

			const topDomains = Object.entries(domainCounts)
				.map(([domain, count]) => ({ domain, count }))
				.sort((a, b) => b.count - a.count)
				.slice(0, 8);

			setAnalytics({
				totalBookmarks: allBookmarks?.length || 0,
				bookmarksThisMonth: monthlyBookmarks?.length || 0,
				topTags,
				monthlyStats,
				topDomains,
			});
		} catch (error) {
			console.error("Error fetching analytics:", error);
		} finally {
			setLoading(false);
		}
	};

	const monthlyMax = analytics
		? Math.max(1, ...analytics.monthlyStats.map((m) => m.count))
		: 1;
	const avgPerMonth =
		analytics && analytics.monthlyStats.length > 0
			? Math.round(
					analytics.monthlyStats.reduce((acc, curr) => acc + curr.count, 0) /
						analytics.monthlyStats.length
			  )
			: 0;

	return (
		<ProtectedRoute>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 space-y-6">
				{/* Header */}
				<header className="nb-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 rounded-xl border-2 border-nb-border bg-nb-pink text-nb-ink flex items-center justify-center nb-shadow-sm shrink-0">
							<BarChart3 className="w-6 h-6" />
						</div>
						<div>
							<h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-nb-fg">
								Analytics Dashboard
							</h1>
							<p className="text-sm text-nb-fg-muted mt-0.5">
								Statistik tren penyimpanan, kategori teratas, dan domain favorit
								Anda.
							</p>
						</div>
					</div>

					<Link
						href="/bookmarks"
						className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-xs font-bold nb-shadow-sm nb-press-sm self-start sm:self-auto">
						<ArrowLeft className="w-3.5 h-3.5" />
						<span>Kembali ke Bookmarks</span>
					</Link>
				</header>

				{loading ? (
					<AnalyticSkeleton />
				) : analytics ? (
					<div className="space-y-6">
						{/* 4 KPI Cards */}
						<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
							<div className="nb-card p-5 space-y-3">
								<div className="flex items-center justify-between">
									<span className="font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg-muted">
										Total Bookmarks
									</span>
									<span className="w-9 h-9 rounded-xl border-2 border-nb-border bg-nb-primary text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
										<Bookmark className="w-4 h-4" />
									</span>
								</div>
								<p className="font-heading text-4xl font-extrabold text-nb-fg tabular-nums-mono">
									{analytics.totalBookmarks}
								</p>
								<p className="font-mono text-[11px] text-nb-fg-muted">
									Seluruh koleksi tersimpan
								</p>
							</div>

							<div className="nb-card p-5 space-y-3">
								<div className="flex items-center justify-between">
									<span className="font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg-muted">
										Bulan Ini
									</span>
									<span className="w-9 h-9 rounded-xl border-2 border-nb-border bg-nb-mint text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
										<Calendar className="w-4 h-4" />
									</span>
								</div>
								<p className="font-heading text-4xl font-extrabold text-nb-fg tabular-nums-mono">
									{analytics.bookmarksThisMonth}
								</p>
								<p className="font-mono text-[11px] text-nb-fg-muted">
									Link baru bulan berjalan
								</p>
							</div>

							<div className="nb-card p-5 space-y-3">
								<div className="flex items-center justify-between">
									<span className="font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg-muted">
										Kategori Aktif
									</span>
									<span className="w-9 h-9 rounded-xl border-2 border-nb-border bg-nb-secondary text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
										<Tag className="w-4 h-4" />
									</span>
								</div>
								<p className="font-heading text-4xl font-extrabold text-nb-fg tabular-nums-mono">
									{analytics.topTags.length}
								</p>
								<p className="font-mono text-[11px] text-nb-fg-muted">
									Tag paling sering dipakai
								</p>
							</div>

							<div className="nb-card p-5 space-y-3">
								<div className="flex items-center justify-between">
									<span className="font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg-muted">
										Rata-rata / Bulan
									</span>
									<span className="w-9 h-9 rounded-xl border-2 border-nb-border bg-nb-pink text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
										<TrendingUp className="w-4 h-4" />
									</span>
								</div>
								<p className="font-heading text-4xl font-extrabold text-nb-fg tabular-nums-mono">
									{avgPerMonth}
								</p>
								<p className="font-mono text-[11px] text-nb-fg-muted">
									6 bulan terakhir
								</p>
							</div>
						</section>

						{/* Charts Row */}
						<section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
							{/* 6-Month Solid Neubrutalist Vertical Bar Chart */}
							<div className="nb-card p-6 flex flex-col">
								<div className="flex items-center justify-between mb-6">
									<div>
										<h2 className="font-heading text-lg font-extrabold text-nb-fg">
											Aktivitas 6 Bulan Terakhir
										</h2>
										<p className="text-xs text-nb-fg-muted">
											Jumlah bookmark ditambahkan per bulan
										</p>
									</div>
									<span className="px-2.5 py-1 rounded-full border-2 border-nb-border bg-nb-surface-mid font-mono text-xs font-bold text-nb-fg tabular-nums-mono">
										Total:{" "}
										{analytics.monthlyStats.reduce((a, b) => a + b.count, 0)}
									</span>
								</div>

								<div className="flex-1 flex items-end gap-3 sm:gap-4 h-56 pt-6 pb-2 px-2 rounded-xl border-2 border-nb-border bg-nb-surface-mid">
									{analytics.monthlyStats.map((stat, idx) => {
										const pct = Math.max(
											8,
											Math.round((stat.count / monthlyMax) * 100)
										);
										return (
											<div
												key={stat.month}
												className="flex-1 h-full flex flex-col items-center justify-end gap-2">
												<span className="font-mono text-xs font-bold text-nb-fg tabular-nums-mono">
													{stat.count}
												</span>
												<motion.div
													initial={{ height: "0%" }}
													animate={{ height: `${pct}%` }}
													transition={{
														duration: 0.45,
														delay: idx * 0.06,
														ease: [0.22, 1, 0.36, 1],
													}}
													style={{
														backgroundColor:
															BAR_PALETTE[idx % BAR_PALETTE.length],
													}}
													className="w-full max-w-[44px] rounded-t-lg border-2 border-nb-border nb-shadow-sm"
												/>
												<span className="font-mono text-[10px] font-bold text-nb-fg-muted truncate">
													{stat.month}
												</span>
											</div>
										);
									})}
								</div>
							</div>

							{/* Top Tags Horizontal Progress Bars */}
							<div className="nb-card p-6 flex flex-col">
								<div className="mb-6">
									<h2 className="font-heading text-lg font-extrabold text-nb-fg">
										Top Kategori &amp; Tags
									</h2>
									<p className="text-xs text-nb-fg-muted">
										Distribusi 5 tag paling dominan di koleksi Anda
									</p>
								</div>

								{analytics.topTags.length === 0 ? (
									<div className="flex-1 flex items-center justify-center text-sm text-nb-fg-muted py-10">
										Belum ada tag yang digunakan.
									</div>
								) : (
									<div className="space-y-4">
										{analytics.topTags.map((tag, idx) => {
											const maxCount = Math.max(
												1,
												...analytics.topTags.map((t) => t.count)
											);
											const pct = Math.round((tag.count / maxCount) * 100);
											const catInfo = BOOKMARK_CATEGORIES.find(
												(c) => c.id === tag.tag
											);
											const fill =
												catInfo?.barColor ||
												BAR_PALETTE[idx % BAR_PALETTE.length];

											return (
												<div key={tag.tag} className="space-y-2">
													<div className="flex items-center justify-between gap-2">
														<CategoryBadge tagId={tag.tag} size="xs" />
														<span className="font-mono text-xs font-bold text-nb-fg tabular-nums-mono">
															{tag.count} link ({pct}%)
														</span>
													</div>
													<div className="w-full h-4 rounded-full border-2 border-nb-border bg-nb-surface-mid overflow-hidden">
														<motion.div
															initial={{ width: "0%" }}
															animate={{ width: `${pct}%` }}
															transition={{
																duration: 0.45,
																delay: idx * 0.06,
																ease: [0.22, 1, 0.36, 1],
															}}
															style={{
																backgroundColor: fill,
															}}
															className="h-full border-r-2 border-nb-border"
														/>
													</div>
												</div>
											);
										})}
									</div>
								)}
							</div>
						</section>

						{/* Top 8 Domains Rank Tiles */}
						<section className="nb-card p-6 space-y-5">
							<div className="flex flex-wrap items-center justify-between gap-2">
								<div>
									<h2 className="font-heading text-lg font-extrabold text-nb-fg">
										Domain yang Sering Disimpan
									</h2>
									<p className="text-xs text-nb-fg-muted">
										Peringkat sumber website paling aktif di workspace Anda
									</p>
								</div>
								{analytics.topDomains[0] && (
									<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-nb-border bg-nb-primary text-nb-ink font-mono text-xs font-bold nb-shadow-sm">
										<Globe className="w-3.5 h-3.5" />
										<span>Top: {analytics.topDomains[0].domain}</span>
									</span>
								)}
							</div>

							{analytics.topDomains.length === 0 ? (
								<div className="text-center py-8 text-sm text-nb-fg-muted">
									Belum ada domain tercatat.
								</div>
							) : (
								<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
									{analytics.topDomains.map((item, idx) => {
										const maxDom = Math.max(
											1,
											...analytics.topDomains.map((d) => d.count)
										);
										const pct = Math.round((item.count / maxDom) * 100);
										const fill = BAR_PALETTE[idx % BAR_PALETTE.length];

										return (
											<div
												key={item.domain}
												className="p-4 rounded-xl border-2 border-nb-border bg-nb-surface-mid space-y-2.5">
												<div className="flex items-center justify-between gap-2">
													<span
														style={{ backgroundColor: fill }}
														className="px-2 py-0.5 rounded-md border-2 border-nb-border font-mono text-[11px] font-bold text-nb-ink">
														#{String(idx + 1).padStart(2, "0")}
													</span>
													<span className="font-mono text-xs font-bold text-nb-fg tabular-nums-mono">
														{item.count} link
													</span>
												</div>
												<p className="font-mono text-xs font-bold text-nb-fg truncate">
													{item.domain}
												</p>
												<div className="w-full h-2.5 rounded-full border-2 border-nb-border bg-nb-surface overflow-hidden">
													<div
														style={{
															width: `${pct}%`,
															backgroundColor: fill,
														}}
														className="h-full"
													/>
												</div>
											</div>
										);
									})}
								</div>
							)}
						</section>
					</div>
				) : (
					<div className="nb-card p-10 text-center">
						<BarChart3 className="w-10 h-10 text-nb-fg-muted mx-auto mb-3" />
						<p className="font-heading text-base font-bold text-nb-fg">
							Gagal memuat data analytics
						</p>
					</div>
				)}
			</div>
		</ProtectedRoute>
	);
}
