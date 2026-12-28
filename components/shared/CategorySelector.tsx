"use client";

import { BOOKMARK_CATEGORIES } from "@/types/bookmark";
import { CategoryIcon } from "@/components/ui/NeubrutalUI";
import { Check } from "lucide-react";

interface CategorySelectorProps {
	selectedTags: string[];
	onTagToggle: (tagId: string) => void;
	singleSelect?: boolean;
	showTags?: boolean;
}

export function CategorySelector({
	selectedTags,
	onTagToggle,
	singleSelect = false,
	showTags = false,
}: CategorySelectorProps) {
	return (
		<div className="space-y-2.5">
			<label className="block text-xs font-heading font-bold uppercase tracking-wider text-nb-fg">
				Kategori Bookmark {!singleSelect && "(Maks. 2)"}
			</label>
			<div className="flex flex-wrap gap-2">
				{BOOKMARK_CATEGORIES.map((category) => {
					const isSelected = selectedTags.includes(category.id);
					const isDisabled =
						!singleSelect && selectedTags.length >= 2 && !isSelected;

					return (
						<button
							key={category.id}
							type="button"
							disabled={isDisabled}
							onClick={() => onTagToggle(category.id)}
							className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-nb-border font-heading font-bold text-xs cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
								isSelected
									? `${category.badgeClass} nb-shadow-sm`
									: "bg-nb-surface-low text-nb-fg hover:bg-nb-surface-mid"
							}`}>
							<CategoryIcon name={category.icon} className="w-3.5 h-3.5" />
							<span>{category.label}</span>
							{isSelected && <Check className="w-3.5 h-3.5 ml-0.5" />}
						</button>
					);
				})}
			</div>

			{showTags && selectedTags.length > 0 && (
				<p className="text-xs font-mono text-nb-muted">
					Terpilih: {selectedTags.join(", ")}
				</p>
			)}
		</div>
	);
}
