"use client";

export default function BookmarkSkeleton() {
	return (
		<div className="nb-card p-5 flex flex-col gap-3.5 min-h-[210px]">
			<div className="flex items-center justify-between gap-2">
				<div className="h-4 w-28 rounded-md bg-nb-surface-mid border border-nb-border/30" />
				<div className="h-5 w-16 rounded-full bg-nb-surface-mid border border-nb-border/30" />
			</div>
			<div className="h-5 w-4/5 rounded-md bg-nb-surface-mid border border-nb-border/30" />
			<div className="space-y-1.5">
				<div className="h-3.5 w-full rounded bg-nb-surface-mid" />
				<div className="h-3.5 w-2/3 rounded bg-nb-surface-mid" />
			</div>
			<div className="flex gap-2 pt-1">
				<div className="h-6 w-20 rounded-full bg-nb-surface-mid border border-nb-border/30" />
				<div className="h-6 w-16 rounded-full bg-nb-surface-mid border border-nb-border/30" />
			</div>
			<div className="mt-auto pt-3 border-t-2 border-nb-border/15 flex items-center justify-between">
				<div className="h-8 w-20 rounded-full bg-nb-surface-mid border border-nb-border/30" />
				<div className="flex gap-1.5">
					<div className="h-8 w-8 rounded-lg bg-nb-surface-mid border border-nb-border/30" />
					<div className="h-8 w-8 rounded-lg bg-nb-surface-mid border border-nb-border/30" />
				</div>
			</div>
		</div>
	);
}
