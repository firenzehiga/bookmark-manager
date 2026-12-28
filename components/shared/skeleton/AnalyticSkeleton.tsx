"use client";

export default function AnalyticSkeleton() {
	return (
		<div className="space-y-6">
			{/* 4 KPI Cards */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
				{[...Array(4)].map((_, i) => (
					<div key={i} className="nb-card p-5 space-y-3">
						<div className="flex items-center justify-between">
							<div className="h-4 w-24 rounded bg-nb-surface-mid" />
							<div className="w-9 h-9 rounded-xl bg-nb-surface-mid border border-nb-border/25" />
						</div>
						<div className="h-9 w-20 rounded bg-nb-surface-mid" />
						<div className="h-3 w-32 rounded bg-nb-surface-mid" />
					</div>
				))}
			</div>

			{/* 2 Chart Cards */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<div className="nb-card p-6 space-y-5">
					<div className="h-5 w-44 rounded bg-nb-surface-mid" />
					<div className="h-52 flex items-end gap-4 pt-4">
						{[45, 72, 58, 90, 64, 80].map((h, i) => (
							<div
								key={i}
								style={{ height: `${h}%` }}
								className="flex-1 rounded-t-lg bg-nb-surface-mid border-2 border-nb-border/25"
							/>
						))}
					</div>
				</div>

				<div className="nb-card p-6 space-y-4">
					<div className="h-5 w-40 rounded bg-nb-surface-mid" />
					{[...Array(5)].map((_, i) => (
						<div key={i} className="space-y-1.5">
							<div className="flex justify-between">
								<div className="h-4 w-24 rounded bg-nb-surface-mid" />
								<div className="h-4 w-12 rounded bg-nb-surface-mid" />
							</div>
							<div className="h-4 w-full rounded-full bg-nb-surface-mid border border-nb-border/25" />
						</div>
					))}
				</div>
			</div>

			{/* Top Domains Card */}
			<div className="nb-card p-6 space-y-4">
				<div className="h-5 w-48 rounded bg-nb-surface-mid" />
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
					{[...Array(8)].map((_, i) => (
						<div
							key={i}
							className="h-16 rounded-xl bg-nb-surface-mid border-2 border-nb-border/25"
						/>
					))}
				</div>
			</div>
		</div>
	);
}
