"use client";

import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import { bookmarkKeys } from "@/hooks/useBookmarks";
import { NbButton } from "@/components/ui/NeubrutalUI";
import {
	Upload,
	Download,
	FileJson,
	FileCode2,
	CheckCircle2,
	AlertTriangle,
	X,
	FolderArchive,
} from "lucide-react";

interface ImportResult {
	success: number;
	failed: number;
	errors: string[];
}

interface ImportExportModalProps {
	isOpen: boolean;
	onClose: () => void;
}

export function ImportExportModal({ isOpen, onClose }: ImportExportModalProps) {
	const { user } = useAuth();
	const queryClient = useQueryClient();
	const [importing, setImporting] = useState(false);
	const [exporting, setExporting] = useState(false);
	const [importResult, setImportResult] = useState<ImportResult | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	if (!isOpen) return null;

	const handleExport = async () => {
		if (!user) return;

		try {
			setExporting(true);

			const { data: bookmarks, error } = await supabase
				.from("bookmarks")
				.select("*")
				.eq("user_id", user.id)
				.order("created_at", { ascending: false });

			if (error) throw error;

			const exportData = {
				exported_at: new Date().toISOString(),
				total_bookmarks: bookmarks?.length || 0,
				bookmarks:
					bookmarks?.map((bookmark) => ({
						title: bookmark.title,
						url: bookmark.url,
						description: bookmark.description,
						tags: bookmark.tags,
						created_at: bookmark.created_at,
						updated_at: bookmark.update_at,
					})) || [],
			};

			const blob = new Blob([JSON.stringify(exportData, null, 2)], {
				type: "application/json",
			});
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `bookmarks-export-${
				new Date().toISOString().split("T")[0]
			}.json`;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
			toast.success("Export JSON berhasil diunduh");
		} catch (error) {
			console.error("Export error:", error);
			toast.error("Gagal mengekspor bookmark");
		} finally {
			setExporting(false);
		}
	};

	const parseBookmarkHTML = (html: string) => {
		const bookmarks = [];
		const linkRegex = /<a[^>]+href="([^"]+)"[^>]*>([^<]+)<\/a>/gi;
		let match;

		while ((match = linkRegex.exec(html)) !== null) {
			bookmarks.push({
				url: match[1],
				title: match[2],
				description: "",
				tags: [],
			});
		}

		return bookmarks;
	};

	const extractChromeBookmarks = (
		data: Record<string, unknown>
	): Record<string, unknown>[] => {
		const bookmarks: Record<string, unknown>[] = [];

		const extractFromFolder = (folder: Record<string, unknown>) => {
			if (folder.children && Array.isArray(folder.children)) {
				folder.children.forEach((item: Record<string, unknown>) => {
					if (item.type === "url") {
						bookmarks.push({
							title: item.name,
							url: item.url,
							description: "",
							tags: [],
						});
					} else if (item.type === "folder") {
						extractFromFolder(item);
					}
				});
			}
		};

		if (data.roots && typeof data.roots === "object") {
			Object.values(data.roots).forEach((root: unknown) => {
				if (root && typeof root === "object") {
					extractFromFolder(root as Record<string, unknown>);
				}
			});
		}

		return bookmarks;
	};

	const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file || !user) return;

		try {
			setImporting(true);
			setImportResult(null);

			const fileContent = await file.text();
			let importData;

			try {
				importData = JSON.parse(fileContent);
			} catch {
				importData = parseBookmarkHTML(fileContent);
			}

			let bookmarksToImport = [];

			if (importData.bookmarks && Array.isArray(importData.bookmarks)) {
				bookmarksToImport = importData.bookmarks;
			} else if (Array.isArray(importData)) {
				bookmarksToImport = importData;
			} else if (importData.roots) {
				bookmarksToImport = extractChromeBookmarks(importData);
			} else {
				throw new Error("Format file tidak didukung");
			}

			const result: ImportResult = {
				success: 0,
				failed: 0,
				errors: [],
			};

			for (const bookmark of bookmarksToImport) {
				try {
					if (!bookmark.url || !bookmark.title) {
						result.failed++;
						result.errors.push(
							`Bookmark tanpa URL atau title: ${bookmark.title || "Unknown"}`
						);
						continue;
					}

					const { error } = await supabase.from("bookmarks").insert({
						title: bookmark.title,
						url: bookmark.url,
						description: bookmark.description || "",
						tags: bookmark.tags || [],
						user_id: user.id,
					});

					if (error) {
						result.failed++;
						result.errors.push(
							`Error importing "${bookmark.title}": ${error.message}`
						);
					} else {
						result.success++;
					}
				} catch (error) {
					result.failed++;
					result.errors.push(`Error importing "${bookmark.title}": ${error}`);
				}
			}

			setImportResult(result);
			if (result.success > 0) {
				queryClient.invalidateQueries({ queryKey: bookmarkKeys.list(user.id) });
				toast.success(`${result.success} bookmark berhasil diimpor`);
			}
		} catch (error) {
			console.error("Import error:", error);
			toast.error(`Gagal mengimpor: ${error}`);
		} finally {
			setImporting(false);
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		}
	};

	const exportToHTML = async () => {
		if (!user) return;

		try {
			setExporting(true);

			const { data: bookmarks, error } = await supabase
				.from("bookmarks")
				.select("*")
				.eq("user_id", user.id)
				.order("created_at", { ascending: false });

			if (error) throw error;

			const html = `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">
<TITLE>Bookmarks</TITLE>
<H1>Bookmarks</H1>
<DL><p>
${bookmarks
	?.map(
		(bookmark) => `
    <DT><A HREF="${bookmark.url}" ADD_DATE="${Math.floor(
			new Date(bookmark.created_at).getTime() / 1000
		)}">${bookmark.title}</A>
    ${bookmark.description ? `<DD>${bookmark.description}` : ""}
