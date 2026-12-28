"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X, LayoutGrid, Table2, Bookmark } from "lucide-react";
import { BOOKMARK_CATEGORIES } from "@/types/bookmark";
import { CategoryIcon } from "@/components/ui/NeubrutalUI";
import { cn } from "@/lib/utils";

interface BookmarkFilterProps {
	searchQuery: string;
	selectedCategory: string;
	availableCategories: string[];
	filteredCount: number;
	totalCount: number;
	onSearchChange: (query: string) => void;
	onCategoryChange: (category: string) => void;
}

export function BookmarkFilter({
	searchQuery,
	selectedCategory,
	availableCategories,
	filteredCount,
	totalCount,
	onSearchChange,
	onCategoryChange,
}: BookmarkFilterProps) {
	const pathname = usePathname();

	const categoriesToShow =
		availableCategories.length > 0
			? BOOKMARK_CATEGORIES.filter((c) => availableCategories.includes(c.id))
			: [...BOOKMARK_CATEGORIES];

	const customTags = availableCategories.filter(
		(id) => !BOOKMARK_CATEGORIES.some((c) => c.id === id)
	);

	return (
		<div className="nb-card p-4 md:p-5 space-y-4">
			{/* Top Row: Search + View Switch */}
			<div className="flex flex-col sm:flex-row gap-3">
				<div className="relative flex-1">
					<Search className="w-4 h-4 text-nb-fg-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
					<input
						type="text"
						placeholder="Cari judul, URL, deskripsi, atau domain..."
						value={searchQuery}
						onChange={(e) => onSearchChange(e.target.value)}
						className="nb-input w-full pl-10 pr-10 py-2.5 text-sm"
					/>
					{searchQuery && (
						<button
							type="button"
							onClick={() => onSearchChange("")}
							aria-label="Hapus pencarian"
							className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-nb-fg-muted hover:text-nb-fg hover:bg-nb-surface-mid cursor-pointer">
							<X className="w-3.5 h-3.5" />
						</button>
					)}
				</div>

				{/* Grid / Table Toggle */}
				<div className="inline-flex items-center p-1 rounded-full border-2 border-nb-border bg-nb-surface-mid nb-shadow-sm shrink-0 self-start sm:self-auto">
					<Link
						href="/bookmarks"
						className={cn(
							"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading text-xs font-bold transition-colors",
							pathname === "/bookmarks"
								? "bg-nb-primary text-nb-ink border-2 border-nb-border"
								: "text-nb-fg-muted hover:text-nb-fg border-2 border-transparent"
						)}>
						<LayoutGrid className="w-3.5 h-3.5" />
						<span>Grid</span>
					</Link>
					<Link
						href="/table"
						className={cn(
							"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading text-xs font-bold transition-colors",
							pathname === "/table"
								? "bg-nb-primary text-nb-ink border-2 border-nb-border"
								: "text-nb-fg-muted hover:text-nb-fg border-2 border-transparent"
						)}>
						<Table2 className="w-3.5 h-3.5" />
						<span>Table</span>
					</Link>
				</div>
			</div>

			{/* Bottom Row: Category Pills + Counter */}
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-wrap items-center gap-2">
					<button
						type="button"
						onClick={() => onCategoryChange("all")}
						className={cn(
							"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-nb-border font-heading text-xs font-bold cursor-pointer nb-press-sm",
							selectedCategory === "all"
								? "bg-nb-fg text-nb-bg nb-shadow-sm"
								: "bg-nb-surface text-nb-fg hover:bg-nb-surface-mid"
						)}>
						<span>Semua</span>
						<span className="tabular-nums-mono text-[11px] opacity-80">
							({totalCount})
						</span>
					</button>

					{categoriesToShow.map((cat) => {
						const isActive = selectedCategory === cat.id;
						return (
							<button
								key={cat.id}
								type="button"
								onClick={() =>
									onCategoryChange(isActive ? "all" : cat.id)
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

					{customTags.map((tagId) => {
						const isActive = selectedCategory === tagId;
						return (
							<button
								key={tagId}
								type="button"
								onClick={() =>
									onCategoryChange(isActive ? "all" : tagId)
								}
								className={cn(
									"inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-nb-border font-heading text-xs font-bold cursor-pointer nb-press-sm",
									isActive
										? "bg-nb-primary text-nb-ink nb-shadow-sm"
										: "bg-nb-surface text-nb-fg hover:bg-nb-surface-mid"
								)}>
								<span>#{tagId}</span>
							</button>
						);
					})}
				</div>

				{/* Stats Counter */}
				<div className="inline-flex items-center gap-1.5 font-mono text-xs text-nb-fg-muted shrink-0">
					<Bookmark className="w-3.5 h-3.5" />
					<span className="tabular-nums-mono font-bold text-nb-fg">
						{filteredCount}
					</span>
					<span>/</span>
					<span className="tabular-nums-mono">{totalCount}</span>
					<span>bookmark</span>
				</div>
			</div>
		</div>
	);
}
