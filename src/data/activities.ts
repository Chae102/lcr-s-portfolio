export type Activity = {
  title: string;
  period: string;
  role: string;
  description: string[];
  keywords: string[];
};

export const activities: Activity[] = [
  {
    title: "UMC PE 모바일 파트 Challenger",
    period: "2026.09 ~ 현재",
    role: "대학생 개발 연합 동아리 활동",
    description: ["웹 파트에 이어 UMC 개발자(PE) 파트 중 모바일 파트 Challenger로 활동하며 모바일 앱 개발을 학습하고 있습니다."],
    keywords: ["UMC", "Mobile", "Git/GitHub", "Discord"],
  },
  {
    title: "UMC PE 웹 파트 Challenger",
    period: "2026.03 ~ 2026.08",
    role: "대학생 개발 연합 동아리 활동",
    description: [
      "대학생 개발 연합 동아리 UMC에서 개발자(PE) 웹 파트 Challenger로 활동하며 React, TypeScript, Tailwind CSS 등 프론트엔드 기술을 학습했습니다.",
      "Git/GitHub, Discord, Swagger 기반 협업을 경험했고, 매주 미션과 팀 프로젝트 Pebble을 통해 실무에 가까운 개발 흐름을 익혔습니다.",
    ],
    keywords: ["React", "TypeScript", "Tailwind CSS", "Git/GitHub", "Swagger", "Discord"],
  },
];
