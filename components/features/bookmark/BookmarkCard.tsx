"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
	Globe,
	Lock,
	ExternalLink,
	Eye,
	Pencil,
	Trash2,
	X,
} from "lucide-react";
import { Bookmark } from "@/types/bookmark";
import { useAuth } from "@/contexts/AuthContext";
import { useUpdateBookmark } from "@/hooks/useBookmarks";
import { CategoryBadge, VisibilityBadge } from "@/components/ui/NeubrutalUI";
import EditBookmarkModal from "./EditBookmarkModal";

interface BookmarkCardProps {
	bookmark: Bookmark;
	onDelete: (id: number) => void;
	index: number;
}

export function BookmarkCard({ bookmark, onDelete, index }: BookmarkCardProps) {
	const { user } = useAuth();
	const [showPreview, setShowPreview] = useState(false);
	const [showEdit, setShowEdit] = useState(false);
	const update = useUpdateBookmark();

	useEffect(() => {
		const handler = (e: Event) => {
			try {
				const detail = (e as CustomEvent).detail as number | undefined;
				if (detail !== undefined && detail !== bookmark.id) {
					setShowEdit(false);
				}
			} catch {}
		};
		window.addEventListener("bm:open-edit", handler as EventListener);
		return () =>
			window.removeEventListener("bm:open-edit", handler as EventListener);
	}, [bookmark.id]);

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return date.toLocaleDateString("id-ID", {
			day: "numeric",
			month: "short",
			year: "numeric",
		});
	};

	const getDomainFromUrl = (url: string) => {
		try {
			return new URL(url).hostname.replace("www.", "");
		} catch {
			return url;
		}
	};

	const handleDelete = () => {
		if (!user || bookmark.user_id !== user.id) {
			toast.error("Anda tidak memiliki akses untuk menghapus bookmark ini");
			return;
		}
		if (window.confirm("Yakin ingin menghapus bookmark ini?")) {
			onDelete(bookmark.id);
		}
	};

	const handleToggleVisibility = async () => {
		if (!user || bookmark.user_id !== user.id) {
			toast.error("Anda tidak memiliki akses untuk mengubah visibilitas");
			return;
		}
		try {
			await update.mutateAsync({
				id: bookmark.id,
				updates: { is_public: !Boolean(bookmark.is_public) },
			});
		} catch {
			// Toast handled in hook
		}
	};

	const handleOpenEdit = () => {
		const ev = new CustomEvent("bm:open-edit", { detail: bookmark.id });
		window.dispatchEvent(ev);
		setShowEdit(true);
	};

	return (
		<motion.article
			initial={{ opacity: 0, y: 14 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.24, delay: Math.min(index * 0.04, 0.24) }}
			className="nb-card nb-card-hover p-5 flex flex-col h-full">
			{/* Top Metadata Row */}
			<div className="flex items-center justify-between gap-2 mb-3">
				<div className="flex items-center gap-1.5 min-w-0 text-nb-fg-muted">
					<Globe className="w-3.5 h-3.5 shrink-0" />
					<span className="font-mono text-xs truncate">
						{getDomainFromUrl(bookmark.url)}
					</span>
				</div>
				<VisibilityBadge isPublic={Boolean(bookmark.is_public)} />
			</div>

			{/* Title */}
			<h3 className="font-heading text-lg font-extrabold text-nb-fg leading-snug line-clamp-2 mb-2">
				<a
					href={bookmark.url}
					target="_blank"
					rel="noopener noreferrer"
					className="hover:underline decoration-2 underline-offset-4">
					{bookmark.title}
				</a>
			</h3>

			{/* Description */}
			{bookmark.description ? (
				<p className="text-sm text-nb-fg-muted leading-relaxed line-clamp-3 mb-4">
					{bookmark.description}
				</p>
			) : (
				<p className="font-mono text-xs text-nb-fg-muted truncate mb-4">
					{bookmark.url}
				</p>
			)}

			{/* Category Tags */}
			{bookmark.tags && bookmark.tags.length > 0 && (
				<div className="flex flex-wrap gap-1.5 mb-4">
					{bookmark.tags.slice(0, 3).map((tagId) => (
						<CategoryBadge key={tagId} tagId={tagId} size="xs" />
					))}
					{bookmark.tags.length > 3 && (
						<span className="inline-flex items-center px-2.5 py-0.5 rounded-full border-2 border-nb-border bg-nb-surface-mid font-mono text-[11px] font-bold text-nb-fg">
							+{bookmark.tags.length - 3}
						</span>
					)}
				</div>
			)}

			{/* Bottom Action Bar */}
			<div className="mt-auto pt-3.5 border-t-2 border-nb-border/15 flex items-center justify-between gap-2">
				<div className="flex items-center gap-2.5 min-w-0">
					<a
						href={bookmark.url}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-nb-border bg-nb-secondary text-nb-on-secondary font-heading text-xs font-bold nb-shadow-sm nb-press-sm shrink-0">
						<ExternalLink className="w-3.5 h-3.5" />
						<span>Visit</span>
					</a>
					<span className="font-mono text-[11px] text-nb-fg-muted truncate tabular-nums-mono">
						{formatDate(bookmark.created_at)}
					</span>
				</div>

				<div className="flex items-center gap-1.5 shrink-0">
					<button
						type="button"
						onClick={() => setShowPreview(true)}
						title="Preview Website"
						aria-label="Preview Website"
						className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
						<Eye className="w-3.5 h-3.5" />
					</button>
					<button
						type="button"
						onClick={handleToggleVisibility}
						disabled={update.isPending}
						title={bookmark.is_public ? "Ubah ke Private" : "Ubah ke Public"}
						aria-label={
							bookmark.is_public ? "Ubah ke Private" : "Ubah ke Public"
						}
						className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer disabled:opacity-45">
						{bookmark.is_public ? (
							<Lock className="w-3.5 h-3.5" />
						) : (
							<Globe className="w-3.5 h-3.5" />
						)}
					</button>
					<button
						type="button"
						onClick={handleOpenEdit}
						title="Edit Bookmark"
						aria-label="Edit Bookmark"
						className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
						<Pencil className="w-3.5 h-3.5" />
					</button>
					<button
						type="button"
						onClick={handleDelete}
						title="Hapus Bookmark"
						aria-label="Hapus Bookmark"
						className="w-8 h-8 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface text-nb-error hover:bg-nb-error hover:text-nb-on-error nb-shadow-sm nb-press-sm cursor-pointer transition-colors">
						<Trash2 className="w-3.5 h-3.5" />
					</button>
				</div>
			</div>

			{/* Preview Modal */}
			{showPreview && typeof document !== "undefined"
				? createPortal(
						<div
							className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4"
							onClick={() => setShowPreview(false)}>
							<div
								onClick={(e) => e.stopPropagation()}
								className="nb-modal w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
								<div className="flex items-center justify-between gap-3 px-5 py-4 bg-nb-primary border-b-2 border-nb-border">
									<div className="min-w-0 text-nb-ink">
										<h3 className="font-heading text-base font-extrabold truncate">
											{bookmark.title}
										</h3>
										<p className="font-mono text-xs truncate opacity-80">
											{bookmark.url}
										</p>
									</div>
									<button
										type="button"
										onClick={() => setShowPreview(false)}
										aria-label="Tutup"
										className="w-8 h-8 inline-flex items-center justify-center rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer shrink-0">
										<X className="w-4 h-4" />
									</button>
								</div>
								<div className="p-5 space-y-3 overflow-y-auto">
									<div className="flex items-center justify-between gap-2 text-xs">
										<span className="font-mono text-nb-fg-muted truncate">
											Preview: {bookmark.url}
										</span>
										<a
											href={bookmark.url}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-nb-border bg-nb-secondary text-nb-on-secondary font-heading font-bold nb-shadow-sm shrink-0">
											<ExternalLink className="w-3.5 h-3.5" />
											<span>Buka Tab Baru</span>
										</a>
									</div>
									<iframe
										src={bookmark.url}
										className="w-full h-[26rem] rounded-xl border-2 border-nb-border bg-white"
										title={`Preview: ${bookmark.title}`}
										sandbox="allow-scripts allow-same-origin"
									/>
								</div>
							</div>
						</div>,
						document.body
				  )
				: null}

			{/* Edit Modal */}
			{showEdit && (
				<EditBookmarkModal
					bookmark={bookmark}
					isOpen={showEdit}
					onClose={() => setShowEdit(false)}
					onSaved={() => setShowEdit(false)}
				/>
			)}
		</motion.article>
	);
}
