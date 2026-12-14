import type { SyntheticEvent } from "react";
import type { Project } from "../data/projects";
import { getProjectPreview } from "../utils/projectPreview";

type ProjectThumbProps = {
  project: Project;
  number: string;
  /** 재생 버튼 모양을 겹쳐 보여 줄지 (상세 화면에서 영상으로 연결될 때) */
  showPlay?: boolean;
};

export function ProjectThumb({ project, number, showPlay = false }: ProjectThumbProps) {
  const { image, fallbackImage } = getProjectPreview(project);

  const useFallback = (event: SyntheticEvent<HTMLImageElement>) => {
    if (fallbackImage && event.currentTarget.src !== fallbackImage) event.currentTarget.src = fallbackImage;
  };

  return (
    <div className="thumb">
      {image ? (
        <>
          <img className="thumb__image" src={image} alt={`${project.title} 화면`} loading="lazy" decoding="async" onError={useFallback} />
          {showPlay ? (
            <span className="thumb__play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          ) : null}
        </>
      ) : (
        <div className="thumb__fallback">
          <span className={`thumb__label accent-${project.card.accent}`}>{project.card.label}</span>
          <span className="thumb__tagline">{project.card.tagline}</span>
          <span className="thumb__note">$ preview not found</span>
        </div>
      )}
      <span className="thumb__number">{number} /</span>
      {project.award ? <span className="thumb__award">★ {project.award}</span> : null}
    </div>
  );
}
