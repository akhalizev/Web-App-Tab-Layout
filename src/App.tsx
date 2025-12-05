import { useState } from 'react';
import { CaseTimeline } from './components/case-timeline';
import { FileExplorer } from './components/file-explorer';
import { evidenceItemsRaw } from './components/case-timeline-evidence';
import { File, X } from 'lucide-react';
import { Button } from './components/ui/button';

type TabType = 'timeline' | 'evidence' | 'audit' | 'files';

interface TabProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function Tab({ label, isActive, onClick }: TabProps) {
  return (
    <div 
      className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[34px] items-center justify-center relative shrink-0 cursor-pointer hover:bg-gray-50 transition-colors"
      onClick={onClick}
      data-name="Tabs"
    >
      <div className="basis-0 box-border content-stretch flex grow items-center justify-center min-h-px min-w-px px-[24px] py-0 relative shrink-0" data-name="Tab Container">
        <div 
          className={`flex flex-col ${isActive ? "font-['Inter:Semi_Bold',sans-serif] font-semibold" : "font-['Inter:Regular',sans-serif] font-normal"} justify-center leading-[0] not-italic relative shrink-0 text-[#333333] text-[14px] text-center text-nowrap ${isActive ? 'tracking-[0.14px]' : ''}`}
        >
          <p className={isActive ? "leading-[16px] whitespace-pre" : "leading-[normal] whitespace-pre"}>{label}</p>
        </div>
      </div>
      {isActive ? (
        <div className="bg-[#c34400] h-[2px] rounded-[1px] shrink-0 w-full" data-name="tab line" />
      ) : (
        <div className="content-stretch flex flex-col gap-[10px] h-[2px] items-start justify-end relative shrink-0 w-full" data-name="Container">
          <div className="bg-[#6e6e6e] h-px rounded-[1px] shrink-0 w-full" data-name="tab line" />
        </div>
      )}
    </div>
  );
}

function CaseDetailTabs({ activeTab, onTabChange }: { activeTab: TabType; onTabChange: (tab: TabType) => void }) {
  return (
    <div className="box-border content-stretch flex isolate items-start mb-[-1px] relative shrink-0 w-full z-[2]" data-name="Case detail tabs">
      <Tab 
        label="Case Timeline" 
        isActive={activeTab === 'timeline'} 
        onClick={() => onTabChange('timeline')}
      />
      <Tab 
        label="Submitted Evidence" 
        isActive={activeTab === 'evidence'} 
        onClick={() => onTabChange('evidence')}
      />
      <Tab
        label="Files"
        isActive={activeTab === 'files'}
        onClick={() => onTabChange('files')}
      />
      <Tab 
        label="Audit Trail" 
        isActive={activeTab === 'audit'} 
        onClick={() => onTabChange('audit')}
      />
    </div>
  );
}

interface TabContentProps {
  activeTab: TabType;
  timelineProps: any;
  fileExplorerProps: any;
}

