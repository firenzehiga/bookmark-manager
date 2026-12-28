"use client";

import { createContext, useContext, useEffect, useState, useRef } from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface AuthContextType {
	user: User | null;
	loading: boolean;
	signUp: (
		email: string,
		password: string
	) => Promise<{ needsVerification: boolean; error?: string }>;
	signIn: (email: string, password: string) => Promise<void>;
	signInWithGoogle: () => Promise<void>;
	signOut: () => Promise<void>;
	resendConfirmationEmail: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const router = useRouter();
	const hasInitialized = useRef(false);
	const lastAuthEvent = useRef<string | null>(null);
	const authEventTime = useRef<number>(0);

	useEffect(() => {
		let mounted = true;

		const getSession = async () => {
			try {
				const {
					data: { session },
				} = await supabase.auth.getSession();

				if (mounted) {
					setUser(session?.user ?? null);
				}
			} catch (error) {
				console.error("Error getting session:", error);
			} finally {
				if (mounted) {
					setLoading(false);
					hasInitialized.current = true;
				}
			}
		};

		getSession();

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((event, session) => {
			if (!mounted) return;

			const now = Date.now();
			const timeSinceLastEvent = now - authEventTime.current;

			setUser(session?.user ?? null);
			setLoading(false);

			if (
				hasInitialized.current &&
				event !== lastAuthEvent.current &&
				timeSinceLastEvent > 1000 &&
				event !== "TOKEN_REFRESHED" &&
				event !== "INITIAL_SESSION"
			) {
				if (event === "SIGNED_IN") {
					toast.success("Selamat datang kembali!", { position: "top-left" });
				} else if (event === "SIGNED_OUT") {
					toast.success("Berhasil keluar akun", { position: "top-left" });
				}

				lastAuthEvent.current = event;
				authEventTime.current = now;
			}
		});

		return () => {
			mounted = false;
			subscription.unsubscribe();
		};
	}, []);


	const signUp = async (email: string, password: string) => {
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				emailRedirectTo: `${process.env.NODE_ENV === "production"
					? "https://bookmark-manager-neon.vercel.app"
					: window.location.origin
					}/auth/callback`,
			},
		});

		if (error) {
			console.error("Sign up error:", error);

			// Check if user exists but is not confirmed
			if (error.message.includes("User already registered")) {
				return {
					needsVerification: true,
					error: "user_already_exists"
				};
			}

			throw error;
		}

		// Jika email confirmation diperlukan
		if (data.user && !data.session) {
			return { needsVerification: true };
		}

		return { needsVerification: false };
	};


	const signIn = async (email: string, password: string) => {
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (error) {
			console.error("Sign in error:", error);
			throw error;
		}
	};

	const signInWithGoogle = async () => {
		try {
			// Gunakan URL lengkap untuk redirect
			const redirectTo = `${window.location.origin}/auth/callback`;

			const { error } = await supabase.auth.signInWithOAuth({
				provider: "google",
				options: {
					redirectTo: redirectTo,
					// Tambahkan scopes yang diperlukan
					scopes: 'email profile',
				},
			});

			if (error) {
				console.error("Google sign in error:", error);
				throw error;
			}

			// Jika berhasil, pengguna akan diarahkan ke halaman Google untuk login
			// Setelah login, mereka akan diarahkan kembali ke /auth/callback
			return;
		} catch (error) {
			console.error("Google sign in error:", error);
			throw error;
		}
	};

	const resendConfirmationEmail = async (email: string) => {
		const { error } = await supabase.auth.resend({
			type: 'signup',
			email: email,
			options: {
				emailRedirectTo: `${process.env.NODE_ENV === "production"
					? "https://bookmark-manager-neon.vercel.app"
					: window.location.origin
					}/auth/callback`,
			},
		});

		if (error) {
			console.error("Resend confirmation error:", error);
			throw error;
		}
	};

	const signOut = async () => {
		try {
			// Clear user state immediately for better UX
			setUser(null);

			// Clear cached data
			if (typeof window !== "undefined") {
				localStorage.removeItem("supabase.auth.token");
			}

			// Sign out from Supabase
			const { error } = await supabase.auth.signOut();
			if (error) {
				console.error("Sign out error:", error);
				throw error;
			}

			// Redirect to home with smooth transition
			router.push("/");
		} catch (error) {
			console.error("Sign out error:", error);
			// Still redirect to home even if there's an error
			router.push("/");
			throw error;
		}
	};
	return (
		<AuthContext.Provider
			value={{
				user,
				loading,
				signUp,
				signIn,
				signInWithGoogle,
				signOut,
				resendConfirmationEmail,
			}}>
			{children}
		</AuthContext.Provider>
	);
}

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};
