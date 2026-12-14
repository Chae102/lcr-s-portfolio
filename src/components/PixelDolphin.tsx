// 픽셀 돌고래 (k: 테두리, b: 몸, w: 배, p: 볼)
const DOLPHIN = [
  ".....................kk...........",
  "....................kbk...........",
  "...................kbbk...........",
  "..............kkkkkbbbkkkk........",
  "...........kkkbbbbbbbbbbbbkkk.....",
  "kk.......kkbbbbbbbbbbbbbbbbbbkk...",
  "kbk....kkbbbbbbbbbbbbbbbbbbbbbbk..",
  "kbbk.kkbbbbbbbbbbbbbbbbbbbbbkbbk..",
  ".kbbkbbbbbbbbbbbbbbbbbbbbbbbbbbbk.",
  "..kbbbbbbbbbbbbwwwwwwwwwwwwwppbbbbk",
  ".kbbkbbbbbwwwwwwwwwwwwwwwwwwwwkkkk.",
  "kbbk.kkbwwwwwwwwwwwwwwwwwwwwwk.....",
  "kbk....kkkwwwwwwwwwwwwkkkkkkk......",
  "kk.......kkkkwwwwwwkkk.............",
  "...........kbbbbkkk................",
  "............kbbk...................",
  ".............kk....................",
];

const COLORS: Record<string, string> = {
  k: "#1f3a5f",
  b: "#79c0ff",
  w: "#dcefff",
  p: "#ffa0b4",
};

export const DOLPHIN_WIDTH = Math.max(...DOLPHIN.map((row) => row.length));
export const DOLPHIN_HEIGHT = DOLPHIN.length;

/** 돌고래 픽셀을 <rect>로 그린다. x, y는 SVG 좌표(픽셀 1칸 = 1) */
export function DolphinPixels({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
      {DOLPHIN.flatMap((row, rowIndex) =>
        [...row].map((cell, colIndex) =>
          COLORS[cell] ? <rect key={`${rowIndex}-${colIndex}`} x={colIndex} y={rowIndex} width={1.02} height={1.02} fill={COLORS[cell]} /> : null,
        ),
      )}
    </g>
  );
}

/** 프로필 사진 자리에 쓰는 동그란 돌고래 그림 */
export function DolphinAvatar({ size = 220 }: { size?: number }) {
  const box = 48;
  const waves = [
    { y: 36, color: "#4aa3f0", offset: 0 },
    { y: 39, color: "#2f86d6", offset: 2 },
    { y: 42, color: "#1f6fb8", offset: 1 },
  ];
  return (
    <svg className="dolphin-avatar" width={size} height={size} viewBox={`0 0 ${box} ${box}`} role="img" aria-label="웃고 있는 픽셀 돌고래">
      <defs>
        <clipPath id="avatar-circle">
          <circle cx={box / 2} cy={box / 2} r={box / 2} />
        </clipPath>
      </defs>
      <g clipPath="url(#avatar-circle)">
        <rect width={box} height={box} fill="#e8f4ff" />
        <g className="dolphin-avatar__body">
          <DolphinPixels x={(box - DOLPHIN_WIDTH) / 2} y={13} />
        </g>
        {waves.map((wave) => (
          <g key={wave.y} shapeRendering="crispEdges">
            <rect x={0} y={wave.y + 1} width={box} height={box - wave.y} fill={wave.color} />
            {Array.from({ length: 12 }, (_, index) => (
              <rect key={index} x={index * 4 + wave.offset} y={wave.y} width={2} height={1} fill={wave.color} />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
