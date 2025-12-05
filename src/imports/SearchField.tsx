import { Search } from "lucide-react";

interface SearchFieldProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function SearchField({ placeholder = "Search transcripts, tags, officers...", value, onChange }: SearchFieldProps) {
  return (
    <div className="flex items-center relative w-[280px]" data-name="Search field">
      <div className="bg-white h-[30px] relative rounded-[2px] w-full">
        <div aria-hidden="true" className="absolute border border-[#d1d2d4] border-solid inset-0 pointer-events-none rounded-[2px]" />
        <div className="absolute left-[12px] size-[28px] top-px flex items-center justify-center">
          <Search className="size-4 text-[#74767c]" />
        </div>
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="absolute bg-transparent border-none font-['Inter',sans-serif] font-normal h-full left-[48px] outline-none placeholder:italic placeholder:text-[#74767c] right-[16px] text-[#333333] text-[14px] tracking-[0.14px] w-[calc(100%-64px)]"
        />
      </div>
    </div>
  );
}
