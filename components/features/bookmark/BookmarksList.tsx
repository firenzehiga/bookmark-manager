"use client";

import { useState, useMemo } from "react";
import {
	AlertTriangle,
	Bookmark as BookmarkIcon,
	ChevronDown,
	ChevronUp,
} from "lucide-react";
import { BookmarkCard } from "./BookmarkCard";
import { BookmarkFilter } from "../../shared/ui/BookmarkFilter";
import BookmarkSkeleton from "@/components/shared/skeleton/BookmarkSkeleton";
import { NbButton } from "@/components/ui/NeubrutalUI";
import { useBookmarks, useDeleteBookmark } from "@/hooks/useBookmarks";

export function BookmarksList() {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedCategory, setSelectedCategory] = useState<string>("all");
	const [visibleData, setVisibleData] = useState(6);

	const { data: bookmarks = [], isLoading, error } = useBookmarks();
	const deleteBookmarkMutation = useDeleteBookmark();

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

	const getUniqueCategories = useMemo(() => {
		const categories = new Set<string>();
		bookmarks.forEach((bookmark) => {
			bookmark.tags?.forEach((tag) => categories.add(tag));
		});
		return Array.from(categories);
	}, [bookmarks]);

	const handleDelete = (id: number) => {
		deleteBookmarkMutation.mutate(id);
	};

	if (isLoading && bookmarks.length === 0) {
		return (
			<div className="space-y-6">
				<div className="nb-card p-5 h-28" />
				<div className="grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
					{[...Array(6)].map((_, i) => (
						<BookmarkSkeleton key={i} />
					))}
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="nb-card p-10 text-center max-w-lg mx-auto">
				<div className="w-14 h-14 mx-auto mb-4 rounded-2xl border-2 border-nb-border bg-nb-error text-nb-on-error flex items-center justify-center nb-shadow-md">
					<AlertTriangle className="w-7 h-7" />
				</div>
				<h3 className="font-heading text-xl font-extrabold text-nb-fg mb-2">
					Gagal memuat bookmark
				</h3>
				<p className="text-sm text-nb-fg-muted">
					Coba refresh halaman atau periksa koneksi internet Anda.
				</p>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<BookmarkFilter
				searchQuery={searchQuery}
				selectedCategory={selectedCategory}
				availableCategories={getUniqueCategories}
				filteredCount={filteredBookmarks.length}
				totalCount={bookmarks.length}
				onSearchChange={setSearchQuery}
				onCategoryChange={setSelectedCategory}
			/>

			{filteredBookmarks.length === 0 ? (
				<div className="nb-card p-12 text-center">
					<div className="w-16 h-16 mx-auto mb-4 rounded-2xl border-2 border-nb-border bg-nb-primary text-nb-ink flex items-center justify-center nb-shadow-md">
						<BookmarkIcon className="w-8 h-8" />
					</div>
					<h3 className="font-heading text-xl font-extrabold text-nb-fg mb-2">
						{searchQuery || selectedCategory !== "all"
							? "Tidak ada bookmark yang cocok"
							: "Belum ada bookmark tersimpan"}
					</h3>
					<p className="text-sm text-nb-fg-muted max-w-md mx-auto">
						{searchQuery || selectedCategory !== "all"
							? "Coba ubah filter kategori atau kata kunci pencarian Anda."
							: 'Klik tombol "+ Tambah Bookmark" di atas atau tombol "+" di pojok kanan bawah untuk mulai menyimpan.'}
					</p>
				</div>
			) : (
				<>
					<div className="grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
						{filteredBookmarks.slice(0, visibleData).map((bookmark, index) => (
							<BookmarkCard
								key={bookmark.id}
								bookmark={bookmark}
								onDelete={handleDelete}
								index={index}
							/>
						))}
					</div>

					{filteredBookmarks.length > 6 && (
						<div className="flex justify-center pt-2">
							{visibleData < filteredBookmarks.length ? (
								<NbButton
									type="button"
									variant="secondary"
									size="md"
									onClick={() => setVisibleData((prev) => prev + 9)}>
									<ChevronDown className="w-4 h-4" />
									<span>
										Muat Lebih Banyak ({filteredBookmarks.length - visibleData}{" "}
										lainnya)
									</span>
								</NbButton>
							) : (
								<NbButton
									type="button"
									variant="secondary"
									size="md"
									onClick={() => setVisibleData(6)}>
									<ChevronUp className="w-4 h-4" />
									<span>Tampilkan Lebih Sedikit</span>
								</NbButton>
							)}
						</div>
					)}
				</>
			)}
		</div>
	);
}
