import { useState } from "react";
import type { ProjectMedia } from "../data/projects";
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl, isYouTubeShorts } from "../utils/youtube";

type MediaPlayerProps = {
  media: ProjectMedia[];
  title: string;
};

function YouTubeItem({ item, title }: { item: ProjectMedia; title: string }) {
  const [playing, setPlaying] = useState(false);
  const thumbnail = getYouTubeThumbnailUrl(item.src, "hq");
  const embed = getYouTubeEmbedUrl(item.src);
  const label = item.caption ?? item.alt ?? `${title} 시연 영상`;
  const shape = isYouTubeShorts(item.src) ? " is-vertical" : "";

  if (!embed) return null;

  if (playing) {
    return (
      <div className={`player${shape}`}>
        <iframe
          src={embed}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button type="button" className={`player player--poster${shape}`} onClick={() => setPlaying(true)} aria-label={`${label} 재생`}>
      {thumbnail ? <img src={thumbnail} alt="" loading="lazy" /> : null}
      <span className="thumb__play" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
      </span>
      <span className="thumb__file">▶ {label}</span>
    </button>
  );
}

export function MediaPlayer({ media, title }: MediaPlayerProps) {
  const playable = media.filter((item) => item.type === "youtube" || item.type === "video" || item.type === "image");
  if (!playable.length) return null;

  return (
    <div className={`media-list${playable.length > 1 ? " is-multiple" : ""}`}>
      {playable.map((item) =>
        item.type === "youtube" ? (
          <YouTubeItem key={item.src} item={item} title={title} />
        ) : item.type === "video" ? (
          <figure className="media-figure" key={item.src}>
            <video className="player player--video" src={item.src} poster={item.poster} controls preload="none" playsInline aria-label={item.alt ?? `${title} 시연 영상`} />
            {item.caption ? <figcaption>{item.caption}</figcaption> : null}
          </figure>
        ) : (
          <figure className="media-figure" key={item.src}>
            <img src={item.src} alt={item.alt ?? title} loading="lazy" />
            {item.caption ? <figcaption>{item.caption}</figcaption> : null}
          </figure>
        ),
      )}
    </div>
  );
}
