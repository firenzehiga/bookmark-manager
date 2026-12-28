"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";
import { BookmarkFormData } from "@/types/bookmark";
import { CategorySelector } from "../../shared/CategorySelector";
import { useAuth } from "@/contexts/AuthContext";
import { bookmarkKeys } from "@/hooks/useBookmarks";
import { NbButton, NbSwitch } from "@/components/ui/NeubrutalUI";
import {
	Plus,
	Link2,
	FileText,
	Eye,
	AlertTriangle,
	Sparkles,
	ExternalLink,
	Globe,
	Lock,
} from "lucide-react";

export function AddBookmarkForm({ onSuccess }: { onSuccess?: () => void }) {
	const { user } = useAuth();
	const queryClient = useQueryClient();
	const [formData, setFormData] = useState<BookmarkFormData>({
		title: "",
		url: "",
		description: "",
		tags: [],
		is_public: false,
	});
	const [isPublic, setIsPublic] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [extractingTitle, setExtractingTitle] = useState(false);
	const [showPreview, setShowPreview] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!formData.title.trim() || !formData.url.trim()) {
			toast.error("Judul dan URL wajib diisi");
			return;
		}

		if (!user) {
			toast.error("Silakan login terlebih dahulu");
			return;
		}

		setIsLoading(true);

		try {
			let validUrl = formData.url.trim();
			if (!validUrl.startsWith("http")) {
				validUrl = `https://${validUrl}`;
			}

			const { error } = await supabase.from("bookmarks").insert([
				{
					title: formData.title.trim(),
					url: validUrl,
					description: formData.description.trim() || null,
					tags: formData.tags.length > 0 ? formData.tags : null,
					is_public: isPublic,
					user_id: user.id,
				},
			]);

			if (error) {
				throw error;
			}

			toast.success("Bookmark berhasil ditambahkan");
			setFormData({
				title: "",
				url: "",
				description: "",
				tags: [],
				is_public: false,
			});
			setIsPublic(false);
			setShowPreview(false);

			queryClient.invalidateQueries({ queryKey: bookmarkKeys.list(user.id) });
			queryClient.invalidateQueries({ queryKey: bookmarkKeys.lists() });
			onSuccess?.();
		} catch (error) {
			console.error("Error adding bookmark:", error);
			toast.error("Gagal menambahkan bookmark");
		} finally {
			setIsLoading(false);
		}
	};

	const handleAutoTitle = async () => {
		if (!formData.url.trim()) {
			toast.error("Masukkan URL terlebih dahulu");
			return;
		}
		setExtractingTitle(true);
		try {
			const res = await fetch("/api/extract-title", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ url: formData.url.trim() }),
			});
			if (!res.ok) throw new Error("Failed");
			const data = await res.json();
			if (data?.title) {
				setFormData((prev) => ({ ...prev, title: data.title }));
				toast.success("Judul otomatis diambil");
			} else {
				toast.error("Judul tidak ditemukan");
			}
		} catch {
			toast.error("Gagal mengambil judul dari URL");
		} finally {
			setExtractingTitle(false);
		}
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleTagToggle = (tagId: string) => {
		setFormData((prev) => ({
			...prev,
			tags: prev.tags.includes(tagId)
				? prev.tags.filter((id) => id !== tagId)
				: [...prev.tags, tagId],
		}));
	};

	const isValidUrl = (url: string) => {
		try {
			new URL(url.startsWith("http") ? url : `https://${url}`);
			return true;
		} catch {
			return false;
		}
	};

	const getUrlInfo = (url: string) => {
		try {
			const urlObj = new URL(url.startsWith("http") ? url : `https://${url}`);
			const hostname = urlObj.hostname;
			const restrictedPlatforms = [
				"tiktok.com",
				"instagram.com",
				"facebook.com",
				"twitter.com",
				"x.com",
				"linkedin.com",
				"discord.com",
				"whatsapp.com",
			];
			const isRestricted = restrictedPlatforms.some((platform) =>
				hostname.includes(platform)
			);
			return {
				hostname,
				isRestricted,
				platform: restrictedPlatforms.find((p) => hostname.includes(p)) || null,
			};
		} catch {
			return { hostname: "", isRestricted: false, platform: null };
		}
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-5">
			{/* URL Input with Auto Title + Preview */}
			<div className="space-y-2">
				<label
					htmlFor="add-url"
					className="flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg">
					<Link2 className="w-4 h-4" />
					URL <span className="text-nb-error">*</span>
				</label>
				<div className="flex flex-wrap sm:flex-nowrap gap-2">
					<input
						type="url"
						id="add-url"
						name="url"
						value={formData.url}
						onChange={handleChange}
						required
						className="nb-input flex-1 px-4 py-2.5 text-sm font-mono"
						placeholder="https://example.com"
					/>
					<button
						type="button"
						onClick={handleAutoTitle}
						disabled={extractingTitle || !formData.url.trim()}
						className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border-2 border-nb-border bg-nb-secondary text-nb-on-secondary font-heading text-xs font-bold nb-shadow-sm nb-press-sm cursor-pointer disabled:opacity-45 shrink-0">
						<Sparkles className="w-3.5 h-3.5" />
						<span>{extractingTitle ? "Mengambil..." : "Auto Title"}</span>
					</button>
					{formData.url && isValidUrl(formData.url) && (
						<button
							type="button"
							onClick={() => setShowPreview(!showPreview)}
							title="Preview Website"
							className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer shrink-0">
							<Eye className="w-4 h-4" />
						</button>
					)}
				</div>

				{/* Preview */}
				{showPreview && formData.url && isValidUrl(formData.url) && (
					<div className="mt-3 p-3 rounded-xl border-2 border-nb-border bg-nb-surface-mid">
						<p className="font-mono text-[11px] font-bold uppercase tracking-wider text-nb-fg-muted mb-2">
							Live Preview
						</p>
						{(() => {
							const urlInfo = getUrlInfo(formData.url);
							const safeHref = formData.url.startsWith("http")
								? formData.url
								: `https://${formData.url}`;

							if (urlInfo.isRestricted) {
								return (
									<div className="w-full h-36 rounded-lg border-2 border-nb-border bg-nb-surface flex flex-col items-center justify-center text-center p-4">
										<AlertTriangle className="w-7 h-7 text-nb-orange mb-1.5" />
										<p className="font-heading text-sm font-bold text-nb-fg">
											Preview tidak tersedia untuk {urlInfo.platform}
										</p>
										<p className="text-xs text-nb-fg-muted mt-0.5">
											Platform ini memblokir embed iframe
										</p>
										<a
											href={safeHref}
											target="_blank"
											rel="noopener noreferrer"
											className="mt-2 inline-flex items-center gap-1 text-xs font-heading font-bold text-nb-fg underline">
											<span>Buka di tab baru</span>
											<ExternalLink className="w-3 h-3" />
										</a>
									</div>
								);
							}

							return (
								<iframe
									src={safeHref}
									className="w-full h-40 rounded-lg border-2 border-nb-border bg-white"
									title="Website Preview"
								/>
							);
						})()}
					</div>
				)}
			</div>

			{/* Title Input */}
			<div className="space-y-2">
				<label
					htmlFor="add-title"
					className="flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg">
					<FileText className="w-4 h-4" />
					Judul Bookmark <span className="text-nb-error">*</span>
				</label>
				<input
					type="text"
					id="add-title"
					name="title"
					value={formData.title}
					onChange={handleChange}
					required
					className="nb-input w-full px-4 py-2.5 text-sm"
					placeholder="Contoh: Next.js 16 App Router Docs"
				/>
			</div>

			{/* Description Input */}
			<div className="space-y-2">
				<label
					htmlFor="add-description"
					className="block font-heading text-xs font-extrabold uppercase tracking-wider text-nb-fg">
					Deskripsi (Opsional)
				</label>
				<textarea
					id="add-description"
					name="description"
					value={formData.description}
					onChange={handleChange}
					rows={3}
					className="nb-input w-full px-4 py-2.5 text-sm resize-none"
					placeholder="Catatan singkat tentang bookmark ini..."
				/>
			</div>

			{/* Category Selector */}
			<div>
				<CategorySelector
					selectedTags={formData.tags}
					onTagToggle={handleTagToggle}
				/>
			</div>

			{/* Public toggle */}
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
								: "Hanya dapat dilihat oleh akun Anda"}
						</p>
					</div>
				</div>
				<NbSwitch
					checked={isPublic}
					onChange={setIsPublic}
					ariaLabel="Toggle visibilitas bookmark"
				/>
			</div>

			{/* Submit Button */}
			<NbButton
				type="submit"
				variant="primary"
				size="lg"
				disabled={isLoading}
				className="w-full">
				{isLoading ? (
					<>
						<span className="w-4 h-4 rounded-full border-2 border-nb-ink border-t-transparent animate-spin-mechanical" />
						<span>Menyimpan...</span>
					</>
				) : (
					<>
						<Plus className="w-4 h-4" />
						<span>Tambah Bookmark</span>
					</>
				)}
			</NbButton>
		</form>
	);
}
