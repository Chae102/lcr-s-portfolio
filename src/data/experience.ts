export type ExperienceItem = {
  category: "Activity" | "Award";
  title: string;
  period: string;
  role: string;
  project?: string;
  description: string[];
  tags: string[];
  /** 시상 사진 등 함께 보여 줄 이미지 */
  photo?: string;
  /** 관련 프로젝트 상세 페이지 slug */
  projectSlug?: string;
};

export const experiences: ExperienceItem[] = [
  {
    category: "Activity",
    title: "UMC 11기 PE 모바일 파트 Challenger",
    period: "2026.09 ~ 현재",
    role: "대학생 개발 연합 동아리 활동",
    description: [
      "10기 웹 파트에 이어 UMC 11기 PE(개발자) 파트 중 모바일 파트 Challenger로 활동하며 모바일 앱 개발을 학습하고 있습니다.",
      "매주 미션과 스터디로 새로운 플랫폼의 개발 흐름을 익히고 있습니다.",
    ],
    tags: ["UMC", "Mobile", "Git/GitHub", "Discord"],
  },
  {
    category: "Activity",
    title: "UMC 10기 웹 파트 Challenger",
    period: "2026.03 ~ 2026.08",
    role: "대학생 개발 연합 동아리 활동",
    project: "Pebble 프론트엔드 개발",
    description: [
      "대학생 개발 연합 동아리 UMC 10기 웹 파트 Challenger로 활동하며 React, TypeScript, Tailwind CSS 등 프론트엔드 기술을 학습했습니다.",
      "Git/GitHub, Discord, Swagger 기반 협업을 경험했고, 매주 미션과 팀 프로젝트 Pebble을 통해 실무에 가까운 개발 흐름을 익혔습니다.",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Git/GitHub", "Swagger", "Discord"],
    projectSlug: "pebble",
  },
  {
    category: "Award",
    title: "2026 SW개발보안 경진대회 우수상",
    period: "2026.11",
    role: "첨단분야 혁신융합대학 사업협의회장상",
    project: "이어가기 · 첨단분야 혁신융합대학 사업협의회장상",
    description: [
      "아동센터 봉사 멘토 인계 수첩 '이어가기'로 결선(11팀)에 진출해 우수상을 받았습니다.",
      "4명 팀에서 보안 테스트를 맡아 수동 공격 시나리오로 권한·인증 설계를 검증했습니다.",
    ],
    tags: ["Award", "Secure Coding", "Security Testing", "이어가기"],
    photo: "/images/award-sw-security.jpg",
    projectSlug: "ieogagi",
  },
  {
    category: "Award",
    title: "솜커톤 우수상 수상",
    period: "2026.05.14",
    role: "아이디어톤 수상",
    project: "레어픽(RarePick)",
    description: [
      "특수동물 보호자를 위한 AI 진단 및 위치 기반 병원 추천 아이디어로 솜커톤에서 우수상을 수상했습니다.",
      "레어픽은 아이디어톤 성격의 프로젝트이므로 실제 완성 코드나 배포 링크는 없습니다.",
    ],
    tags: ["Award", "Ideathon", "RarePick", "Service Planning", "Wireframe"],
    projectSlug: "rarepick",
  },
];
