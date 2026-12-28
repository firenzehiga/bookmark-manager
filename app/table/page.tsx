"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
	Table2,
	RefreshCw,
	LayoutGrid,
	Search,
	X,
	ExternalLink,
	Eye,
	Trash2,
	Database,
	Bookmark as BookmarkIcon,
} from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { BOOKMARK_CATEGORIES } from "@/types/bookmark";
import TableSkeleton from "@/components/shared/skeleton/TableSkeleton";
import {
	CategoryBadge,
	CategoryIcon,
	VisibilityBadge,
	NbButton,
} from "@/components/ui/NeubrutalUI";
import {
	useBookmarks,
	useDeleteBookmark,
	useRefreshBookmarks,
} from "@/hooks/useBookmarks";
import { cn } from "@/lib/utils";

export default function BookmarksTablePage() {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedCategory, setSelectedCategory] = useState<string>("all");
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);

	const { data: bookmarks = [], isLoading, isFetching } = useBookmarks();
	const deleteBookmark = useDeleteBookmark();
	const refreshBookmarks = useRefreshBookmarks();

	const filteredBookmarks = useMemo(() => {
		let filtered = bookmarks;

		if (searchQuery) {
			const q = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(bookmark) =>
					bookmark.title.toLowerCase().includes(q) ||
					bookmark.description?.toLowerCase().includes(q) ||
					bookmark.url.toLowerCase().includes(q)
			);
		}

		if (selectedCategory !== "all") {
			filtered = filtered.filter((bookmark) =>
				bookmark.tags?.includes(selectedCategory)
			);
		}

		return filtered;
	}, [bookmarks, searchQuery, selectedCategory]);

	const uniqueCategories = useMemo(() => {
		const categories = new Set<string>();
		bookmarks.forEach((bookmark) => {
			bookmark.tags?.forEach((tag) => categories.add(tag));
		});
		return Array.from(categories);
	}, [bookmarks]);

	const handleDelete = (id: number) => {
		if (!window.confirm("Yakin ingin menghapus bookmark ini?")) return;
		deleteBookmark.mutate(id);
	};

	const handleRefresh = () => {
		try {
			refreshBookmarks();
			toast.success("Data bookmark diperbarui");
		} catch {
			toast.error("Gagal memperbarui data");
		}
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("id-ID", {
			day: "2-digit",
			month: "short",
			year: "numeric",
		});
	};

	const getDomain = (url: string) => {
		try {
			return new URL(url).hostname.replace("www.", "");
		} catch {
			return url;
		}
	};

	return (
		<ProtectedRoute redirectToHome={true}>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 space-y-6">
				{/* Header */}
				<header className="nb-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 rounded-xl border-2 border-nb-border bg-nb-secondary text-nb-ink flex items-center justify-center nb-shadow-sm shrink-0">
							<Table2 className="w-6 h-6" />
						</div>
						<div>
							<h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-nb-fg">
								Tabel Bookmark
							</h1>
							<p className="text-sm text-nb-fg-muted mt-0.5">
								Kelola koleksi bookmark dalam format tabel padat dan responsif.
							</p>
						</div>
					</div>

					<div className="flex flex-wrap items-center gap-2.5">
						<NbButton
							type="button"
							variant="primary"
							size="sm"
							onClick={handleRefresh}
							disabled={isFetching}>
							<RefreshCw
								className={cn("w-3.5 h-3.5", isFetching && "animate-spin-mechanical")}
							/>
							<span>{isFetching ? "Memuat..." : "Refresh"}</span>
						</NbButton>

						<Link
							href="/bookmarks"
							className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-xs font-bold nb-shadow-sm nb-press-sm">
							<LayoutGrid className="w-3.5 h-3.5" />
							<span>Grid View</span>
						</Link>
					</div>
				</header>

				{isLoading ? (
					<TableSkeleton />
				) : (
					<div className="space-y-6">
						{/* Filter Toolbar */}
						<div className="nb-card p-4 md:p-5 space-y-4">
							<div className="flex flex-col sm:flex-row gap-3">
								<div className="relative flex-1">
									<Search className="w-4 h-4 text-nb-fg-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
									<input
										type="text"
										placeholder="Cari judul, deskripsi, atau URL..."
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="nb-input w-full pl-10 pr-10 py-2.5 text-sm"
									/>
									{searchQuery && (
										<button
											type="button"
											onClick={() => setSearchQuery("")}
											aria-label="Hapus pencarian"
											className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-nb-fg-muted hover:text-nb-fg hover:bg-nb-surface-mid cursor-pointer">
											<X className="w-3.5 h-3.5" />
										</button>
									)}
								</div>

								{/* Cache status pill */}
								<div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-nb-border bg-nb-surface-mid font-mono text-xs text-nb-fg shrink-0">
									<Database className="w-3.5 h-3.5" />
									<span className="tabular-nums-mono font-bold">
										{filteredBookmarks.length}/{bookmarks.length}
									</span>
									<span className="text-nb-fg-muted">
										{isFetching
											? "Syncing"
											: deleteBookmark.isPending
											? "Menghapus"
											: "Cached"}
									</span>
								</div>
							</div>

							{/* Category Pills */}
							<div className="flex flex-wrap items-center gap-2">
								<button
									type="button"
									onClick={() => setSelectedCategory("all")}
									className={cn(
										"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-nb-border font-heading text-xs font-bold cursor-pointer nb-press-sm",
										selectedCategory === "all"
											? "bg-nb-fg text-nb-bg nb-shadow-sm"
											: "bg-nb-surface text-nb-fg hover:bg-nb-surface-mid"
									)}>
									Semua
								</button>

								{BOOKMARK_CATEGORIES.filter(
									(c) =>
										uniqueCategories.length === 0 ||
										uniqueCategories.includes(c.id)
								).map((cat) => {
									const isActive = selectedCategory === cat.id;
									return (
										<button
											key={cat.id}
											type="button"
											onClick={() =>
												setSelectedCategory(isActive ? "all" : cat.id)
											}
											className={cn(
												"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-nb-border font-heading text-xs font-bold cursor-pointer nb-press-sm",
												isActive
													? `${cat.badgeClass} nb-shadow-sm`
													: "bg-nb-surface text-nb-fg hover:bg-nb-surface-mid"
											)}>
											<CategoryIcon name={cat.icon} className="w-3.5 h-3.5" />
											<span>{cat.label}</span>
										</button>
									);
								})}
							</div>
						</div>

						{/* Data Table */}
						<div className="nb-card overflow-hidden">
							{filteredBookmarks.length === 0 ? (
								<div className="text-center py-14 px-6">
									<div className="w-14 h-14 mx-auto mb-4 rounded-2xl border-2 border-nb-border bg-nb-primary text-nb-ink flex items-center justify-center nb-shadow-sm">
										<BookmarkIcon className="w-7 h-7" />
									</div>
									<h3 className="font-heading text-xl font-extrabold text-nb-fg mb-1">
										{searchQuery || selectedCategory !== "all"
											? "Tidak ada bookmark yang cocok"
											: "Belum ada bookmark"}
									</h3>
									<p className="text-sm text-nb-fg-muted">
										{searchQuery || selectedCategory !== "all"
											? "Coba ubah filter atau kata kunci pencarian Anda."
											: "Tambahkan bookmark pertama Anda melalui halaman Bookmarks."}
									</p>
								</div>
							) : (
								<div className="overflow-x-auto">
									<table className="w-full text-left border-collapse">
										<thead className="bg-nb-surface-mid border-b-2 border-nb-border">
											<tr>
												<th className="p-4 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg">
													Judul
												</th>
												<th className="p-4 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg hidden md:table-cell">
													Domain / URL
												</th>
												<th className="p-4 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg hidden lg:table-cell">
													Kategori
												</th>
												<th className="p-4 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg hidden sm:table-cell">
													Status
												</th>
												<th className="p-4 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg hidden xl:table-cell">
													Tanggal
												</th>
												<th className="p-4 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg text-center">
													Aksi
												</th>
											</tr>
										</thead>
										<tbody className="divide-y-2 divide-nb-border/15">
											{filteredBookmarks.map((bookmark) => (
												<tr
													key={bookmark.id}
													className="hover:bg-nb-surface-mid/60 transition-colors">
													<td className="p-4 max-w-xs">
														<p className="font-heading font-bold text-sm text-nb-fg line-clamp-1">
															{bookmark.title}
														</p>
														{bookmark.description && (
															<p className="text-xs text-nb-fg-muted line-clamp-1 mt-0.5">
																{bookmark.description}
															</p>
														)}
														<div className="md:hidden mt-1.5">
															<a
																href={bookmark.url}
																target="_blank"
																rel="noopener noreferrer"
																className="inline-flex items-center gap-1 font-mono text-[11px] text-nb-fg underline">
																<span className="truncate max-w-[180px]">
																	{getDomain(bookmark.url)}
																</span>
																<ExternalLink className="w-3 h-3 shrink-0" />
															</a>
														</div>
													</td>

													<td className="p-4 hidden md:table-cell">
														<a
															href={bookmark.url}
															target="_blank"
															rel="noopener noreferrer"
															className="inline-flex items-center gap-1.5 font-mono text-xs text-nb-fg hover:underline max-w-[220px]">
															<span className="truncate">
																{getDomain(bookmark.url)}
															</span>
															<ExternalLink className="w-3.5 h-3.5 shrink-0" />
														</a>
													</td>

													<td className="p-4 hidden lg:table-cell">
														{bookmark.tags && bookmark.tags.length > 0 ? (
															<div className="flex flex-wrap gap-1.5">
																{bookmark.tags.slice(0, 2).map((tagId) => (
																	<CategoryBadge
																		key={tagId}
																		tagId={tagId}
																		size="xs"
																	/>
																))}
																{bookmark.tags.length > 2 && (
																	<span className="font-mono text-[11px] font-bold text-nb-fg-muted self-center">
																		+{bookmark.tags.length - 2}
																	</span>
																)}
															</div>
														) : (
															<span className="font-mono text-xs text-nb-fg-muted">
																-
															</span>
														)}
													</td>

													<td className="p-4 hidden sm:table-cell">
														<VisibilityBadge
															isPublic={Boolean(bookmark.is_public)}
														/>
													</td>

													<td className="p-4 hidden xl:table-cell">
														<span className="font-mono text-xs text-nb-fg-muted tabular-nums-mono whitespace-nowrap">
															{formatDate(bookmark.created_at)}
														</span>
													</td>

													<td className="p-4">
														<div className="flex items-center justify-center gap-1.5">
															<a
																href={bookmark.url}
																target="_blank"
																rel="noopener noreferrer"
																title="Buka Link"
																aria-label="Buka Link"
																className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-secondary text-nb-on-secondary nb-shadow-sm nb-press-sm">
																<ExternalLink className="w-3.5 h-3.5" />
															</a>
															<button
																type="button"
																onClick={() => setPreviewUrl(bookmark.url)}
																title="Preview"
																aria-label="Preview"
																className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
																<Eye className="w-3.5 h-3.5" />
															</button>
															<button
																type="button"
																onClick={() => handleDelete(bookmark.id)}
																title="Hapus"
																aria-label="Hapus"
																className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface text-nb-error hover:bg-nb-error hover:text-nb-on-error nb-shadow-sm nb-press-sm cursor-pointer transition-colors">
																<Trash2 className="w-3.5 h-3.5" />
															</button>
														</div>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							)}
						</div>
					</div>
				)}

				{/* Preview Modal */}
				{previewUrl && (
					<div
						className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4"
						onClick={() => setPreviewUrl(null)}>
						<div
							onClick={(e) => e.stopPropagation()}
							className="nb-modal w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
							<div className="flex items-center justify-between gap-3 px-5 py-4 bg-nb-primary border-b-2 border-nb-border">
								<h3 className="font-heading text-base font-extrabold text-nb-ink">
									Preview Website
								</h3>
								<button
									type="button"
									onClick={() => setPreviewUrl(null)}
									aria-label="Tutup"
									className="w-8 h-8 inline-flex items-center justify-center rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
									<X className="w-4 h-4" />
								</button>
							</div>
							<div className="p-5 space-y-3 overflow-y-auto">
								<div className="flex items-center justify-between gap-2 text-xs">
									<span className="font-mono text-nb-fg-muted truncate">
										{previewUrl}
									</span>
									<a
										href={previewUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-nb-border bg-nb-secondary text-nb-on-secondary font-heading font-bold nb-shadow-sm shrink-0">
										<ExternalLink className="w-3.5 h-3.5" />
										<span>Buka Tab Baru</span>
									</a>
								</div>
								<iframe
									src={previewUrl}
									className="w-full h-[26rem] rounded-xl border-2 border-nb-border bg-white"
									title="Website Preview"
								/>
							</div>
						</div>
					</div>
				)}
			</div>
		</ProtectedRoute>
	);
}
