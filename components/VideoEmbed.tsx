interface VideoEmbedProps {
  videoId: string;
  title: string;
}

export default function VideoEmbed({ videoId, title }: VideoEmbedProps) {
  return (
    <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg bg-gray-900">
      <iframe
        srcDoc={`
          <style>
            *{padding:0;margin:0;overflow:hidden}
            html,body{height:100%}
            img,span{position:absolute;width:100%;top:0;bottom:0;margin:auto}
            span{height:80px;width:80px;left:50%;top:50%;transform:translate(-50%,-50%);
              background:rgba(255,153,51,0.9);border-radius:50%;display:flex;align-items:center;justify-content:center}
            span::after{content:'';border-left:24px solid white;border-top:14px solid transparent;
              border-bottom:14px solid transparent;margin-left:4px}
          </style>
          <a href="https://www.youtube.com/embed/${videoId}?autoplay=1">
            <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="${title}">
            <span></span>
          </a>
        `}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title={title}
        className="absolute top-0 left-0 w-full h-full border-0"
      />
    </div>
  );
}
