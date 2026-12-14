import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { education } from "../data/education";
import { experiences } from "../data/experience";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

type TimelineItem = {
  key: string;
  icon: string;
  kind: "Activity" | "Award" | "Education";
  period: string;
  title: string;
  subtitle: string;
  description: string[];
  tags: string[];
  photo?: string;
  projectSlug?: string;
};

const items: TimelineItem[] = [
  ...experiences.map((item) => ({
    key: item.title,
    icon: item.category === "Award" ? "★" : "UMC",
    kind: item.category,
    period: item.period,
    title: item.title.replace(/ 수상$/, ""),
    subtitle: item.project ?? item.role,
    description: item.description,
    tags: item.tags.filter((tag) => tag !== "Award"),
    photo: item.photo,
    projectSlug: item.projectSlug,
  })),
  {
    key: "education",
    icon: "EDU",
    kind: "Education" as const,
    period: "재학 중",
    title: `${education.school} ${education.major}`,
    subtitle: education.status,
    description: [`${education.keywords.join(", ")}를 공부하고 있습니다.`],
    tags: education.keywords.slice(0, 4),
  },
];

export function ExperiencePage() {
  useDocumentTitle("Experience");

  return (
    <main className="page page--narrow">
      <PageHeader title="EXPERIENCE" command="git log --oneline --graph ~/career" />

      <ol className="timeline">
        {items.map((item) => (
          <li className="timeline__item fade-up" key={item.key}>
            <div className="timeline__rail" aria-hidden="true">
              <span className={`timeline__icon kind-${item.kind.toLowerCase()}`}>{item.icon}</span>
              <span className="timeline__line" />
            </div>
            <article className="card timeline__card">
              <div className="timeline__text">
                <p className="timeline__meta">
                  <span className={`badge kind-${item.kind.toLowerCase()}`}>{item.kind}</span>
                  <span className="tone-muted">{item.period}</span>
                </p>
                <h2 className="timeline__title">{item.title}</h2>
                <p className="timeline__subtitle">{item.subtitle}</p>
                {item.description.map((text) => (
                  <p className="timeline__desc" key={text}>
                    {text}
                  </p>
                ))}
                <p className="timeline__tags">{item.tags.join(" · ")}</p>
                {item.projectSlug ? (
                  <Link className="timeline__link" to={`/projects/${item.projectSlug}`}>
                    › 프로젝트 보기
                  </Link>
                ) : null}
              </div>
              {item.photo ? <img className="timeline__photo" src={item.photo} alt={`${item.title} 시상 사진`} loading="lazy" /> : null}
            </article>
          </li>
        ))}
      </ol>
    </main>
  );
}