`
	)
	.join("")}
</DL><p>`;

			const blob = new Blob([html], { type: "text/html" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `bookmarks-${
				new Date().toISOString().split("T")[0]
			}.html`;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
			toast.success("Export HTML berhasil diunduh");
		} catch (error) {
			console.error("HTML Export error:", error);
			toast.error("Gagal mengekspor ke HTML");
		} finally {
			setExporting(false);
		}
	};

	return (
		<div
			className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
			onClick={onClose}>
			<div
				onClick={(e) => e.stopPropagation()}
				className="nb-modal w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
				{/* Header */}
				<div className="flex items-center justify-between gap-3 px-6 py-4 bg-nb-primary border-b-2 border-nb-border">
					<div className="flex items-center gap-2.5 text-nb-ink">
						<FolderArchive className="w-5 h-5" />
						<h2 className="font-heading text-xl font-extrabold">
							Import &amp; Export
						</h2>
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="Tutup"
						className="w-8 h-8 inline-flex items-center justify-center rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
						<X className="w-4 h-4" />
					</button>
				</div>

				{/* Content */}
				<div className="p-6 overflow-y-auto space-y-6">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						{/* Export Section */}
						<div className="nb-card p-5 space-y-4">
							<div className="flex items-center gap-2.5">
								<span className="w-9 h-9 rounded-xl border-2 border-nb-border bg-nb-mint text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
									<Download className="w-4 h-4" />
								</span>
								<h3 className="font-heading text-lg font-extrabold text-nb-fg">
									Export Bookmarks
								</h3>
							</div>

							<p className="text-sm text-nb-fg-muted leading-relaxed">
								Unduh seluruh bookmark Anda dalam format JSON atau Netscape HTML
								yang kompatibel dengan browser modern.
							</p>

							<div className="space-y-3 pt-1">
								<NbButton
									type="button"
									variant="primary"
									size="md"
									onClick={handleExport}
									disabled={exporting}
									className="w-full">
									<FileJson className="w-4 h-4" />
									<span>{exporting ? "Mengekspor..." : "Export ke JSON"}</span>
								</NbButton>

								<NbButton
									type="button"
									variant="accent"
									size="md"
									onClick={exportToHTML}
									disabled={exporting}
									className="w-full">
									<FileCode2 className="w-4 h-4" />
									<span>{exporting ? "Mengekspor..." : "Export ke HTML"}</span>
								</NbButton>
							</div>
						</div>

						{/* Import Section */}
						<div className="nb-card p-5 space-y-4">
							<div className="flex items-center gap-2.5">
								<span className="w-9 h-9 rounded-xl border-2 border-nb-border bg-nb-secondary text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
									<Upload className="w-4 h-4" />
								</span>
								<h3 className="font-heading text-lg font-extrabold text-nb-fg">
									Import Bookmarks
								</h3>
							</div>

							<p className="text-sm text-nb-fg-muted leading-relaxed">
								Unggah file bookmark JSON atau HTML hasil export dari browser
								lain.
							</p>

							<div className="border-2 border-dashed border-nb-border rounded-xl p-6 text-center bg-nb-surface-mid">
								<Upload className="w-8 h-8 text-nb-fg mx-auto mb-2" />
								<p className="text-xs font-medium text-nb-fg-muted mb-4">
									Pilih file .json, .html, atau .htm
								</p>
								<input
									ref={fileInputRef}
									type="file"
									accept=".json,.html,.htm"
									onChange={handleImport}
									disabled={importing}
									className="hidden"
									id="import-modal-file"
								/>
								<label
									htmlFor="import-modal-file"
									className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border-2 border-nb-border bg-nb-primary text-nb-on-primary font-heading text-sm font-bold nb-shadow-md nb-press">
									<Upload className="w-4 h-4" />
									<span>{importing ? "Mengimpor..." : "Pilih File"}</span>
								</label>
							</div>

							<div className="rounded-xl border-2 border-nb-border bg-nb-surface-mid p-3 text-xs text-nb-fg-muted space-y-1">
								<p className="font-heading font-bold text-nb-fg">
									Format didukung:
								</p>
								<p className="font-mono text-[11px]">
									JSON App Export · Chrome JSON · Netscape HTML
								</p>
							</div>
						</div>
					</div>

					{/* Import Results */}
					{importResult && (
						<div className="nb-card p-5 space-y-3">
							<h4 className="font-heading text-base font-extrabold text-nb-fg">
								Hasil Import
							</h4>

							<div className="flex flex-wrap gap-3">
								<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-nb-border bg-nb-mint text-nb-ink font-heading text-xs font-bold nb-shadow-sm">
									<CheckCircle2 className="w-3.5 h-3.5" />
									Berhasil: {importResult.success} bookmark
								</span>

								{importResult.failed > 0 && (
									<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-nb-border bg-nb-error text-nb-on-error font-heading text-xs font-bold nb-shadow-sm">
										<AlertTriangle className="w-3.5 h-3.5" />
										Gagal: {importResult.failed} bookmark
									</span>
								)}
							</div>

							{importResult.errors.length > 0 && (
								<div className="rounded-xl border-2 border-nb-border bg-nb-surface-mid p-3.5">
									<p className="font-heading text-xs font-extrabold uppercase text-nb-error mb-2">
										Detail Error
									</p>
									<div className="font-mono text-xs text-nb-fg-muted space-y-1 max-h-32 overflow-y-auto">
										{importResult.errors.slice(0, 6).map((error, index) => (
											<div key={index}>- {error}</div>
										))}
										{importResult.errors.length > 6 && (
											<div className="font-bold text-nb-fg">
												... dan {importResult.errors.length - 6} error lainnya
											</div>
										)}
									</div>
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
