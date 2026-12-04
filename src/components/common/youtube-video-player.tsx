import { LuYoutube } from "react-icons/lu";

interface YouTubeVideoPlayerProps {
  videoUrl?: string | null;
  title?: string;
}

function getYouTubeVideoId(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    let videoId: string | null = null;

    if (hostname === "youtu.be" || hostname === "www.youtu.be") {
      videoId = parsedUrl.pathname.split("/")[1];
    } else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtube-nocookie.com",
        "www.youtube-nocookie.com",
      ].includes(hostname)
    ) {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v");
      } else {
        const match = parsedUrl.pathname.match(
          /^\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/,
        );

        videoId = match?.[2] ?? null;
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return videoId;
  } catch {
    return null;
  }
}

export default function YouTubeVideoPlayer({
  videoUrl,
  title = "YouTube Video",
}: YouTubeVideoPlayerProps) {
  if (!videoUrl) return null;

  const videoId = getYouTubeVideoId(videoUrl);

  if (!videoId) {
    return (
      <div className="mt-8 rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-600">
        সঠিক YouTube ভিডিও লিংক পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <section className="mt-8">
      {/* VIDEO PLAYER */}
      <div className="group relative w-full overflow-hidden">
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title={title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
