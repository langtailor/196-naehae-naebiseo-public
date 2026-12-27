export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return <iframe
    className="h-full w-full border-0"
    src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`}
    title={title}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />;
}
