import Image from "next/image";
import Link from "next/link";

interface NewsCardProps {
  image: string;
  title: string;
  date: string;
  excerpt: string;
  link?: string;
}

export default function NewsCard({ image, title, date, excerpt, link }: NewsCardProps) {
  return (
    <div className="bg-white rounded border border-gray-100 hover:border-gray-200 transition-all overflow-hidden flex flex-col sm:flex-row group">
      {/* Image */}
      <div className="relative w-full sm:w-44 h-44 sm:h-auto flex-shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, 176px"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <span className="text-[10px] font-semibold text-saffron uppercase tracking-widest">{date}</span>
          <h3 className="font-heading font-bold text-gray-900 mt-1.5 line-clamp-2 text-sm leading-snug tracking-tight">
            {title}
          </h3>
          <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">{excerpt}</p>
        </div>
        {link && (
          <Link
            href={link}
            className="text-saffron font-semibold text-xs mt-4 hover:text-saffron-dark transition-colors inline-flex items-center gap-1.5 uppercase tracking-wider"
          >
            Read More
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}
