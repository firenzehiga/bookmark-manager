"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import {
	Upload,
	Download,
	FileJson,
	FileCode2,
	CheckCircle2,
	AlertTriangle,
	ArrowLeft,
	FolderArchive,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import { bookmarkKeys } from "@/hooks/useBookmarks";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { NbButton } from "@/components/ui/NeubrutalUI";

interface ImportResult {
	success: number;
	failed: number;
	errors: string[];
}

export default function ImportExportPage() {
	const { user } = useAuth();
	const queryClient = useQueryClient();
	const [importing, setImporting] = useState(false);
	const [exporting, setExporting] = useState(false);
	const [importResult, setImportResult] = useState<ImportResult | null>(null);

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
			event.target.value = "";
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

	const totalProcessed = importResult
		? importResult.success + importResult.failed
		: 0;
	const successPct =
		importResult && totalProcessed > 0
			? Math.round((importResult.success / totalProcessed) * 100)
			: 0;

	return (
		<ProtectedRoute>
			<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 space-y-6">
				{/* Header */}
				<header className="nb-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 rounded-xl border-2 border-nb-border bg-nb-mint text-nb-ink flex items-center justify-center nb-shadow-sm shrink-0">
							<FolderArchive className="w-6 h-6" />
						</div>
						<div>
							<h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-nb-fg">
								Import &amp; Export
							</h1>
							<p className="text-sm text-nb-fg-muted mt-0.5">
								Cadangkan koleksi atau migrasi bookmark dari browser lain.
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

				{/* 2-Column Export / Import */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					{/* Export Card */}
					<section className="nb-card p-6 flex flex-col justify-between gap-6">
						<div className="space-y-3">
							<div className="flex items-center gap-3">
								<span className="w-10 h-10 rounded-xl border-2 border-nb-border bg-nb-primary text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
									<Download className="w-5 h-5" />
								</span>
								<h2 className="font-heading text-xl font-extrabold text-nb-fg">
									Export Bookmarks
								</h2>
							</div>
							<p className="text-sm text-nb-fg-muted leading-relaxed">
								Unduh seluruh bookmark Anda sebagai arsip terstruktur dalam
								format JSON atau Netscape HTML yang kompatibel dengan Chrome,
								Firefox, Edge, dan Safari.
							</p>
						</div>

						<div className="space-y-3">
							<NbButton
								type="button"
								variant="primary"
								size="lg"
								onClick={handleExport}
								disabled={exporting}
								className="w-full">
								<FileJson className="w-4 h-4" />
								<span>{exporting ? "Mengekspor..." : "Export ke JSON"}</span>
							</NbButton>

							<NbButton
								type="button"
								variant="accent"
								size="lg"
								onClick={exportToHTML}
								disabled={exporting}
								className="w-full">
								<FileCode2 className="w-4 h-4" />
								<span>{exporting ? "Mengekspor..." : "Export ke HTML"}</span>
							</NbButton>
						</div>
					</section>

					{/* Import Card */}
					<section className="nb-card p-6 space-y-5">
						<div className="space-y-2">
							<div className="flex items-center gap-3">
								<span className="w-10 h-10 rounded-xl border-2 border-nb-border bg-nb-secondary text-nb-ink inline-flex items-center justify-center nb-shadow-sm">
									<Upload className="w-5 h-5" />
								</span>
								<h2 className="font-heading text-xl font-extrabold text-nb-fg">
									Import Bookmarks
								</h2>
							</div>
							<p className="text-sm text-nb-fg-muted leading-relaxed">
								Unggah file hasil export aplikasi ini atau file bookmark bawaan
								dari browser Anda.
							</p>
						</div>

						<div className="border-2 border-dashed border-nb-border rounded-xl p-8 text-center bg-nb-surface-mid space-y-4">
							<div className="w-12 h-12 mx-auto rounded-xl border-2 border-nb-border bg-nb-surface flex items-center justify-center nb-shadow-sm">
								<Upload className="w-6 h-6 text-nb-fg" />
							</div>
							<p className="text-xs font-medium text-nb-fg-muted">
								Pilih file dengan ekstensi <code className="font-mono">.json</code>,{" "}
								<code className="font-mono">.html</code>, atau{" "}
								<code className="font-mono">.htm</code>
							</p>
							<input
								type="file"
								accept=".json,.html,.htm"
								onChange={handleImport}
								disabled={importing}
								className="hidden"
								id="import-page-file"
							/>
							<label
								htmlFor="import-page-file"
								className="cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border-2 border-nb-border bg-nb-primary text-nb-on-primary font-heading text-sm font-bold nb-shadow-md nb-press">
								<Upload className="w-4 h-4" />
								<span>{importing ? "Mengimpor..." : "Pilih File"}</span>
							</label>
						</div>

						<div className="rounded-xl border-2 border-nb-border bg-nb-surface-mid p-4 text-xs text-nb-fg-muted space-y-1.5">
							<p className="font-heading font-extrabold text-nb-fg">
								Format yang didukung:
							</p>
							<ul className="font-mono text-[11px] space-y-1">
								<li>- JSON (export resmi Bookmark Manager)</li>
								<li>- HTML (Netscape export Chrome, Firefox, Safari)</li>
								<li>- JSON (file Bookmarks bawaan Chromium)</li>
							</ul>
						</div>
					</section>
				</div>

				{/* Import Results */}
				{importResult && (
					<section className="nb-card p-6 space-y-4">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h3 className="font-heading text-lg font-extrabold text-nb-fg">
								Hasil Import
							</h3>
							<span className="font-mono text-xs font-bold text-nb-fg tabular-nums-mono">
								{successPct}% berhasil ({importResult.success}/{totalProcessed})
							</span>
						</div>

						<div className="w-full h-4 rounded-full border-2 border-nb-border bg-nb-surface-mid overflow-hidden">
							<div
								style={{ width: `${successPct}%` }}
								className="h-full bg-nb-mint border-r-2 border-nb-border"
							/>
						</div>

						<div className="flex flex-wrap gap-3">
							<span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-nb-border bg-nb-mint text-nb-ink font-heading text-xs font-bold nb-shadow-sm">
								<CheckCircle2 className="w-3.5 h-3.5" />
								Berhasil: {importResult.success} bookmark
							</span>

							{importResult.failed > 0 && (
								<span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-nb-border bg-nb-error text-nb-on-error font-heading text-xs font-bold nb-shadow-sm">
									<AlertTriangle className="w-3.5 h-3.5" />
									Gagal: {importResult.failed} bookmark
								</span>
							)}
						</div>

						{importResult.errors.length > 0 && (
							<div className="rounded-xl border-2 border-nb-border bg-nb-surface-mid p-4">
								<h4 className="font-heading text-xs font-extrabold uppercase text-nb-error mb-2">
									Log Error
								</h4>
								<div className="font-mono text-xs text-nb-fg-muted space-y-1 max-h-40 overflow-y-auto">
									{importResult.errors.map((error, index) => (
										<div key={index}>- {error}</div>
									))}
								</div>
							</div>
						)}
					</section>
				)}
			</div>
		</ProtectedRoute>
	);
}
