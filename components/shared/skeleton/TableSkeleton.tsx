"use client";

export default function TableSkeleton() {
	return (
		<div className="space-y-6">
			{/* Filter bar wireframe */}
			<div className="nb-card p-4 md:p-5 space-y-4">
				<div className="flex flex-col sm:flex-row gap-3">
					<div className="flex-1 h-11 rounded-xl bg-nb-surface-mid border-2 border-nb-border/25" />
					<div className="w-full sm:w-52 h-11 rounded-xl bg-nb-surface-mid border-2 border-nb-border/25" />
				</div>
				<div className="flex gap-2 flex-wrap">
					{[...Array(5)].map((_, i) => (
						<div
							key={i}
							className="h-7 w-20 rounded-full bg-nb-surface-mid border border-nb-border/25"
						/>
					))}
				</div>
			</div>

			{/* Table wireframe */}
			<div className="nb-card overflow-hidden">
				<div className="h-12 bg-nb-surface-mid border-b-2 border-nb-border" />
				<div className="divide-y-2 divide-nb-border/20">
					{[...Array(6)].map((_, index) => (
						<div
							key={index}
							className="p-4 flex items-center justify-between gap-4">
							<div className="flex-1 space-y-2">
								<div className="h-4 w-2/3 rounded bg-nb-surface-mid" />
								<div className="h-3 w-1/3 rounded bg-nb-surface-mid" />
							</div>
							<div className="hidden md:block w-40 h-4 rounded bg-nb-surface-mid" />
							<div className="hidden lg:flex gap-2">
								<div className="h-6 w-20 rounded-full bg-nb-surface-mid" />
							</div>
							<div className="flex gap-2">
								<div className="h-8 w-8 rounded-lg bg-nb-surface-mid" />
								<div className="h-8 w-8 rounded-lg bg-nb-surface-mid" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
