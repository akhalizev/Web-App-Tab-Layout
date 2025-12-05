import { X } from "lucide-react";
import { availableTags, getTagColorClasses } from "./case-timeline-evidence";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";

interface TagFilterBarProps {
  selectedTags: string[];
  onToggleTag: (tagId: string) => void;
  onClearAll: () => void;
}

export function TagFilterBar({ selectedTags, onToggleTag, onClearAll }: TagFilterBarProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-50 border-b border-slate-200">
      <span className="text-sm text-slate-600 flex-shrink-0">Filter by tags:</span>

      <ScrollArea className="flex-1">
        <div className="flex items-center gap-2 pb-1">
          {availableTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.id);
            const colors = getTagColorClasses(tag.color);

            return (
              <button
                key={tag.id}
                onClick={() => onToggleTag(tag.id)}
                className={`
                  ${isSelected ? `${colors.bg} ${colors.text}` : 'bg-white text-slate-600 border border-slate-300'}
                  ${colors.hover}
                  flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs
                  transition-all hover:shadow-sm flex-shrink-0
                `}
              >
                <span>{tag.name}</span>
                {isSelected && <X className="size-3" />}
              </button>
            );
          })}
        </div>
      </ScrollArea>

      {selectedTags.length > 0 && (
        <button
          onClick={onClearAll}
          className="text-xs text-slate-500 hover:text-slate-700 flex-shrink-0 underline"
        >
          Clear all ({selectedTags.length})
        </button>
      )}
    </div>
  );
}
