import { useEffect, useMemo, useRef, useState } from "react";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type ApiResponse = { total: { lastYear: number }; contributions: Day[] };

/** 공개 잔디 데이터를 CORS로 내려 주는 무료 API (github-contributions-api.jogruber.de) */
const API = (user: string) => `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`;

function formatDate(date: string) {
  const [, month, day] = date.split("-").map(Number);
  return `${month}월 ${day}일`;
}

function formatYearDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
}

function getStreaks(days: Day[]) {
  let longest = { length: 0, start: "", end: "" };
  let run = { length: 0, start: "" };
  for (const day of days) {
    if (day.count > 0) {
      run = run.length ? { length: run.length + 1, start: run.start } : { length: 1, start: day.date };
      if (run.length > longest.length) longest = { length: run.length, start: run.start, end: day.date };
    } else {
      run = { length: 0, start: "" };
    }
  }
  // 오늘 아직 기록이 없어도 어제까지 이어졌으면 진행 중인 연속 기록으로 본다
  let current = 0;
  let index = days.length - 1;
  if (index >= 0 && days[index].count === 0) index -= 1;
  while (index >= 0 && days[index].count > 0) {
    current += 1;
    index -= 1;
  }
  const lastActive = [...days].reverse().find((day) => day.count > 0)?.date;
  return { longest, current, lastActive };
}

/** 일요일부터 시작하는 주(열) 단위로 나눈다 */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  let week: (Day | null)[] = [];
  const firstWeekday = days.length ? new Date(`${days[0].date}T00:00:00`).getDay() : 0;
  for (let i = 0; i < firstWeekday; i += 1) week.push(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

export function ContributionCalendar({ user }: { user: string }) {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(API(user), { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((json: ApiResponse) => setData(json))
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.warn("contributions", error);
          setFailed(true);
        }
      });
    return () => controller.abort();
  }, [user]);

  const view = useMemo(() => {
    if (!data) return null;
    const days = data.contributions;
    const weeks = toWeeks(days);
    // 그 달의 1일이 들어 있는 주에 달 이름을 붙인다
    const monthLabels = weeks.map((week) => {
      const firstOfMonth = week.find((day) => day?.date.endsWith("-01"));
      return firstOfMonth ? MONTHS[Number(firstOfMonth.date.slice(5, 7)) - 1] : "";
    });
    return { days, weeks, monthLabels, total: data.total.lastYear, ...getStreaks(days) };
  }, [data]);

  useEffect(() => {
    const element = scrollRef.current;
    if (element) element.scrollLeft = element.scrollWidth;
  }, [view]);

  const profileUrl = `https://github.com/${user}`;

  return (
    <section className="contrib" aria-labelledby="contrib-title">
      <h2 id="contrib-title" className="contrib__title">
        Github Contribution &gt;{" "}
        <a href={profileUrl} target="_blank" rel="noreferrer">
          @{user}
        </a>
      </h2>

      <div className="card contrib__card">
        {failed ? (
          <p className="contrib__message">
            잔디 데이터를 불러오지 못했어요.{" "}
            <a href={profileUrl} target="_blank" rel="noreferrer">
              GitHub에서 보기 ›
            </a>
          </p>
        ) : !view ? (
          <p className="contrib__message tone-muted">
            $ fetching contributions<span className="cursor" />
          </p>
        ) : (
          <>
            <div className="contrib__scroll" ref={scrollRef}>
              <div className="contrib__grid" role="img" aria-label={`최근 1년 동안 ${view.total}번 기여`}>
                <div className="contrib__weekdays" aria-hidden="true">
                  <span />
                  <span>Mon</span>
                  <span />
                  <span>Wed</span>
                  <span />
                  <span>Fri</span>
                  <span />
                </div>
                {view.weeks.map((week, weekIndex) => (
                  <div className="contrib__week" key={weekIndex}>
                    <span className="contrib__month" aria-hidden="true">
                      {view.monthLabels[weekIndex]}
                    </span>
                    {Array.from({ length: 7 }, (_, dayIndex) => {
                      const day = week[dayIndex];
                      return day ? (
                        <span key={day.date} className={`contrib__day level-${day.level}`} title={`${formatYearDate(day.date)} · ${day.count}개 기여`} />
                      ) : (
                        <span key={`empty-${dayIndex}`} className="contrib__day is-empty" />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="contrib__foot">
              <span className="tone-muted">pull requests, issues, commits by @{user}</span>
              <span className="contrib__legend" aria-hidden="true">
                Less
                {[0, 1, 2, 3, 4].map((level) => (
                  <span key={level} className={`contrib__day level-${level}`} />
                ))}
                More
              </span>
            </div>
            <dl className="contrib__stats">
              <div>
                <dt>Contributions in the last year</dt>
                <dd className="tone-green">{view.total.toLocaleString()} total</dd>
                <dd className="tone-muted">
                  {formatYearDate(view.days[0].date)} – {formatYearDate(view.days[view.days.length - 1].date)}
                </dd>
              </div>
              <div>
                <dt>Longest streak</dt>
                <dd className="tone-green">{days(view.longest.length)}</dd>
                <dd className="tone-muted">{view.longest.length ? `${formatDate(view.longest.start)} – ${formatDate(view.longest.end)}` : "-"}</dd>
              </div>
              <div>
                <dt>Current streak</dt>
                <dd className="tone-green">{days(view.current)}</dd>
                <dd className="tone-muted">{view.lastActive ? `마지막 기여 ${formatDate(view.lastActive)}` : "-"}</dd>
              </div>
            </dl>
          </>
        )}
      </div>
    </section>
  );
}
