"use client";

export default function InstagramVideo({
  src,
  poster,
}: {
  src: string;
  poster: string;
}) {
  return (
    <video
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className="w-full h-full object-cover"
      onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
      onMouseLeave={(e) => {
        const v = e.target as HTMLVideoElement;
        v.pause();
        v.currentTime = 0;
      }}
    />
  );
}
