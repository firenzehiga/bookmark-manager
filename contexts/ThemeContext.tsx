"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
	theme: Theme;
	toggleTheme: () => void;
	setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<Theme>("light");

	useEffect(() => {
		try {
			const stored = localStorage.getItem("bm-theme") as Theme | null;
			const initial: Theme =
				stored === "dark" || stored === "light" ? stored : "light";
			setThemeState(initial);
			document.documentElement.classList.toggle("dark", initial === "dark");
		} catch {
			// Ignore storage errors
		}
	}, []);

	const setTheme = (next: Theme) => {
		setThemeState(next);
		document.documentElement.classList.toggle("dark", next === "dark");
		try {
			localStorage.setItem("bm-theme", next);
		} catch {
			// Ignore storage errors
		}
	};

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return ctx;
}
