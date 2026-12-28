"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Bookmark } from "@/types/bookmark";
import { CategorySelector } from "../../shared/CategorySelector";
import { useUpdateBookmark } from "@/hooks/useBookmarks";
import { NbButton, NbSwitch } from "@/components/ui/NeubrutalUI";
import { X, Save, Edit3, Globe, Lock } from "lucide-react";

export default function EditBookmarkModal({
	bookmark,
	isOpen,
	onClose,
	onSaved,
}: {
	bookmark: Bookmark | null;
	isOpen: boolean;
	onClose: () => void;
	onSaved?: () => void;
}) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [tags, setTags] = useState<string[]>([]);
	const [isPublic, setIsPublic] = useState<boolean>(false);
	const update = useUpdateBookmark();

	useEffect(() => {
		if (bookmark) {
			setTitle(bookmark.title || "");
			setDescription(bookmark.description || "");
			setTags(bookmark.tags || []);
			setIsPublic(Boolean(bookmark.is_public));
		}
	}, [bookmark]);

	const handleSave = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!bookmark || !title.trim()) return;
		try {
			await update.mutateAsync({
				id: bookmark.id,
				updates: {
					title: title.trim(),
					description: description.trim() || null,
					tags,
					is_public: isPublic,
				},
			});
			onSaved?.();
			onClose();
		} catch {
			// Error toast handled inside useUpdateBookmark
		}
	};

	if (!isOpen || !bookmark) return null;

	const modal = (
		<div
			className="fixed inset-0 z-[9999] bg-black/75 flex items-center justify-center p-4"
			onClick={onClose}>
			<div
				onClick={(e) => e.stopPropagation()}
				className="nb-modal w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
				{/* Header */}
				<div className="flex items-center justify-between gap-3 px-6 py-4 bg-nb-primary border-b-2 border-nb-border">
					<div className="flex items-center gap-2.5 text-nb-ink">
						<Edit3 className="w-5 h-5" />
						<h3 className="font-heading text-lg font-extrabold">
							Edit Bookmark
						</h3>
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="Tutup"
						className="w-8 h-8 inline-flex items-center justify-center rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
						<X className="w-4 h-4" />
					</button>
				</div>

				{/* Form Body */}
				<form
					onSubmit={handleSave}
					className="p-6 space-y-4 overflow-y-auto">
					<div>
						<label className="block font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg mb-1.5">
							Judul Bookmark
						</label>
						<input
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							required
							className="nb-input w-full px-4 py-2.5 text-sm"
						/>
					</div>

					<div>
						<label className="block font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg mb-1.5">
							Deskripsi
						</label>
						<textarea
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							rows={3}
							className="nb-input w-full px-4 py-2.5 text-sm resize-none"
						/>
					</div>

					<div>
						<CategorySelector
							selectedTags={tags}
							onTagToggle={(tagId) =>
								setTags((prev) =>
									prev.includes(tagId)
										? prev.filter((t) => t !== tagId)
										: [...prev, tagId]
								)
							}
						/>
					</div>

					<div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border-2 border-nb-border bg-nb-surface-mid">
						<div className="flex items-center gap-2.5">
							{isPublic ? (
								<Globe className="w-4 h-4 text-nb-fg shrink-0" />
							) : (
								<Lock className="w-4 h-4 text-nb-fg shrink-0" />
							)}
							<div>
								<p className="font-heading text-xs font-extrabold text-nb-fg">
									{isPublic ? "Public Bookmark" : "Private Bookmark"}
								</p>
								<p className="text-[11px] text-nb-fg-muted">
									{isPublic
										? "Tampil di showcase publik halaman utama"
										: "Hanya terlihat untuk akun Anda"}
								</p>
							</div>
						</div>
						<NbSwitch
							checked={isPublic}
							onChange={setIsPublic}
							ariaLabel="Toggle visibilitas bookmark"
						/>
					</div>

					<div className="flex items-center justify-end gap-2.5 pt-3 border-t-2 border-nb-border">
						<NbButton
							type="button"
							variant="secondary"
							size="md"
							onClick={onClose}>
							Batal
						</NbButton>
						<NbButton
							type="submit"
							variant="primary"
							size="md"
							disabled={update.isPending}>
							<Save className="w-4 h-4" />
							<span>{update.isPending ? "Menyimpan..." : "Simpan"}</span>
						</NbButton>
					</div>
				</form>
			</div>
		</div>
	);

	if (typeof document === "undefined") return null;
	return createPortal(modal, document.body);
}
