import { CaseTimelineEvidence } from "./case-timeline-evidence";

export function CaseTimeline({
  isWireframe,
  highlightedItems,
  onToggleHighlight,
  focusedEvidenceId,
  onNavigateToFiles,
  onOpenAssetOverlay,
  showAIInsights,
  showImmutableRecord,
  titleDisplayMode,
  showTags
}: {
  isWireframe: boolean,
  highlightedItems?: Set<string>,
  onToggleHighlight?: (id: string) => void,
  focusedEvidenceId?: string | null,
  onNavigateToFiles?: (evidenceId: string) => void,
  onOpenAssetOverlay?: (evidenceId: string) => void,
  showAIInsights?: boolean,
  showImmutableRecord?: boolean,
  titleDisplayMode?: "title" | "filename",
  showTags?: boolean
}) {
  return (
    <div className={`h-full ${isWireframe ? 'font-mono grayscale [&_*]:rounded-none [&_*]:shadow-none [&_*]:border-black/50' : ''}`}>
      <CaseTimelineEvidence
        isWireframe={isWireframe}
        highlightedItems={highlightedItems}
        onToggleHighlight={onToggleHighlight}
        focusedEvidenceId={focusedEvidenceId}
        onNavigateToFiles={onNavigateToFiles}
        onOpenAssetOverlay={onOpenAssetOverlay}
        showAIInsights={showAIInsights}
        showImmutableRecord={showImmutableRecord}
        titleDisplayMode={titleDisplayMode}
        showTags={showTags}
      />
    </div>
  );
}