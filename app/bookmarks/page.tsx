"use client";

import { useState } from "react";
import Link from "next/link";
import {
	Bookmark,
	Plus,
	X,
	Table2,
	BarChart3,
	ArrowLeftRight,
	Home,
} from "lucide-react";
import { BookmarksList } from "@/components/features/bookmark/BookmarksList";
import { AddBookmarkForm } from "@/components/features/bookmark/AddBookmarkForm";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { ImportExportModal } from "@/components/shared/ui/ImportExportModal";
import { NbButton } from "@/components/ui/NeubrutalUI";

export default function BookmarksPage() {
	const [showAddForm, setShowAddForm] = useState(false);
	const [showImportExport, setShowImportExport] = useState(false);

	return (
		<ProtectedRoute redirectToHome={true}>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 space-y-6">
				{/* Workspace Header */}
				<header className="nb-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 rounded-xl border-2 border-nb-border bg-nb-primary text-nb-ink flex items-center justify-center nb-shadow-sm shrink-0">
							<Bookmark className="w-6 h-6" />
						</div>
						<div>
							<h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-nb-fg">
								Data Bookmark
							</h1>
							<p className="text-sm text-nb-fg-muted mt-0.5">
								Kelola, cari, dan kategorikan seluruh link penting Anda.
							</p>
						</div>
					</div>

					<div className="flex flex-wrap items-center gap-2.5">
						<Link
							href="/"
							className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-xs font-bold nb-shadow-sm nb-press-sm">
							<Home className="w-3.5 h-3.5" />
							<span>Home</span>
						</Link>
						<Link
							href="/table"
							className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-xs font-bold nb-shadow-sm nb-press-sm">
							<Table2 className="w-3.5 h-3.5" />
							<span>Table</span>
						</Link>
						<Link
							href="/analytics"
							className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg font-heading text-xs font-bold nb-shadow-sm nb-press-sm">
							<BarChart3 className="w-3.5 h-3.5" />
							<span>Analytics</span>
						</Link>
						<NbButton
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => setShowImportExport(true)}>
							<ArrowLeftRight className="w-3.5 h-3.5" />
							<span>Import / Export</span>
						</NbButton>
						<NbButton
							type="button"
							variant="primary"
							size="sm"
							onClick={() => setShowAddForm((v) => !v)}>
							{showAddForm ? (
								<>
									<X className="w-3.5 h-3.5" />
									<span>Tutup Form</span>
								</>
							) : (
								<>
									<Plus className="w-3.5 h-3.5" />
									<span>Tambah Bookmark</span>
								</>
							)}
						</NbButton>
					</div>
				</header>

				{/* Collapsible Add Bookmark Panel */}
				{showAddForm && (
					<section className="nb-card overflow-hidden max-w-2xl mx-auto">
						<div className="flex items-center justify-between gap-3 px-6 py-4 bg-nb-primary border-b-2 border-nb-border">
							<div className="flex items-center gap-2 text-nb-ink">
								<Plus className="w-5 h-5" />
								<h2 className="font-heading text-lg font-extrabold">
									Tambah Bookmark Baru
								</h2>
							</div>
							<button
								type="button"
								onClick={() => setShowAddForm(false)}
								aria-label="Tutup"
								className="w-8 h-8 inline-flex items-center justify-center rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
								<X className="w-4 h-4" />
							</button>
						</div>
						<div className="p-6">
							<AddBookmarkForm onSuccess={() => setShowAddForm(false)} />
						</div>
					</section>
				)}

				{/* Bookmarks List */}
				<BookmarksList />

				{/* Import / Export Modal */}
				<ImportExportModal
					isOpen={showImportExport}
					onClose={() => setShowImportExport(false)}
				/>
			</div>
		</ProtectedRoute>
	);
}
