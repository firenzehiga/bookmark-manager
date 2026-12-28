import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function GET(request: Request) {
	const { searchParams, origin } = new URL(request.url);
	const code = searchParams.get("code");
	const token_hash = searchParams.get("token_hash");
	const type = searchParams.get("type");
	const oauthError =
		searchParams.get("error_description") || searchParams.get("error");
	const next = searchParams.get("next") ?? "/bookmarks";
	const safeNext = next.startsWith("/") ? next : "/bookmarks";

	if (oauthError) {
		console.error("[Auth Callback] OAuth error:", oauthError);
		return NextResponse.redirect(
			`${origin}/?error=${encodeURIComponent(oauthError)}`
		);
	}

	const cookieStore = await cookies();
	const pendingCookies: Array<{
		name: string;
		value: string;
		options?: Parameters<typeof cookieStore.set>[2];
	}> = [];

	const supabase = createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				getAll() {
					return cookieStore.getAll();
				},
				setAll(cookiesToSet) {
					cookiesToSet.forEach(({ name, value, options }) => {
						cookieStore.set(name, value, options);
						pendingCookies.push({ name, value, options });
					});
				},
			},
		}
	);

	const redirectWithCookies = (targetPath: string) => {
		const forwardedHost = request.headers.get("x-forwarded-host");
		const isLocalEnv = process.env.NODE_ENV === "development";
		const baseUrl =
			!isLocalEnv && forwardedHost ? `https://${forwardedHost}` : origin;
		const response = NextResponse.redirect(`${baseUrl}${targetPath}`);
		pendingCookies.forEach(({ name, value, options }) => {
			response.cookies.set(name, value, options);
		});
		return response;
	};

	if (code) {
		const { error } = await supabase.auth.exchangeCodeForSession(code);
		if (!error) {
			return redirectWithCookies(safeNext);
		}
		console.error(
			"[Auth Callback] exchangeCodeForSession error:",
			error.message
		);
		return NextResponse.redirect(
			`${origin}/?error=${encodeURIComponent(error.message)}`
		);
	}

	if (token_hash && type) {
		const { error } = await supabase.auth.verifyOtp({
			type: type as
				| "signup"
				| "magiclink"
				| "recovery"
				| "invite"
				| "email_change"
				| "email",
			token_hash,
		});
		if (!error) {
			return redirectWithCookies(safeNext);
		}
		console.error("[Auth Callback] verifyOtp error:", error.message);
		return NextResponse.redirect(
			`${origin}/?error=${encodeURIComponent(error.message)}`
		);
	}

	console.error("[Auth Callback] Missing code/token_hash parameter");
	return NextResponse.redirect(`${origin}/?error=auth_failed`);
}