function TabContent({ activeTab, timelineProps, fileExplorerProps }: TabContentProps) {
  return (
    <div className="bg-[#fdfdfd] min-h-full mb-[-1px] relative shrink-0 w-full z-[1]">
      <div aria-hidden="true" className="absolute border-t border-[#6e6e6e] border-solid inset-0 pointer-events-none" />
      <div className="relative z-10 h-full">
        {activeTab === 'timeline' && (
          <div className="h-full">
            <CaseTimeline {...timelineProps} />
          </div>
        )}
        {activeTab === 'evidence' && (
          <div className="p-4 md:p-8">
            <h2 className="text-[#333333] mb-4">Submitted Evidence</h2>
            <p className="text-[#6e6e6e]">Evidence content will appear here</p>
          </div>
        )}
        {activeTab === 'files' && (
          <div className="h-full p-4">
             <FileExplorer {...fileExplorerProps} />
          </div>
        )}
        {activeTab === 'audit' && (
          <div className="p-4 md:p-8">
            <h2 className="text-[#333333] mb-4">Audit Trail</h2>
            <p className="text-[#6e6e6e]">Audit trail content will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('timeline');

  // State from source App.tsx needed for components
  const [isWireframe, setIsWireframe] = useState(false);
  const [highlightedItems, setHighlightedItems] = useState<Set<string>>(new Set());
  const [focusedEvidenceId, setFocusedEvidenceId] = useState<string | null>(null);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [showImmutableRecord, setShowImmutableRecord] = useState(true);
  const [titleDisplayMode, setTitleDisplayMode] = useState<"title" | "filename">("title");
  const [showTags, setShowTags] = useState(true);
  const [assetOverlayId, setAssetOverlayId] = useState<string | null>(null);

  const toggleHighlight = (id: string) => {
    setHighlightedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleNavigateToFiles = (evidenceId: string) => {
    setFocusedEvidenceId(evidenceId);
    setActiveTab('files');
  };

  const handleNavigateToTimeline = (evidenceId: string) => {
    setFocusedEvidenceId(evidenceId);
    setActiveTab('timeline');
  };

  const handleOpenAssetOverlay = (evidenceId: string) => {
    setAssetOverlayId(evidenceId);
  };

  const handleCloseAssetOverlay = () => {
    setAssetOverlayId(null);
  };

  // Get asset details from evidence data
  const assetDetails = assetOverlayId
    ? evidenceItemsRaw.find(item => item.id === assetOverlayId)
    : null;

  return (
    <div className="h-screen w-screen flex flex-col bg-white overflow-hidden">
      {/* Fixed tabs container */}
      <div className="bg-white z-50 shadow-sm shrink-0">
        <div className="w-full">
          <div className="box-border content-stretch flex flex-col isolate items-start pb-[2px] pt-0 px-0 relative w-full" data-name="Right side">
            <CaseDetailTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </div>
      </div>
      
      {/* Tab content */}
      <div className="flex-1 overflow-hidden w-full">
        <TabContent
          activeTab={activeTab}
          timelineProps={{
            isWireframe,
            highlightedItems,
            onToggleHighlight: toggleHighlight,
            focusedEvidenceId,
            onNavigateToFiles: handleNavigateToFiles,
            onOpenAssetOverlay: handleOpenAssetOverlay,
            showAIInsights,
            showImmutableRecord,
            titleDisplayMode,
            showTags
          }}
          fileExplorerProps={{
            isWireframe,
            onNavigateToTimeline: handleNavigateToTimeline,
            focusedFileId: focusedEvidenceId,
            highlightedItems,
            onToggleHighlight: toggleHighlight,
            evidenceData: evidenceItemsRaw
          }}
        />
      </div>

      {/* Asset Details Overlay - Full window overlay */}
      {assetOverlayId && assetDetails && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/80 z-[100]"
              onClick={handleCloseAssetOverlay}
            />

            {/* Overlay Panel */}
            <div className="fixed inset-0 z-[101] flex items-center justify-center">
              <div className="bg-white w-full h-full overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <div className="flex items-center gap-3">
                    <File className="size-6 text-slate-600" />
                    <div>
                      <h2 className="text-slate-900">{assetDetails.filename || assetDetails.id}</h2>
                      <p className="text-slate-600">Asset Details</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCloseAssetOverlay}
                  >
                    <X className="size-5" />
                  </Button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="flex items-center justify-center h-full min-h-[400px] border-2 border-dashed border-slate-300 rounded-lg bg-slate-50">
                    <div className="text-center">
                      <File className="size-16 text-slate-400 mx-auto mb-4" />
                      <h3 className="text-slate-900 mb-2">Asset Details Screen Opens Here</h3>
                      <p className="text-slate-600 max-w-md">
                        Full file preview and metadata will be displayed in this overlay.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
    </div>
  );
}
