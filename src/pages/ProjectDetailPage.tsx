import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { MediaPlayer } from "../components/MediaPlayer";
import { ProjectThumb } from "../components/ProjectThumb";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getProjectPreview, projectNumber, teamLabel } from "../utils/projectPreview";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="doc-section" aria-labelledby={`sec-${id}`}>
      <h2 id={`sec-${id}`} className="doc-section__title">
        <span className="tone-green" aria-hidden="true">
          ##{" "}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Numbered({ items }: { items: string[] }) {
  return (
    <ol className="doc-list">
      {items.map((item, index) => (
        <li key={item}>
          <span className="doc-list__num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="doc-copy">
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

function Problems({ problems }: { problems: NonNullable<Project["problems"]> }) {
  return (
    <div className="doc-problems">
      {problems.map((item) => (
        <article className="card doc-problem" key={item.title}>
          <h3>{item.title}</h3>
          <dl>
            <dt className="tone-red">문제</dt>
            <dd>{item.problem}</dd>
            {item.cause ? (
              <>
                <dt className="tone-yellow">원인</dt>
                <dd>{item.cause}</dd>
              </>
            ) : null}
            <dt className="tone-green">해결</dt>
            <dd>{item.solution}</dd>
            {item.result ? (
              <>
                <dt className="tone-blue">결과</dt>
                <dd>{item.result}</dd>
              </>
            ) : null}
          </dl>
        </article>
      ))}
    </div>
  );
}

function Tags({ tags, label }: { tags: string[]; label: string }) {
  return (
    <ul className="tag-row" aria-label={label}>
      {tags.map((tag) => (
        <li className="tag" key={tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  useDocumentTitle(project?.title ?? "프로젝트를 찾을 수 없음");

  if (!project) {
    return (
      <main className="page page--narrow">
        <div className="card not-found">
          <p className="tone-red">cat: ~/projects/{slug}: No such file or directory</p>
          <p>요청한 프로젝트 주소를 다시 확인해 주세요.</p>
          <Link to="/projects">› 프로젝트 목록으로</Link>
        </div>
      </main>
    );
  }

  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;
  const { demoUrl } = getProjectPreview(project);
  const hasMedia = Boolean(project.media?.length);
  const hasDetails = Boolean(project.roles?.length || project.problems?.length || project.hardware?.length || project.software?.length);
  const info: [string, string][] = [
    ["period", project.period],
    ["members", teamLabel(project)],
    ["type", project.type],
    ["role", project.role ?? project.card.shortRole],
  ];
  if (project.award) info.push(["award", `${project.award}${project.awardDate ? ` · ${project.awardDate}` : ""}`]);
  if (project.status) info.push(["status", project.status]);

  return (
    <main className="page page--doc">
      <nav className="crumbs" aria-label="위치">
        <Link to="/projects">~/projects</Link>
        <span aria-hidden="true">/</span>
        <span>{project.slug}</span>
      </nav>

      <header className="doc-hero fade-up">
        <p className="page-header__command">$ cat ~/projects/{project.slug}/README.md</p>
        <p className="doc-hero__number">PROJECT {projectNumber(index)}</p>
        <h1 className="doc-hero__title">
          {project.title}
          {project.englishTitle ? <span className="doc-hero__alt">{project.englishTitle}</span> : null}
          {project.koreanTitle ? <span className="doc-hero__alt">{project.koreanTitle}</span> : null}
        </h1>
        <p className="doc-hero__subtitle">{project.subtitle}</p>
        <div className="doc-hero__links">
          {project.githubUrl ? (
            <a className="chip" href={project.githubUrl} target="_blank" rel="noreferrer">
              › GitHub
            </a>
          ) : null}
          {project.deployUrl ? (
            <a className="chip" href={project.deployUrl} target="_blank" rel="noreferrer">
              › 서비스
            </a>
          ) : null}
          {project.card.demoUrl ? (
            <a className="chip" href={project.card.demoUrl} target="_blank" rel="noreferrer">
              › 시연 영상
            </a>
          ) : null}
        </div>
      </header>

      <div className="doc-media fade-up">
        {hasMedia ? (
          <MediaPlayer media={project.media ?? []} title={project.title} />
        ) : demoUrl || project.card.thumbnail ? (
          <a href={demoUrl ?? "#"} target="_blank" rel="noreferrer" className="doc-media__link" aria-label={`${project.title} 시연 영상 보기`}>
            <ProjectThumb project={project} number={projectNumber(index)} showPlay={Boolean(demoUrl)} />
          </a>
        ) : (
          <ProjectThumb project={project} number={projectNumber(index)} />
        )}
      </div>

      <dl className="card info-grid">
        {info.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <Tags tags={project.tags} label={`${project.title} 기술 스택`} />

      <Section id="overview" title="Overview">
        <Paragraphs items={[project.summary, project.description]} />
      </Section>

      {project.developmentGoal?.length ? (
        <Section id="goal" title="Development Goal">
          <Paragraphs items={project.developmentGoal} />
        </Section>
      ) : null}

      {project.whyThisProject?.length ? (
        <Section id="why" title="Why This Project">
          <Paragraphs items={project.whyThisProject} />
        </Section>
      ) : null}

      {project.roleDescription || project.roles?.length ? (
        <Section id="role" title="My Role">
          {project.roleDescription ? <Paragraphs items={[project.roleDescription]} /> : null}
          {project.roles?.length ? <Numbered items={project.roles} /> : null}
        </Section>
      ) : null}

      {project.hardware?.length || project.hardwareDescription?.length ? (
        <Section id="hardware" title="Hardware">
          {project.hardwareDescription?.length ? <Paragraphs items={project.hardwareDescription} /> : null}
          {project.hardware?.length ? <Numbered items={project.hardware} /> : null}
        </Section>
      ) : null}

      {project.software?.length ? (
        <Section id="software" title="Software">
          <Paragraphs items={project.software} />
          {project.codeKeywords?.length ? <Tags tags={project.codeKeywords} label="핵심 코드 키워드" /> : null}
        </Section>
      ) : null}

      <Section id="features" title="Features">
        <Numbered items={project.features} />
      </Section>

      {project.pageStructure?.length ? (
        <Section id="pages" title="Page Structure">
          <Numbered items={project.pageStructure} />
        </Section>
      ) : null}

      {project.userFlow?.length ? (
        <Section id="flow" title="User Flow">
          <Numbered items={project.userFlow} />
        </Section>
      ) : null}

      {!hasDetails || project.showHighlights ? (
        <Section id="highlights" title="Highlights">
          <Numbered items={project.highlights} />
        </Section>
      ) : null}

      {project.stateSystem?.length ? (
        <Section id="state" title="State System">
          <Numbered items={project.stateSystem} />
        </Section>
      ) : null}

      {project.problems?.length ? (
        <Section id="problems" title="Problems & Solutions">
          <Problems problems={project.problems} />
        </Section>
      ) : null}

      {project.limitations?.length ? (
        <Section id="limits" title="Limitations">
          <Paragraphs items={project.limitations} />
        </Section>
      ) : null}

      <Section id="learnings" title="Learnings">
        <Paragraphs items={project.learnings} />
      </Section>

      {project.futureImprovements?.length ? (
        <Section id="future" title="Future Improvements">
          <Numbered items={project.futureImprovements} />
        </Section>
      ) : null}

      <nav className="doc-nav" aria-label="다른 프로젝트">
        {previous ? (
          <Link className="card doc-nav__card" to={`/projects/${previous.slug}`}>
            <span className="tone-muted">‹ cd ../{previous.slug}</span>
            <strong>{previous.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        <Link className="card doc-nav__card is-center" to="/projects">
          <span className="tone-muted">ls ~/projects</span>
          <strong>전체 목록</strong>
        </Link>
        {next ? (
          <Link className="card doc-nav__card is-end" to={`/projects/${next.slug}`}>
            <span className="tone-muted">cd ../{next.slug} ›</span>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
