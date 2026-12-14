import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ContributionCalendar } from "../components/ContributionCalendar";
import { DolphinBanner } from "../components/DolphinBanner";
import { ProfileCard } from "../components/ProfileCard";
import { experiences } from "../data/experience";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { hasFinePointer, prefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { projectNumber } from "../utils/projectPreview";

type Tone = "default" | "muted" | "white" | "green" | "yellow" | "blue" | "red" | "purple";

type Line = {
  text: string;
  tone?: Tone;
  bold?: boolean;
  /** 사이트 안 이동 링크 */
  to?: string;
  /** 바깥 링크 */
  href?: string;
  linkLabel?: string;
};

type Entry = { command: string; lines: Line[] };

const INTRO_SEEN_KEY = "chaerin-intro-seen";
const TICK_MS = 40;
const CMD_1 = `cd ~/${profile.handle}`;
const CMD_2 = "install welcome-kit";
// 인트로 타임라인 (단위: tick)
const TYPE_1 = 3;
const TYPE_2 = TYPE_1 + CMD_1.length + 5;
const PROGRESS = TYPE_2 + CMD_2.length + 4;
/** 진행 바가 0%에서 100%까지 차는 데 걸리는 tick 수 */
const PROGRESS_TICKS = 10;
const BANNER = PROGRESS + PROGRESS_TICKS + 3;
const LINE_GAP = 3;
const INTRO_END = BANNER + LINE_GAP * 4;
const BAR_WIDTH = 30;

const awards = experiences.filter((item) => item.category === "Award");
const navCommands: Record<string, string> = {
  projects: "/projects",
  experience: "/experience",
  skills: "/skills",
  contact: "/contact",
};

const helpRows: [string, string][] = [
  ["whoami", "소개"],
  ["ls", "프로젝트 목록"],
  ["open <번호|이름>", "프로젝트 상세 열기 (예: open 1)"],
  ["projects", "프로젝트 화면으로 이동"],
  ["experience", "활동·수상 화면으로 이동"],
  ["skills", "기술 스택 화면으로 이동"],
  ["contact", "연락처 화면으로 이동"],
  ["awards", "수상 요약"],
  ["email", "이메일 주소"],
  ["clear", "화면 지우기"],
];

function findProject(arg: string) {
  const index = Number(arg);
  if (Number.isInteger(index) && index >= 1 && index <= projects.length) {
    return projects[index - 1];
  }
  const key = arg.toLowerCase();
  return projects.find((project) => project.slug === key || project.title.toLowerCase() === key || project.card.label.toLowerCase() === key);
}

function runCommand(raw: string): { lines: Line[]; navigateTo?: string; clear?: boolean } {
  const [head = "", ...rest] = raw.trim().split(/\s+/);
  const arg = rest.join(" ");
  const command = head.toLowerCase();

  if (!command) return { lines: [] };
  if (command === "clear") return { lines: [], clear: true };
  if (navCommands[command]) return { lines: [], navigateTo: navCommands[command] };

  switch (command) {
    case "help":
      return {
        lines: [
          { text: "사용할 수 있는 명령어", tone: "yellow", bold: true },
          ...helpRows.map(([name, description]) => ({ text: `  ${name.padEnd(18)}${description}` })),
        ],
      };
    case "whoami":
      return {
        lines: [
          { text: `${profile.name} · 풀스택 개발자 (React · Spring Boot · AWS)`, tone: "white" },
          { text: profile.school, tone: "muted" },
        ],
      };
    case "ls":
      return {
        lines: [
          ...projects.map((project, index) => ({
            text: `  ${projectNumber(index)}  `,
            to: `/projects/${project.slug}`,
            linkLabel: `${project.slug.padEnd(18)}${project.title}`,
          })),
          { text: "'open 번호'를 입력하거나 이름을 누르면 상세 화면이 열려요.", tone: "muted" },
        ],
      };
    case "open":
    case "cd": {
      const target = arg.replace(/^~?\/?projects\//, "");
      const project = target ? findProject(target) : undefined;
      if (project) return { lines: [], navigateTo: `/projects/${project.slug}` };
      return { lines: [{ text: `프로젝트를 찾을 수 없어요: ${arg || "(비어 있음)"} · 'ls'로 목록을 확인해 보세요.`, tone: "red" }] };
    }
    case "awards":
      return {
        lines: awards.map((award) => ({
          text: `  ★ ${award.period.slice(0, 7)}  ${award.title} · ${award.project ?? award.role}`,
          tone: "yellow" as Tone,
        })),
      };
    case "email":
      return { lines: [{ text: "  ", href: `mailto:${profile.email}`, linkLabel: profile.email }] };
    case "github":
      return { lines: [{ text: "  ", href: profile.githubUrl, linkLabel: profile.githubUrl.replace("https://", "") }] };
    case "sudo":
      return { lines: [{ text: "visitor is not in the sudoers file. 대신 'contact'로 연락 주세요 :)", tone: "red" }] };
    default:
      return { lines: [{ text: `command not found: ${head}  ·  'help'를 입력해 보세요.`, tone: "red" }] };
  }
}

function initialTick() {
  if (typeof window === "undefined") return INTRO_END;
  if (prefersReducedMotion()) return INTRO_END;
  return window.localStorage.getItem(INTRO_SEEN_KEY) ? INTRO_END : 0;
}

function Prompt() {
  return (
    <span className="prompt" aria-hidden="true">
      <span className="tone-yellow">visitor</span>
      <span className="tone-muted">@</span>
      <span className="tone-green">{profile.host}</span>
      <span className="tone-muted">:~$&nbsp;</span>
    </span>
  );
}

function OutputLine({ line }: { line: Line }) {
  const className = `term-line tone-${line.tone ?? "default"}${line.bold ? " is-bold" : ""}`;
  return (
    <div className={className}>
      {line.text}
      {line.to ? (
        <Link to={line.to} className="term-link">
          {line.linkLabel}
        </Link>
      ) : null}
      {line.href ? (
        <a href={line.href} className="term-link" target={line.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
          {line.linkLabel}
        </a>
      ) : null}
    </div>
  );
}

export function HomePage() {
  useDocumentTitle();
  const navigate = useNavigate();
  const [tick, setTick] = useState(initialTick);
  const [history, setHistory] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [recallIndex, setRecallIndex] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const introDone = tick >= INTRO_END;

  useEffect(() => {
    if (introDone) return;
    const timer = window.setInterval(() => setTick((value) => Math.min(value + 1, INTRO_END)), TICK_MS);
    return () => window.clearInterval(timer);
  }, [introDone]);

  useEffect(() => {
    if (!introDone) return;
    window.localStorage.setItem(INTRO_SEEN_KEY, "1");
    if (hasFinePointer()) inputRef.current?.focus({ preventScroll: true });
  }, [introDone]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [history, tick]);

  const execute = (raw: string) => {
    const result = runCommand(raw);
    setInput("");
    setRecallIndex(null);
    setTick(INTRO_END);
    if (result.clear) {
      setHistory([]);
      return;
    }
    if (result.navigateTo) {
      navigate(result.navigateTo);
      return;
    }
    setHistory((previous) => [...previous, { command: raw.trim(), lines: result.lines }]);
    inputRef.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const typed = history.map((entry) => entry.command).filter(Boolean);
    if (event.key === "Enter") {
      execute(input);
    } else if (event.key === "ArrowUp" && typed.length) {
      event.preventDefault();
      const next = recallIndex === null ? typed.length - 1 : Math.max(0, recallIndex - 1);
      setRecallIndex(next);
      setInput(typed[next]);
    } else if (event.key === "ArrowDown" && recallIndex !== null) {
      event.preventDefault();
      const next = recallIndex + 1;
      setRecallIndex(next >= typed.length ? null : next);
      setInput(next >= typed.length ? "" : typed[next]);
    } else if (event.key === "Tab" && input.trim()) {
      const names = ["help", "whoami", "ls", "open", "projects", "experience", "skills", "contact", "awards", "email", "github", "clear"];
      const match = names.find((name) => name.startsWith(input.trim().toLowerCase()));
      if (match) {
        event.preventDefault();
        setInput(`${match} `);
      }
    }
  };

  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
  const typed1 = CMD_1.slice(0, clamp(tick - TYPE_1, 0, CMD_1.length));
  const typed2 = CMD_2.slice(0, clamp(tick - TYPE_2, 0, CMD_2.length));
  const percent = clamp(Math.round(((tick - PROGRESS) / PROGRESS_TICKS) * 100), 0, 100);
  const filled = Math.round((percent / 100) * BAR_WIDTH);

  return (
    <main className="page page--home">
      <section className="terminal" aria-label="터미널 소개">
        <div className="terminal__bar">
          <span className="terminal__dot is-red" aria-hidden="true" />
          <span className="terminal__dot is-yellow" aria-hidden="true" />
          <span className="terminal__dot is-green" aria-hidden="true" />
          <span className="terminal__title">visitor@{profile.host}: ~</span>
          {introDone ? (
            <button
              type="button"
              className="chip chip--small"
              onClick={() => {
                setHistory([]);
                setTick(0);
              }}
            >
              ↻ replay
            </button>
          ) : (
            <button type="button" className="chip chip--small" onClick={() => setTick(INTRO_END)}>
              skip ›
            </button>
          )}
        </div>

        <div className="terminal__body" ref={bodyRef} onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus({ preventScroll: true })}>
          <div className="term-line" aria-hidden={!introDone}>
            <span className="tone-muted">$ </span>
            <span className="tone-white">{introDone ? CMD_1 : typed1}</span>
            {tick < TYPE_2 ? <span className="cursor" /> : null}
          </div>
          {tick >= TYPE_2 ? (
            <div className="term-line">
              <span className="tone-muted">$ </span>
              <span className="tone-white">{introDone ? CMD_2 : typed2}</span>
              {tick < PROGRESS ? <span className="cursor" /> : null}
            </div>
          ) : null}
          {tick >= PROGRESS ? (
            <div className="install">
              <div className="tone-green install__bar">[{"█".repeat(filled) + "░".repeat(BAR_WIDTH - filled)}]</div>
              <div className="tone-muted">{percent < 100 ? `installing welcome-kit… ${percent}%` : "100%  done"}</div>
            </div>
          ) : null}
          {tick >= BANNER ? (
            <div className="hello fade-up">
              <div className="dashed-rule" aria-hidden="true" />
              <p className="hello__title">Hello, World :)</p>
              <div className="dashed-rule" aria-hidden="true" />
            </div>
          ) : null}
          {tick >= BANNER + LINE_GAP ? (
            <h1 className="hello__lead fade-up">
              반가워요! {profile.headline}, {profile.name}입니다.
            </h1>
          ) : null}
          {tick >= BANNER + LINE_GAP * 2 ? <p className="hello__english fade-up">Hi, I'm Chaerin Lee — {profile.englishHeadline}.</p> : null}
          {tick >= BANNER + LINE_GAP * 3 ? (
            <ul className="hello__facts fade-up">
              <li>{profile.school}</li>
              <li className="tone-green">UMC 11기 PE 모바일 파트</li>
              {awards.map((award) => (
                <li key={award.title} className="tone-yellow">
                  ★ {award.title.replace(/^2026 /, "").replace(/ 수상$/, "")}
                </li>
              ))}
            </ul>
          ) : null}

          {introDone ? (
            <div className="shell fade-up">
              <p className="tone-muted">'help'를 입력하거나 위의 메뉴를 눌러 보세요.</p>
              {history.map((entry, index) => (
                <div className="shell__entry" key={`${entry.command}-${index}`}>
                  <div className="term-line">
                    <Prompt />
                    <span className="tone-white">{entry.command}</span>
                  </div>
                  {entry.lines.map((line, lineIndex) => (
                    <OutputLine key={lineIndex} line={line} />
                  ))}
                </div>
              ))}
              <label className="shell__input">
                <Prompt />
                <input
                  ref={inputRef}
                  className="shell__field"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={onKeyDown}
                  aria-label="명령어 입력"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
              </label>
            </div>
          ) : null}
        </div>
      </section>

      <div className="quick-run" aria-label="빠른 실행">
        <span className="quick-run__label">빠른 실행</span>
        {["help", "whoami", "ls", "awards", "clear"].map((command) => (
          <button key={command} type="button" className="chip" onClick={() => execute(command)}>
            {command}
          </button>
        ))}
      </div>

      <ProfileCard />
      <ContributionCalendar user={profile.handle} />
      <DolphinBanner />
    </main>
  );
}
