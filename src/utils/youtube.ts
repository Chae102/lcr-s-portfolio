export function getYouTubeVideoId(src: string) {
  const trimmedSrc = src.trim();

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmedSrc)) {
    return trimmedSrc;
  }

  try {
    const parsedUrl = new URL(trimmedSrc);
    let videoId = "";

    if (parsedUrl.hostname.includes("youtu.be")) {
      videoId = parsedUrl.pathname.split("/").filter(Boolean)[0] ?? "";
    }

    if (parsedUrl.hostname.includes("youtube.com")) {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v") ?? "";
      }

      if (parsedUrl.pathname.startsWith("/shorts/")) {
        videoId = parsedUrl.pathname.split("/shorts/")[1]?.split("/")[0] ?? "";
      }

      if (parsedUrl.pathname.startsWith("/embed/")) {
        videoId = parsedUrl.pathname.split("/embed/")[1]?.split("/")[0] ?? "";
      }
    }

    return videoId || null;
  } catch {
    return null;
  }
}

/** maxres는 16:9 고화질(위아래 검은 띠 없음), hq는 모든 영상에 있는 4:3 이미지 */
export function getYouTubeThumbnailUrl(src: string, size: "maxres" | "hq" = "maxres") {
  const videoId = getYouTubeVideoId(src);
  return videoId ? `https://i.ytimg.com/vi/${videoId}/${size}default.jpg` : null;
}

export function getYouTubeEmbedUrl(src: string) {
  const videoId = getYouTubeVideoId(src);
  return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0` : null;
}

export function isYouTubeShorts(src: string) {
  return src.includes("/shorts/");
}
