import { useState } from 'react';

type TabType = 'timeline' | 'evidence' | 'audit';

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
        label="Audit Trail" 
        isActive={activeTab === 'audit'} 
        onClick={() => onTabChange('audit')}
      />
    </div>
  );
}

function TabContent({ activeTab }: { activeTab: TabType }) {
  return (
    <div className="bg-[#fdfdfd] min-h-[600px] md:min-h-[791px] mb-[-1px] relative rounded-bl-[4px] rounded-br-[4px] rounded-tr-[4px] shrink-0 w-full z-[1] p-4 md:p-8">
      <div aria-hidden="true" className="absolute border border-[#6e6e6e] border-solid inset-0 pointer-events-none rounded-bl-[4px] rounded-br-[4px] rounded-tr-[4px]" />
      <div className="relative z-10">
        {activeTab === 'timeline' && (
          <div>
            <h2 className="text-[#333333] mb-4">Case Timeline</h2>
            <p className="text-[#6e6e6e]">Timeline content will appear here</p>
          </div>
        )}
        {activeTab === 'evidence' && (
          <div>
            <h2 className="text-[#333333] mb-4">Submitted Evidence</h2>
            <p className="text-[#6e6e6e]">Evidence content will appear here</p>
          </div>
        )}
        {activeTab === 'audit' && (
          <div>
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

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed tabs container */}
      <div className="sticky top-0 bg-white z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="box-border content-stretch flex flex-col isolate items-start pb-[2px] pt-0 px-0 relative w-full" data-name="Right side">
            <CaseDetailTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </div>
      </div>
      
      {/* Tab content */}
      <div className="max-w-7xl mx-auto px-4">
        <TabContent activeTab={activeTab} />
      </div>
    </div>
  );
}