"use client";

import { useState } from "react";
import { Plus, Bookmark, X, Clipboard, Sparkles, Check } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCreateBookmark } from "@/hooks/useBookmarks";
import toast from "react-hot-toast";
import { CategorySelector } from "@/components/shared/CategorySelector";
import { NbButton, NbSwitch } from "@/components/ui/NeubrutalUI";

export function QuickAddBookmark() {
	const [isOpen, setIsOpen] = useState(false);
	const [url, setUrl] = useState("");
	const [title, setTitle] = useState("");
	const [selectedTags, setSelectedTags] = useState<string[]>([]);
	const [isPublic, setIsPublic] = useState(false);
	const [extracting, setExtracting] = useState(false);
	const { user } = useAuth();

	const createBookmarkMutation = useCreateBookmark();

	const urlFallbackTitle = (raw: string) => {
		try {
			const urlObj = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
			return urlObj.hostname.replace("www.", "") + urlObj.pathname;
		} catch {
			return raw;
		}
	};

	const extractTitle = async (raw: string) => {
		try {
			setExtracting(true);
			const normalized = raw.startsWith("http") ? raw : `https://${raw}`;
			const response = await fetch(
				`/api/extract-title?url=${encodeURIComponent(normalized)}`
			);
			if (response.ok) {
				const data = await response.json();
				return data.title || urlFallbackTitle(normalized);
			}
			return urlFallbackTitle(normalized);
		} catch {
			return urlFallbackTitle(raw);
		} finally {
			setExtracting(false);
		}
	};

	const toggleTag = (tag: string) => {
		setSelectedTags((prev) =>
			prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
		);
	};

	const handleQuickAdd = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!url.trim()) return;

		if (!user) {
			toast.error("Silakan login terlebih dahulu");
			return;
		}

		try {
			const normalized = url.trim().startsWith("http")
				? url.trim()
				: `https://${url.trim()}`;
			const finalTitle = title.trim() || (await extractTitle(normalized));

			await createBookmarkMutation.mutateAsync({
				title: finalTitle,
				url: normalized,
				tags: selectedTags,
				is_public: isPublic,
				user_id: user.id,
				description: "",
			});

			setUrl("");
			setTitle("");
			setSelectedTags([]);
			setIsPublic(false);
			setIsOpen(false);
		} catch (error) {
			console.error("Error adding bookmark:", error);
		}
	};

	const handlePasteFromClipboard = async () => {
		try {
			const text = await navigator.clipboard.readText();
			if (text.startsWith("http")) {
				setUrl(text);
				if (!title.trim()) {
					const extracted = await extractTitle(text);
					setTitle(extracted);
				}
			} else {
				toast.error("Clipboard tidak berisi URL valid");
			}
		} catch {
			toast.error("Tidak dapat membaca clipboard");
		}
	};

	if (!user) return null;

	return (
		<>
			<div className="fixed bottom-6 right-6 z-40">
				<button
					type="button"
					onClick={() => setIsOpen(true)}
					aria-label="Quick Add Bookmark"
					title="Quick Add Bookmark"
					className="w-14 h-14 inline-flex items-center justify-center rounded-full bg-nb-primary text-nb-ink border-2 border-nb-border nb-shadow-md nb-press cursor-pointer">
					<Plus className="w-6 h-6" />
				</button>
			</div>

			{isOpen && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-nb-ink/70 p-4"
					onClick={() => setIsOpen(false)}>
					<div
						onClick={(e) => e.stopPropagation()}
						className="nb-modal w-full max-w-lg p-6 sm:p-7 max-h-[90vh] overflow-y-auto space-y-5">
						<div className="flex items-center justify-between gap-3">
							<div className="flex items-center gap-2.5">
								<Bookmark className="w-5 h-5 text-nb-fg" />
								<h3 className="text-xl font-extrabold text-nb-fg">
									Quick Add Bookmark
								</h3>
							</div>
							<button
								type="button"
								onClick={() => setIsOpen(false)}
								aria-label="Tutup"
								className="w-9 h-9 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface-low text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
								<X className="w-4 h-4" />
							</button>
						</div>

						<form onSubmit={handleQuickAdd} className="space-y-4">
							<div className="space-y-1.5">
								<label className="block text-xs font-heading font-bold uppercase tracking-wider text-nb-fg">
									URL *
								</label>
								<div className="flex gap-2">
									<input
										type="url"
										value={url}
										onChange={(e) => setUrl(e.target.value)}
										placeholder="https://example.com"
										required
										autoFocus
										className="nb-input flex-1 px-3.5 py-2.5 text-sm font-mono"
									/>
									<NbButton
										type="button"
										variant="accent"
										size="sm"
										disabled={!url.trim() || extracting}
										onClick={async () => {
											if (!url.trim()) return;
											const t = await extractTitle(url.trim());
											setTitle(t);
										}}>
										<Sparkles className="w-3.5 h-3.5" />
										<span>{extracting ? "..." : "Auto Title"}</span>
									</NbButton>
								</div>
							</div>

							<div className="space-y-1.5">
								<label className="block text-xs font-heading font-bold uppercase tracking-wider text-nb-fg">
									Judul
								</label>
								<input
									type="text"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									placeholder="Otomatis dari URL jika dikosongkan"
									className="nb-input w-full px-3.5 py-2.5 text-sm"
								/>
							</div>

							<CategorySelector
								selectedTags={selectedTags}
								onTagToggle={toggleTag}
							/>

							<div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-nb-surface-mid border-2 border-nb-border">
								<div>
									<p className="text-xs font-heading font-bold text-nb-fg">
										Tampilkan di Public Showcase
									</p>
									<p className="text-[11px] text-nb-muted">
										{isPublic
											? "Bookmark dapat dilihat pengunjung di Home."
											: "Bookmark hanya terlihat oleh akunmu."}
									</p>
								</div>
								<NbSwitch
									checked={isPublic}
									onChange={setIsPublic}
									ariaLabel="Toggle Public Visibility"
								/>
							</div>

							<div className="flex items-center justify-between gap-3 pt-2 border-t border-nb-border-subtle">
								<NbButton
									type="button"
									variant="secondary"
									size="sm"
									onClick={handlePasteFromClipboard}>
									<Clipboard className="w-3.5 h-3.5" />
									<span>Paste URL</span>
								</NbButton>

								<NbButton
									type="submit"
									variant="primary"
									size="md"
									disabled={createBookmarkMutation.isPending || !url.trim()}>
									<Check className="w-4 h-4" />
									<span>
										{createBookmarkMutation.isPending
											? "Menyimpan..."
											: "Simpan"}
									</span>
								</NbButton>
							</div>
						</form>
					</div>
				</div>
			)}
		</>
	);
}
