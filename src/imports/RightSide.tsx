function TabContainer() {
  return (
    <div className="basis-0 box-border content-stretch flex grow items-center justify-center min-h-px min-w-px px-[24px] py-0 relative shrink-0" data-name="Tab Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#333333] text-[14px] text-center text-nowrap tracking-[0.14px]">
        <p className="leading-[16px] whitespace-pre">Case Timeline</p>
      </div>
    </div>
  );
}

function TabLine() {
  return <div className="bg-[#c34400] h-[2px] rounded-[1px] shrink-0 w-full" data-name="tab line" />;
}

function Tabs() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[34px] items-center justify-center relative shrink-0 z-[3]" data-name="Tabs">
      <TabContainer />
      <TabLine />
    </div>
  );
}

function TabContainer1() {
  return (
    <div className="basis-0 box-border content-stretch flex grow items-center justify-center min-h-px min-w-px px-[24px] py-0 relative shrink-0" data-name="Tab Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#333333] text-[14px] text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">Submitted Evidence</p>
      </div>
    </div>
  );
}

function TabLine1() {
  return <div className="bg-[#6e6e6e] h-px rounded-[1px] shrink-0 w-full" data-name="tab line" />;
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[2px] items-start justify-end relative shrink-0 w-full" data-name="Container">
      <TabLine1 />
    </div>
  );
}

function Tabs1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[34px] items-center justify-center relative shrink-0 z-[2]" data-name="Tabs">
      <TabContainer1 />
      <Container />
    </div>
  );
}

function TabContainer2() {
  return (
    <div className="basis-0 box-border content-stretch flex grow items-center justify-center min-h-px min-w-px px-[24px] py-0 relative shrink-0" data-name="Tab Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#333333] text-[14px] text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">Audit Trail</p>
      </div>
    </div>
  );
}

function TabLine2() {
  return <div className="bg-[#6e6e6e] h-px rounded-[1px] shrink-0 w-full" data-name="tab line" />;
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[2px] items-start justify-end relative shrink-0 w-full" data-name="Container">
      <TabLine2 />
    </div>
  );
}

function Tabs2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[34px] items-center justify-center relative shrink-0 z-[1]" data-name="Tabs">
      <TabContainer2 />
      <Container1 />
    </div>
  );
}

function CaseDetailTabs() {
  return (
    <div className="box-border content-stretch flex isolate items-start mb-[-1px] relative shrink-0 w-full z-[2]" data-name="Case detail tabs">
      <Tabs />
      <Tabs1 />
      <Tabs2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#fdfdfd] h-[791px] mb-[-1px] relative rounded-bl-[4px] rounded-br-[4px] rounded-tr-[4px] shrink-0 w-full z-[1]">
      <div aria-hidden="true" className="absolute border border-[#6e6e6e] border-solid inset-0 pointer-events-none rounded-bl-[4px] rounded-br-[4px] rounded-tr-[4px]" />
    </div>
  );
}

export default function RightSide() {
  return (
    <div className="box-border content-stretch flex flex-col isolate items-start pb-[2px] pt-0 px-0 relative size-full" data-name="Right side">
      <CaseDetailTabs />
      <Frame />
    </div>
  );
}