import { PageHeader } from "../components/PageHeader";
import { skillGroups } from "../data/skills";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function SkillsPage() {
  useDocumentTitle("Skills");

  return (
    <main className="page">
      <PageHeader title="SKILLS" command="cat ~/.stack | sort --by=area" />

      <div className="skill-grid">
        {skillGroups.map((group) => (
          <section className="card skill-group fade-up" key={group.name} aria-labelledby={`skill-${group.name}`}>
            <div className="skill-group__head">
              <h2 id={`skill-${group.name}`} className={`skill-group__name accent-${group.accent}`}>
                {group.name}
              </h2>
              <span className="tone-muted skill-group__used">used in · {group.usedIn}</span>
            </div>
            <ul className="skill-tiles">
              {group.skills.map(({ name, icon: Icon, color }) => (
                <li className="skill-tile" key={name}>
                  <span className="skill-tile__icon">
                    <Icon size={26} color={color} aria-hidden="true" />
                  </span>
                  <span className="skill-tile__name">{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
