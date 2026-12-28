"use client";

import { X } from "lucide-react";
import GoogleSignButton from "./GoogleSignButton";
import { BrandLogo } from "@/components/ui/NeubrutalUI";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-nb-ink/70 p-4"
			onClick={onClose}>
			<div
				onClick={(e) => e.stopPropagation()}
				className="relative nb-modal w-full max-w-md p-8 text-center">
				<button
					type="button"
					onClick={onClose}
					aria-label="Tutup modal"
					className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center rounded-lg border-2 border-nb-border bg-nb-surface-low text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer">
					<X className="w-4 h-4" />
				</button>

				<div className="flex flex-col items-center gap-4 mb-7">
					<BrandLogo size={54} />
					<div className="space-y-1.5">
						<h2 className="text-2xl font-extrabold text-nb-fg tracking-tight">
							Selamat Datang
						</h2>
						<p className="text-sm text-nb-muted max-w-xs mx-auto">
							Masuk dengan akun Google kamu untuk mulai menyimpan dan mengelola
							bookmark.
						</p>
					</div>
				</div>

				<div className="space-y-4">
					<GoogleSignButton />
					<p className="text-xs text-nb-muted">
						Dengan masuk, kamu menyetujui Ketentuan Layanan kami.
					</p>
				</div>
			</div>
		</div>
	);
}
