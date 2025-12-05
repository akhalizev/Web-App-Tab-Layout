import { Plus, Check } from "lucide-react";
import { availableTags, getTagColorClasses } from "./case-timeline-evidence";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

interface TagSelectorProps {
  currentTags: string[];
  onAddTag: (tagId: string) => void;
  variant?: "button" | "icon";
}

export function TagSelector({ currentTags, onAddTag, variant = "button" }: TagSelectorProps) {
  const availableToAdd = availableTags.filter(tag => !currentTags.includes(tag.id));

  if (availableToAdd.length === 0) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
        {variant === "icon" ? (
          <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors">
            <Plus className="size-3" />
            <span>Tag</span>
          </button>
        ) : (
          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-slate-500 hover:text-slate-700">
            <Plus className="size-3 mr-1" />
            Add Tag
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Add Tag</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {availableToAdd.map((tag) => {
          const colors = getTagColorClasses(tag.color);
          return (
            <DropdownMenuItem
              key={tag.id}
              onClick={(e) => {
                e.stopPropagation();
                onAddTag(tag.id);
              }}
              className="cursor-pointer"
            >
              <div className={`w-3 h-3 rounded-sm ${colors.bg} mr-2 flex-shrink-0`} />
              <span>{tag.name}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
