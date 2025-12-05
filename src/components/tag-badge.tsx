import { X } from "lucide-react";
import { availableTags, getTagColorClasses } from "./case-timeline-evidence";
import { Badge } from "./ui/badge";

interface TagBadgeProps {
  tagId: string;
  onRemove?: () => void;
  size?: "sm" | "md";
  showRemove?: boolean;
}

export function TagBadge({ tagId, onRemove, size = "md", showRemove = false }: TagBadgeProps) {
  const tag = availableTags.find(t => t.id === tagId);

  if (!tag) return null;

  const colors = getTagColorClasses(tag.color);
  const sizeClasses = size === "sm" ? "text-[10px] h-5 px-1.5" : "text-xs h-6 px-2";

  return (
    <Badge
      className={`${colors.bg} ${colors.text} ${showRemove && colors.hover} border-0 ${sizeClasses} font-normal flex items-center gap-1 transition-colors`}
    >
      <span>{tag.name}</span>
      {showRemove && onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:bg-black/10 rounded-sm p-0.5 -mr-0.5"
        >
          <X className="size-3" />
        </button>
      )}
    </Badge>
  );
}
