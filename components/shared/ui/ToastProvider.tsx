"use client";

import toast, { Toaster, resolveValue } from "react-hot-toast";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ToastProvider() {
	return (
		<Toaster
			position="top-left"
			gutter={10}
			containerStyle={{
				top: 16,
				left: 16,
			}}
			toastOptions={{
				duration: 3200,
			}}>
			{(t) => {
				const isSuccess = t.type === "success";
				const isError = t.type === "error";
				const isLoading = t.type === "loading";

				return (
					<div
						style={{
							transform: t.visible
								? "translate3d(0, 0, 0) scale(1)"
								: "translate3d(-24px, 0, 0) scale(0.96)",
							opacity: t.visible ? 1 : 0,
							transition: t.visible
								? "transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out"
								: "transform 140ms ease-in, opacity 140ms ease-in",
							willChange: "transform, opacity",
							contain: "layout style",
						}}
						className={cn(
							"pointer-events-auto flex items-center gap-2.5 max-w-sm px-3.5 py-2.5 rounded-xl border-2 border-nb-border nb-shadow-md font-heading text-xs font-bold",
							isSuccess &&
								"bg-nb-success-container text-nb-on-success-container",
							isError && "bg-nb-error-container text-nb-on-error-container",
							!isSuccess && !isError && "bg-nb-surface text-nb-fg"
						)}>
						{isLoading ? (
							<span className="w-4 h-4 shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin-mechanical" />
						) : isSuccess ? (
							<CheckCircle2 className="w-4 h-4 shrink-0" />
						) : isError ? (
							<AlertCircle className="w-4 h-4 shrink-0" />
						) : (
							<Info className="w-4 h-4 shrink-0" />
						)}

						<span className="flex-1 leading-snug">
							{resolveValue(t.message, t)}
						</span>

						<button
							type="button"
							onClick={() => toast.dismiss(t.id)}
							aria-label="Tutup notifikasi"
							className="w-5 h-5 shrink-0 inline-flex items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer transition-colors">
							<X className="w-3.5 h-3.5" />
						</button>
					</div>
				);
			}}
		</Toaster>
	);
}
