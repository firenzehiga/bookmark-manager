"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { AuthModal } from "@/components/shared/AuthModal";
import { NbButton } from "@/components/ui/NeubrutalUI";

interface ProtectedRouteProps {
	children: React.ReactNode;
	fallback?: React.ReactNode;
	redirectToHome?: boolean;
}

export function ProtectedRoute({
	children,
	fallback,
	redirectToHome = false,
}: ProtectedRouteProps) {
	const { user, loading } = useAuth();
	const router = useRouter();
	const [showAuthModal, setShowAuthModal] = useState(false);

	useEffect(() => {
		if (!loading && !user && redirectToHome) {
			router.replace("/");
		}
	}, [loading, user, redirectToHome, router]);

	if (loading) {
		return (
			<div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
				<div className="nb-card px-8 py-6 flex flex-col items-center gap-4">
					<div className="w-10 h-10 rounded-full border-4 border-nb-border border-t-nb-primary animate-spin-mechanical" />
					<p className="font-heading font-bold text-sm text-nb-fg">
						Memverifikasi sesi...
					</p>
				</div>
			</div>
		);
	}

	if (!user && redirectToHome) {
		return null;
	}

	if (!user) {
		return (
			fallback || (
				<div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
					<div className="nb-modal max-w-md w-full p-8 text-center space-y-5">
						<div className="w-14 h-14 mx-auto rounded-xl bg-nb-primary text-nb-ink border-2 border-nb-border nb-shadow-sm flex items-center justify-center">
							<Lock className="w-7 h-7" />
						</div>
						<div className="space-y-2">
							<h2 className="text-2xl font-extrabold text-nb-fg">
								Login Diperlukan
							</h2>
							<p className="text-sm text-nb-muted">
								Masuk dengan akun Google kamu untuk mengakses workspace dan
								mengelola koleksi bookmark.
							</p>
						</div>
						<NbButton
							variant="primary"
							size="md"
							onClick={() => setShowAuthModal(true)}
							className="w-full">
							Masuk Sekarang
						</NbButton>
					</div>
					<AuthModal
						isOpen={showAuthModal}
						onClose={() => setShowAuthModal(false)}
					/>
				</div>
			)
		);
	}

	return <>{children}</>;
}
