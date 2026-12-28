"use client";

import React from "react";
import { Globe, ExternalLink, Calendar } from "lucide-react";
import { Bookmark } from "@/types/bookmark";
import { CategoryBadge, VisibilityBadge } from "@/components/ui/NeubrutalUI";
import { cn } from "@/lib/utils";

function getDomainFromUrl(url: string) {
	try {
		return new URL(url).hostname.replace("www.", "");
	} catch {
		return url;
	}
}

function formatDate(dateString: string) {
	return new Date(dateString).toLocaleDateString("id-ID", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

function MarqueeBookmarkCard({ bookmark }: { bookmark: Bookmark }) {
	return (
		<a
			href={bookmark.url}
			target="_blank"
			rel="noopener noreferrer"
			className="nb-card nb-card-hover w-80 shrink-0 p-5 flex flex-col gap-3 select-none group">
			<div className="flex items-center justify-between gap-2">
				<span className="inline-flex items-center gap-1.5 font-mono text-xs text-nb-fg-muted truncate">
					<Globe className="w-3.5 h-3.5 shrink-0" />
					<span className="truncate">{getDomainFromUrl(bookmark.url)}</span>
				</span>
				<VisibilityBadge isPublic={Boolean(bookmark.is_public)} />
			</div>

			<div className="flex items-start justify-between gap-2">
				<h3 className="font-heading text-base font-extrabold text-nb-fg leading-snug line-clamp-2 group-hover:underline decoration-2 underline-offset-4">
					{bookmark.title}
				</h3>
				<ExternalLink className="w-4 h-4 shrink-0 text-nb-fg-muted group-hover:text-nb-fg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5" />
			</div>

			{bookmark.description && (
				<p className="text-xs text-nb-fg-muted line-clamp-2 leading-relaxed">
					{bookmark.description}
				</p>
			)}

			{bookmark.tags && bookmark.tags.length > 0 && (
				<div className="flex flex-wrap gap-1.5">
					{bookmark.tags.slice(0, 2).map((tagId) => (
						<CategoryBadge key={tagId} tagId={tagId} size="xs" />
					))}
					{bookmark.tags.length > 2 && (
						<span className="inline-flex items-center px-2 py-0.5 rounded-full border-2 border-nb-border bg-nb-surface-mid font-mono text-[10px] font-bold text-nb-fg">
							+{bookmark.tags.length - 2}
						</span>
					)}
				</div>
			)}

			<div className="mt-auto pt-3 border-t-2 border-nb-border/15 flex items-center justify-between text-[11px] font-mono text-nb-fg-muted">
				<span className="inline-flex items-center gap-1 tabular-nums-mono">
					<Calendar className="w-3 h-3" />
					{formatDate(bookmark.created_at)}
				</span>
				<span className="font-heading font-bold text-nb-fg">Visit →</span>
			</div>
		</a>
	);
}

function MarqueeTrack({
	items,
	reverse = false,
	durationSec = 36,
}: {
	items: Bookmark[];
	reverse?: boolean;
	durationSec?: number;
}) {
	// Ensure track is wide enough to loop seamlessly with only 2 DOM copies (fast & low memory)
	const padded =
		items.length < 4
			? Array.from({ length: 4 }, (_, i) => items[i % items.length])
			: items;

	return (
		<div
			style={
				{
					"--duration": `${durationSec}s`,
					"--gap": "1.25rem",
				} as React.CSSProperties
			}
			className="group flex overflow-hidden py-3 [gap:var(--gap)]">
			{[0, 1].map((copyIdx) => (
				<div
					key={copyIdx}
					aria-hidden={copyIdx === 1}
					className={cn(
						"flex shrink-0 items-stretch [gap:var(--gap)] animate-marquee will-change-transform group-hover:[animation-play-state:paused]",
						reverse && "[animation-direction:reverse]"
					)}>
					{padded.map((bm, idx) => (
						<MarqueeBookmarkCard key={`${copyIdx}-${bm.id}-${idx}`} bookmark={bm} />
					))}
				</div>
			))}
		</div>
	);
}

export function BookmarkMarquee({
	bookmarks,
	dualRow = true,
}: {
	bookmarks: Bookmark[];
	dualRow?: boolean;
}) {
	if (!bookmarks || bookmarks.length === 0) return null;

	const shouldSplit = dualRow && bookmarks.length >= 6;
	const mid = Math.ceil(bookmarks.length / 2);
	const rowOne = shouldSplit ? bookmarks.slice(0, mid) : bookmarks;
	const rowTwo = shouldSplit ? bookmarks.slice(mid) : [];

	return (
		<div
			style={{
				maskImage:
					"linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
				WebkitMaskImage:
					"linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
			}}
			className="relative w-full overflow-hidden py-2">
			<MarqueeTrack
				items={rowOne}
				durationSec={Math.max(28, rowOne.length * 6)}
			/>
			{shouldSplit && rowTwo.length > 0 && (
				<MarqueeTrack
					items={rowTwo}
					reverse
					durationSec={Math.max(32, rowTwo.length * 6.5)}
				/>
			)}
		</div>
	);
}
