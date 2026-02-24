interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-14 ${align === "center" ? "text-center" : "text-left"}`}>
      <div
        className={`w-8 h-0.5 bg-saffron mb-5 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      <h2
        className={`font-heading font-extrabold tracking-tight ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm max-w-md leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/50" : "text-gray-400"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
