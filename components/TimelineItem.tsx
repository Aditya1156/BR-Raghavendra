interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
}

export default function TimelineItem({ year, title, description, index }: TimelineItemProps) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-center mb-8 last:mb-0">
      {/* Desktop: alternating layout */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6 w-full items-center">
        {/* Left content */}
        <div className={`${isLeft ? "" : "order-3"}`}>
          {isLeft && (
            <div className="bg-white rounded-lg shadow-lg p-6 ml-auto max-w-md border-l-4 border-saffron">
              <span className="inline-block bg-saffron text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                {year}
              </span>
              <h3 className="font-heading font-bold text-gray-900 tracking-tight">{title}</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{description}</p>
            </div>
          )}
        </div>

        {/* Center dot */}
        <div className="flex flex-col items-center order-2">
          <div className="w-4 h-4 bg-saffron rounded-full border-4 border-saffron-100 z-10" />
        </div>

        {/* Right content */}
        <div className={`${isLeft ? "order-3" : ""}`}>
          {!isLeft && (
            <div className="bg-white rounded-lg shadow-lg p-6 mr-auto max-w-md border-l-4 border-saffron">
              <span className="inline-block bg-saffron text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                {year}
              </span>
              <h3 className="font-heading font-bold text-gray-900 tracking-tight">{title}</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="md:hidden flex gap-4 w-full">
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 bg-saffron rounded-full flex-shrink-0 mt-2" />
          <div className="w-0.5 bg-saffron/30 flex-1" />
        </div>
        <div className="bg-white rounded-lg shadow-lg p-5 flex-1 border-l-4 border-saffron mb-2">
          <span className="inline-block bg-saffron text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
            {year}
          </span>
          <h3 className="font-heading font-bold text-sm text-gray-900 tracking-tight">{title}</h3>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
