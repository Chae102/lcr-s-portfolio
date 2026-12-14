import { useState, type CSSProperties } from "react";

type Segment = { kind: "wave"; text: string } | { kind: "dolphin"; left: string; right: string } | { kind: "face"; text: string };

// 물결(~) 사이로 '돌고래'가 헤엄치는 세 줄
const LANES: Segment[][] = [
  [
    { kind: "wave", text: "~~~~~~~~~~~~" },
    { kind: "dolphin", left: "~~~~~~", right: "~~~~~" },
    { kind: "face", text: "~(^o^)~" },
  ],
  [
    { kind: "wave", text: "~~~~~   ~~~~~~~~" },
    { kind: "wave", text: "~~~~~~~~~~~~" },
    { kind: "wave", text: "~~~~~~~~~" },
    { kind: "wave", text: "~~~~~~~~~" },
  ],
  [
    { kind: "wave", text: "~~~~~" },
    { kind: "dolphin", left: "~~~~~~", right: "~~~~~" },
    { kind: "wave", text: "~~~~~~~~~" },
  ],
];

function Dolphin({ left, right, delay }: { left: string; right: string; delay: number }) {
  const [splashes, setSplashes] = useState(0);
  const [jumping, setJumping] = useState(false);

  const jump = () => {
    setJumping(false);
    window.requestAnimationFrame(() => setJumping(true));
    setSplashes((count) => count + 1);
  };

  return (
    <button type="button" className="dolphin-text" onClick={jump} aria-label="돌고래 점프시키기">
      {left}
      <span
        className={`dolphin-text__name${jumping ? " is-jumping" : ""}`}
        style={{ "--jump-delay": `${delay}s` } as CSSProperties}
        onAnimationEnd={() => setJumping(false)}
      >
        돌고래
      </span>
      {right}
      {splashes > 0 ? (
        <span key={splashes} className="dolphin-text__splash" aria-hidden="true">
          첨벙!
        </span>
      ) : null}
    </button>
  );
}

export function DolphinBanner() {
  return (
    <section className="dolphin-banner" aria-label="환영 인사">
      <p className="dolphin-banner__rule" aria-hidden="true" />
      <p className="dolphin-banner__title">== 웰컴! 웰컴! 웰컴 돌고래와 함께 프로젝트를 구경해 보세요! ==</p>
      <p className="dolphin-banner__rule" aria-hidden="true" />

      <div className="dolphin-sea" aria-hidden="false">
        {LANES.map((lane, laneIndex) => (
          <div className="dolphin-sea__lane" key={laneIndex}>
            {lane.map((segment, index) => {
              const style = { "--swim-duration": `${5 + ((laneIndex * 3 + index * 2) % 5)}s`, "--swim-delay": `${-(laneIndex + index) * 1.3}s` } as CSSProperties;
              return (
                <span className="dolphin-sea__segment" style={style} key={index}>
                  {segment.kind === "dolphin" ? (
                    <Dolphin left={segment.left} right={segment.right} delay={2 + laneIndex * 1.7} />
                  ) : (
                    <span aria-hidden="true" className={segment.kind === "face" ? "tone-white" : undefined}>
                      {segment.text}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="dolphin-banner__hint tone-muted">돌고래를 눌러 보세요</p>
    </section>
  );
}
