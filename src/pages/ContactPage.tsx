import { useState } from "react";
import { SiGithub, SiNotion } from "react-icons/si";
import { PageHeader } from "../components/PageHeader";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ContactPage() {
  useDocumentTitle("Contact");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <main className="page page--narrow">
      <PageHeader title="CONTACT" command="ping chaerin --say hello" />

      <section className="card contact fade-up">
        <p className="contact__name">{profile.englishName}</p>
        <p className="contact__lead">
          {profile.name} · {profile.headline}
          <br />
          함께 이야기 나누고 싶은 프로젝트가 있다면 편하게 연락 주세요.
        </p>
        <ul className="contact__list">
          <li className="contact__row">
            <span className="contact__icon">
              <MailIcon />
            </span>
            <span className="contact__key">email</span>
            <a className="contact__value" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button type="button" className="chip chip--small" onClick={copyEmail}>
              {copied ? "copied!" : "copy"}
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copied ? "이메일 주소를 복사했어요" : ""}
            </span>
          </li>
          <li>
            <a className="contact__row" href={profile.githubUrl} target="_blank" rel="noreferrer">
              <span className="contact__icon">
                <SiGithub size={20} aria-hidden="true" />
              </span>
              <span className="contact__key">github</span>
              <span className="contact__value">{profile.githubUrl.replace("https://", "")}</span>
            </a>
          </li>
          <li>
            <a className="contact__row" href={profile.notionPortfolioUrl} target="_blank" rel="noreferrer">
              <span className="contact__icon">
                <SiNotion size={20} aria-hidden="true" />
              </span>
              <span className="contact__key">portfolio</span>
              <span className="contact__value">Notion 포트폴리오</span>
            </a>
          </li>
          <li>
            <a className="contact__row" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <span className="contact__icon">
                <SiNotion size={20} aria-hidden="true" />
              </span>
              <span className="contact__key">resume</span>
              <span className="contact__value">Notion 이력서</span>
            </a>
          </li>
        </ul>
      </section>

      <p className="thanks">
        visitor@{profile.host}:~$ echo "Thanks for visiting!" <span className="cursor" />
      </p>
    </main>
  );
}
