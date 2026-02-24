interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
  total: number;
}

export default function TimelineItem({ year, title, description, index, total }: TimelineItemProps) {
  const isLast = index === total - 1;

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:grid md:grid-cols-[120px_auto_1fr] gap-0 group">
        {/* Year */}
        <div className="text-right pr-8 pt-0.5">
          <span className="text-sm font-heading font-bold text-gray-900 tracking-tight">
            {year}
          </span>
        </div>

        {/* Dot + Line */}
        <div className="flex flex-col items-center">
          <div className="w-2.5 h-2.5 rounded-full bg-saffron mt-1.5 flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
          {!isLast && <div className="w-px bg-gray-200 flex-1" />}
        </div>

        {/* Content */}
        <div className={`pl-8 ${isLast ? "pb-0" : "pb-10"}`}>
          <h3 className="font-heading font-semibold text-gray-900 text-sm tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-xs text-gray-400 mt-1.5 leading-relaxed max-w-lg">
            {description}
          </p>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden flex gap-4">
        {/* Dot + Line */}
        <div className="flex flex-col items-center">
          <div className="w-2 h-2 rounded-full bg-saffron mt-2 flex-shrink-0" />
          {!isLast && <div className="w-px bg-gray-200 flex-1" />}
        </div>

        {/* Content */}
        <div className={`${isLast ? "pb-0" : "pb-8"}`}>
          <span className="text-[11px] font-bold text-saffron tracking-wide">
            {year}
          </span>
          <h3 className="font-heading font-semibold text-gray-900 text-sm tracking-tight leading-snug mt-0.5">
            {title}
          </h3>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </>
  );
}
