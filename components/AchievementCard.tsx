interface AchievementCardProps {
  title: string;
  description: string;
  category: string;
  stats?: string;
}

export default function AchievementCard({
  title,
  description,
  category,
  stats,
}: AchievementCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow border-l-4 border-saffron p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron bg-saffron/10 px-3 py-1 rounded-full">
          {category}
        </span>
      </div>
      <h3 className="font-heading font-bold text-gray-900 mb-2 tracking-tight">
        {title}
      </h3>
      <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
      {stats && (
        <div className="mt-4">
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-bjpgreen bg-bjpgreen/10 px-3 py-1 rounded-full">
            {stats}
          </span>
        </div>
      )}
    </div>
  );
}
