import { Link, useSearchParams } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { ProjectThumb } from "../components/ProjectThumb";
import { projects, type Project } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getProjectPreview, projectNumber, teamLabel } from "../utils/projectPreview";

const filters = [
  { id: "all", label: "전체" },
  { id: "team", label: "팀" },
  { id: "solo", label: "개인" },
  { id: "award", label: "★ 수상" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function matches(project: Project, filter: FilterId) {
  if (filter === "all") return true;
  if (filter === "award") return Boolean(project.award);
  return project.card.kind === filter;
}

export function ProjectsPage() {
  useDocumentTitle("Projects");
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("filter");
  const filter: FilterId = filters.some((item) => item.id === requested) ? (requested as FilterId) : "all";
  const shown = projects.map((project, index) => ({ project, number: projectNumber(index) })).filter(({ project }) => matches(project, filter));

  return (
    <main className="page">
      <PageHeader title="PROJECTS" command={`ls ~/projects --sort=recent · total ${shown.length}`} />

      <div className="filters" role="group" aria-label="프로젝트 분류">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip${item.id === filter ? " is-active" : ""}`}
            aria-pressed={item.id === filter}
            onClick={() => setSearchParams(item.id === "all" ? {} : { filter: item.id }, { replace: true })}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {shown.map(({ project, number }) => {
          const { demoUrl } = getProjectPreview(project);
          const detail = `/projects/${project.slug}`;
          return (
            <article className="card project-card fade-up" key={project.slug}>
              <div className="project-card__media">
                <ProjectThumb project={project} number={number} />
              </div>
              <div className="project-card__body">
                <h2 className="project-card__title">
                  {/* 카드 전체를 덮는 링크: 카드 어디를 눌러도 상세 화면으로 이동 */}
                  <Link to={detail} className="project-card__stretched">
                    {project.title}
                  </Link>
                </h2>
                <p className="project-card__meta">
                  {project.period} · {teamLabel(project)}
                </p>
                <p className="project-card__desc">{project.card.shortDesc}</p>
                <p className="project-card__role">
                  <span className="tone-green">role </span>
                  {project.card.shortRole}
                </p>
                <p className="project-card__stack">{project.tags.slice(0, 5).join(" · ")}</p>
                <div className="project-card__links">
                  <span className="project-card__more" aria-hidden="true">
                    › 자세히 보기
                  </span>
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      › GitHub
                    </a>
                  ) : null}
                  {demoUrl ? (
                    <a href={demoUrl} target="_blank" rel="noreferrer">
                      › 시연 영상
                    </a>
                  ) : null}
                  {project.deployUrl ? (
                    <a href={project.deployUrl} target="_blank" rel="noreferrer">
                      › 서비스
                    </a>
                  ) : null}
                  {!project.githubUrl && !project.deployUrl ? <span className="tone-muted">기획·와이어프레임 프로젝트 (코드 없음)</span> : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
