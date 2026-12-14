import type { Project } from "../data/projects";
import { getProjectPreview } from "../utils/projectPreview";

type ProjectThumbProps = {
  project: Project;
  number: string;
};

export function ProjectThumb({ project, number }: ProjectThumbProps) {
  const { image, demoUrl } = getProjectPreview(project);

  return (
    <div className="thumb">
      {image ? (
        <>
          <img className="thumb__image" src={image} alt="" loading="lazy" decoding="async" />
          {demoUrl ? (
            <span className="thumb__play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          ) : null}
          <span className="thumb__file">▶ {project.slug}-demo</span>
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
