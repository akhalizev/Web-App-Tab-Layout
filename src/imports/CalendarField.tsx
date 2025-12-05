import { Calendar as CalendarIcon } from "lucide-react";

interface CalendarFieldProps {
  date?: {
    from?: Date;
    to?: Date;
  };
  onClick?: () => void;
}

export default function CalendarField({ date, onClick }: CalendarFieldProps) {
  const displayText = date?.from ? (
    date.to ? (
      `${date.from.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${date.to.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`
    ) : (
      date.from.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    )
  ) : (
    'Date range'
  );

  const isPlaceholder = !date?.from;

  return (
    <div
      className="relative flex items-center h-[30px] w-[260px] bg-white border border-[#d1d2d4] rounded-[2px] px-[16px] cursor-pointer hover:border-[#b0b2b4] transition-colors py-[0px]"
      data-name="Calendar field"
      onClick={onClick}
    >
      <div className={`flex-1 text-[14px] tracking-[0.14px] ${isPlaceholder ? 'italic text-[#74767c]' : 'text-[#333333]'}`}>
        {displayText}
      </div>
      <CalendarIcon className="size-3.5 text-[#333333] ml-2" />
    </div>
  );
}
