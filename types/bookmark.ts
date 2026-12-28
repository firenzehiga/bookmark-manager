// ============================================
// BOOKMARK TYPES
// ============================================

/**
 * Core Bookmark entity from database
 */
export interface Bookmark {
	id: number;
	title: string;
	url: string;
	description: string | null;
	tags: string[];
	is_public: boolean;
	user_id: string;
	created_at: string;
	updated_at?: string;
}

/**
 * Data Transfer Object for creating a new bookmark
 */
export interface CreateBookmarkDTO {
	title: string;
	url: string;
	description?: string;
	tags?: string[];
	is_public?: boolean;
	user_id: string;
}

/**
 * Data Transfer Object for updating an existing bookmark
 */
export type UpdateBookmarkDTO = Partial<Omit<CreateBookmarkDTO, "user_id">>;

/**
 * Form data structure for bookmark forms (frontend)
 */
export interface BookmarkFormData {
	title: string;
	url: string;
	description: string;
	tags: string[];
	is_public: boolean;
}

export type CategoryIconName =
	| "Code2"
	| "Laugh"
	| "ShoppingBag"
	| "Box"
	| "BookOpen"
	| "Gamepad2";

/**
 * Bookmark category option (100% official Lucide vector icons, zero emojis)
 */
export interface BookmarkCategory {
	id: string;
	label: string;
	icon: CategoryIconName;
	badgeClass: string;
	barColor: string;
}

export const BOOKMARK_CATEGORIES: readonly BookmarkCategory[] = [
	{
		id: "ngoding",
		label: "Ngoding",
		icon: "Code2",
		badgeClass: "bg-nb-secondary text-nb-ink",
		barColor: "#00D2FF",
	},
	{
		id: "meme",
		label: "Meme",
		icon: "Laugh",
		badgeClass: "bg-nb-tertiary text-nb-on-tertiary",
		barColor: "#7E30E1",
	},
	{
		id: "shopping",
		label: "Shopping",
		icon: "ShoppingBag",
		badgeClass: "bg-nb-orange text-nb-ink",
		barColor: "#FF4B13",
	},
	{
		id: "roblox",
		label: "Roblox",
		icon: "Box",
		badgeClass: "bg-nb-mint text-nb-ink",
		barColor: "#4ADE80",
	},
	{
		id: "education",
		label: "Education",
		icon: "BookOpen",
		badgeClass: "bg-nb-pink text-nb-ink",
		barColor: "#FFA2D2",
	},
	{
		id: "gaming",
		label: "Gaming",
		icon: "Gamepad2",
		badgeClass: "bg-nb-primary text-nb-ink",
		barColor: "#FFDC60",
	},
] as const;
