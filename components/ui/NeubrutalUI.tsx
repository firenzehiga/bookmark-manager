"use client";

import React from "react";
import {
	Code2,
	Laugh,
	ShoppingBag,
	Box,
	BookOpen,
	Gamepad2,
	Tag,
	Globe,
	Lock,
	Sun,
	Moon,
} from "lucide-react";
import { BOOKMARK_CATEGORIES, CategoryIconName } from "@/types/bookmark";
import { useTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<CategoryIconName, React.ComponentType<{ className?: string }>> = {
	Code2,
	Laugh,
	ShoppingBag,
	Box,
	BookOpen,
	Gamepad2,
};

export function CategoryIcon({
	name,
	className = "w-3.5 h-3.5",
}: {
	name?: CategoryIconName | string;
	className?: string;
}) {
	const Icon = (name && ICON_MAP[name as CategoryIconName]) || Tag;
	return <Icon className={className} />;
}

export function CategoryBadge({
	tagId,
	size = "sm",
	className,
}: {
	tagId: string;
	size?: "xs" | "sm" | "md";
	className?: string;
}) {
	const cat = BOOKMARK_CATEGORIES.find((c) => c.id === tagId);
	const sizeCls =
		size === "xs"
			? "px-2.5 py-0.5 text-[11px] gap-1"
			: size === "md"
			? "px-3.5 py-1.5 text-xs gap-1.5"
			: "px-3 py-1 text-xs gap-1.5";

	return (
		<span
			className={cn(
				"inline-flex items-center font-heading font-bold rounded-full border-2 border-nb-border nb-shadow-sm whitespace-nowrap",
				cat ? cat.badgeClass : "bg-nb-surface-mid text-nb-fg",
				sizeCls,
				className
			)}>
			<CategoryIcon name={cat?.icon} className="w-3.5 h-3.5 shrink-0" />
			<span>{cat ? cat.label : `#${tagId}`}</span>
		</span>
	);
}

export function VisibilityBadge({
	isPublic,
	className,
}: {
	isPublic: boolean;
	className?: string;
}) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border-2 border-nb-border text-[11px] font-heading font-bold nb-shadow-sm whitespace-nowrap",
				isPublic
					? "bg-nb-mint text-nb-ink"
					: "bg-nb-surface-mid text-nb-fg",
				className
			)}>
			{isPublic ? (
				<Globe className="w-3 h-3 shrink-0" />
			) : (
				<Lock className="w-3 h-3 shrink-0" />
			)}
			<span>{isPublic ? "Public" : "Private"}</span>
		</span>
	);
}

/**
 * Standalone container-free Brand Logo (Neubrutalism Option A — zero enclosing box)
 */
export function BrandLogo({
	size = 32,
	className,
}: {
	size?: number;
	className?: string;
}) {
	return (
		<img
			src="/images/logo.png"
			alt="Bookmark Manager Logo"
			width={size}
			height={Math.round(size * (630 / 758))}
			style={{ width: size, height: "auto" }}
			className={cn("select-none shrink-0 object-contain", className)}
		/>
	);
}

export function ThemeToggle({ className }: { className?: string }) {
	const { theme, toggleTheme } = useTheme();
	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={theme === "dark" ? "Ganti ke Light Mode" : "Ganti ke Dark Mode"}
			title={theme === "dark" ? "Light Mode" : "Dark Mode"}
			className={cn(
				"w-9 h-9 inline-flex items-center justify-center rounded-full border-2 border-nb-border bg-nb-surface text-nb-fg nb-shadow-sm nb-press-sm cursor-pointer",
				className
			)}>
			{theme === "dark" ? (
				<Sun className="w-4 h-4" />
			) : (
				<Moon className="w-4 h-4" />
			)}
		</button>
	);
}

export function NbSwitch({
	checked,
	onChange,
	ariaLabel = "Toggle",
}: {
	checked: boolean;
	onChange: (checked: boolean) => void;
	ariaLabel?: string;
}) {
	return (
		<button
			type="button"
			role="switch"
			aria-checked={checked}
			aria-label={ariaLabel}
			onClick={() => onChange(!checked)}
			className={cn(
				"relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-nb-border transition-colors cursor-pointer",
				checked ? "bg-nb-mint" : "bg-nb-surface-mid"
			)}>
			<span
				className={cn(
					"inline-block h-5 w-5 rounded-full border-2 border-nb-border bg-nb-surface transition-transform",
					checked ? "translate-x-5" : "translate-x-0.5"
				)}
			/>
		</button>
	);
}

type NbButtonVariant = "primary" | "accent" | "secondary" | "danger" | "ghost";
type NbButtonSize = "sm" | "md" | "lg";

export function NbButton({
	variant = "primary",
	size = "md",
	className,
	children,
	...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: NbButtonVariant;
	size?: NbButtonSize;
}) {
	const vCls: Record<NbButtonVariant, string> = {
		primary:
			"bg-nb-primary text-nb-on-primary border-2 border-nb-border nb-shadow-md nb-press",
		accent:
			"bg-nb-secondary text-nb-on-secondary border-2 border-nb-border nb-shadow-md nb-press",
		secondary:
			"bg-nb-surface text-nb-fg border-2 border-nb-border nb-shadow-md nb-press",
		danger:
			"bg-nb-error text-nb-on-error border-2 border-nb-border nb-shadow-md nb-press",
		ghost:
			"bg-transparent text-nb-fg border-2 border-transparent hover:border-nb-border hover:bg-nb-surface-mid",
	};
	const sCls: Record<NbButtonSize, string> = {
		sm: "px-3.5 py-1.5 text-xs gap-1.5",
		md: "px-5 py-2.5 text-sm gap-2",
		lg: "px-7 py-3 text-base gap-2.5",
	};

	return (
		<button
			{...props}
			className={cn(
				"inline-flex items-center justify-center rounded-full font-heading font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
				vCls[variant],
				sCls[size],
				className
			)}>
			{children}
		</button>
	);
}
