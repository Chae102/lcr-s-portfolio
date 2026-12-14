export type ProjectVisualType = "rewind" | "robot" | "seogaro" | "rarepick" | "dashboard" | "house";

export type ProjectMedia = {
  type: "video" | "image" | "youtube";
  src: string;
  poster?: string;
  alt?: string;
  caption?: string;
};

export type ProjectAccent = "green" | "blue" | "yellow" | "purple" | "red";

/** 터미널 포트폴리오의 프로젝트 목록 카드에 쓰는 짧은 정보 */
export type ProjectCard = {
  kind: "team" | "solo";
  /** 미리보기 이미지가 없을 때 크게 보여 줄 영문 이름 */
  label: string;
  tagline: string;
  accent: ProjectAccent;
  shortRole: string;
  shortDesc: string;
  /** 목록 카드에 보여 줄 실제 화면 이미지 (16:9) */
  thumbnail?: string;
  /** media에 없는 시연 영상 주소 */
  demoUrl?: string;
};

export type Project = {
  slug: string;
  card: ProjectCard;
  title: string;
  englishTitle?: string;
  koreanTitle?: string;
  subtitle: string;
  type: string;
  period: string;
  members: string;
  role?: string;
  roleDescription?: string;
  roles?: string[];
  status?: string;
  tags: string[];
  cardTags?: string[];
  summary: string;
  description: string;
  features: string[];
  highlights: string[];
  showHighlights?: boolean;
  developmentGoal?: string[];
  whyThisProject?: string[];
  hardware?: string[];
  hardwareDescription?: string[];
  software?: string[];
  stateSystem?: string[];
  problems?: {
    title: string;
    problem: string;
    cause?: string;
    solution: string;
    result?: string;
  }[];
  pageStructure?: string[];
  userFlow?: string[];
  limitations?: string[];
  futureImprovements?: string[];
  codeKeywords?: string[];
  learnings: string[];
  award?: string;
  awardDate?: string;
  media?: ProjectMedia[];
  videoSrc?: string;
  videoPoster?: string;
  videoGallery?: string[];
  visualType: ProjectVisualType;
  /** 영상이 없을 때 보이는 자리 표시 화면의 문구. 없으면 visualType 기본 문구를 씁니다. */
  mockupText?: { label: string; detail: string; extra: string };
  githubUrl?: string;
  deployUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "campus-loan",
    card: {
      thumbnail: "/images/projects/campus-loan.jpg",
      kind: "team",
      label: "CAMPUS LOAN",
      tagline: "실서비스 운영 예정",
      accent: "green",
      shortRole: "백엔드 · 인프라",
      shortDesc: "총학생회 물품 대여 업무를 하나의 웹사이트로 통합하는 시스템입니다(운영 예정). 운영시간·재고·이용 제한을 서버가 검사해 신청 가능 여부를 바로 안내합니다.",
    },
    title: "빌려드립니다",
    englishTitle: "Campus Loan",
    subtitle: "동양미래대학교 총학생회 물품 대여 관리 시스템",
    type: "팀 프로젝트 · 실서비스 운영 예정",
    period: "2026.11 ~ 2026.12",
    members: "2명",
    role: "Backend · Infra",
    roleDescription:
      "백엔드와 인프라를 맡아 저장소 초기 설정부터 DB·API 설계, 대여·반납·운영 정책 구현, 외부 API 연동, AWS 배포까지 진행했습니다. 프론트엔드는 팀원이 맡았습니다.",
    roles: [
      "저장소 초기 설정과 협업 규칙, CI 구성",
      "Spring Boot 프로젝트 설정, DB 스키마 마이그레이션(Flyway)과 엔티티 설계",
      "학생 대여 신청 API, 관리자 승인·대여·반납 API",
      "관리자 물품·고유번호·사진, 학생 이용 제한, 운영 설정·공휴일, 임원·계정 관리 API",
      "관리자 로그인·권한·CSRF 보안 설정과 로그인 시도 제한",
      "SOLAPI 문자 발송, 반납·연체 안내 예약, Google Sheets 당직표 연동",
      "관리자 대시보드·통계·작업 이력 API",
      "AWS EC2에 Docker Compose·Nginx·HTTPS로 배포 (실서비스 운영 예정)",
    ],
    tags: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Flyway",
      "MySQL",
      "JUnit 5",
      "Testcontainers",
      "Docker Compose",
      "Nginx",
      "AWS EC2",
      "GitHub Actions",
    ],
    cardTags: ["Spring Boot", "MySQL", "Docker Compose", "AWS EC2", "Nginx"],
    summary:
      "Google Forms와 스프레드시트로 하던 총학생회 물품 대여 업무를 하나의 웹사이트로 통합한 시스템입니다.",
    description:
      "학생은 로그인 없이 대여 가능한 물품을 확인하고 신청하며, 총학생회 임원은 승인, 고유번호 배정, 반납, 연체, 재고, 운영 일정, 이용 통계를 한곳에서 관리합니다. 운영시간, 공휴일, 시험기간, 재고, 이용 제한을 서버가 확인해 신청 가능 여부를 바로 안내합니다.",
    features: [
      "품목별 잔여 수량과 대여 가능 여부 확인",
      "로그인 없는 대여 신청과 반납 기한 안내",
      "임원 정보를 노출하지 않는 당직자 전화 연결",
      "관리자 신청 승인, 고유번호 배정, 보증금·학생증 수령 확인",
      "반납 처리, 재고 복구, 연체 판정과 정정",
      "연체 3회 누적 시 자동 이용 제한과 관리자 해제",
      "기간·품목·요일·시간대별 이용 통계",
      "승인·반납 안내·연체 문자 자동 발송",
      "공공데이터포털 특일 정보 API로 공휴일 자동 휴무",
    ],
    highlights: [
      "실제 총학생회 대여 업무를 대체하기 위해 만들었고, 실서비스 운영을 앞두고 있습니다.",
      "관리자 동시 승인 상황을 동시성 테스트로 검증했습니다.",
      "Docker Compose, Nginx, Let's Encrypt로 HTTPS 배포 환경을 직접 구성했습니다.",
    ],
    showHighlights: true,
    learnings: [
      "실제 운영 규칙(운영시간, 시험기간, 연체 제한)을 서버 검증 로직으로 옮기면서 정책을 코드로 표현하는 방법을 배웠습니다.",
      "여러 관리자가 동시에 같은 물품을 승인하는 상황을 테스트로 재현하며 동시성 문제를 다뤄 봤습니다.",
      "개발부터 서버 구성, HTTPS 적용, 배포까지 직접 하며 서비스를 운영 가능한 상태로 만드는 과정을 경험했습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/msQ9DK5V0uQ",
        alt: "빌려드립니다 시연 영상",
        caption: "빌려드립니다 시연 영상",
      },
    ],
    visualType: "dashboard",
    githubUrl: "https://github.com/dmu-loan/campus-loan",
    deployUrl: "https://dmu-loan.duckdns.org",
  },
  {
    slug: "oreum",
    card: {
      thumbnail: "/images/projects/oreum.jpg",
      kind: "team",
      label: "OREUM",
      tagline: "복지 절벽 탐지 시뮬레이터",
      accent: "blue",
      shortRole: "기획 · 데이터 분석 · 풀스택",
      shortDesc: "소득이 늘 때 복지 혜택이 한꺼번에 끊기는 구간을 1만 원 단위로 계산해 시각화하는 AI 기반 자립경로 시뮬레이터입니다.",
    },
    title: "오름",
    englishTitle: "Oreum",
    subtitle: "AI 기반 복지 절벽 탐지 · 자립경로 시뮬레이터",
    type: "공모전 팀 프로젝트",
    period: "2026.11 ~ 2026.12",
    members: "3명",
    role: "기획 · 데이터 분석 · 풀스택 개발",
    roleDescription:
      "기획부터 데이터 수집·분석, 계산 엔진, 웹 앱과 관리자 화면 개발, AI 규칙 변환 파이프라인, 배포, 발표까지 맡았습니다.",
    roles: [
      "서비스 기획과 발표",
      "복지 제도·고시 데이터 수집과 pandas 기반 분석",
      "복지 혜택 계산 엔진 개발 (JavaScript·Python 두 엔진 결과 자동 비교)",
      "가구용 웹 앱과 지자체 담당자용 관리자 화면 개발",
      "복지로 원문을 계산 규칙으로 바꾸는 AI(GPT-5) 변환 파이프라인",
      "Supabase 인증·DB 구성과 Vercel 배포",
    ],
    tags: [
      "React",
      "Vite",
      "React Router",
      "Chart.js",
      "Python",
      "pandas",
      "OpenAI API",
      "Supabase",
      "GitHub Actions",
      "Vercel",
    ],
    cardTags: ["React", "Python", "pandas", "OpenAI API", "Supabase"],
    summary:
      "복지를 받는 가구가 소득이 늘 때 실제로 쓸 수 있는 돈이 어떻게 바뀌는지 미리 보여 주는 웹 서비스입니다.",
    description:
      "사는 곳, 가족, 월급만 넣으면 지금 받을 수 있는 복지, 생활비가 줄어드는 소득 구간(복지 절벽), 끊기는 혜택과 이유를 한 화면에서 보여 줍니다. 2026 사회보장 데이터를 활용한 AI 혁신 아이디어 경진대회 출품작입니다.",
    features: [
      "가구 정보 입력만으로 받을 수 있는 복지와 금액 계산",
      "소득 변화에 따른 생활비 그래프와 복지 절벽 구간 표시",
      "혜택마다 '왜 이 금액?' 계산 단계 안내",
      "입력값을 서버로 보내지 않고 브라우저 안에서만 계산",
      "AI가 만든 규칙 초안을 담당자가 원문과 비교해 승인",
      "매일 공공데이터 API로 바뀐 제도와 새 고시 확인",
      "로그인 없이 공개된 데이터 분석 화면",
    ],
    highlights: [
      "대표 가구 12가지 경우를 소득 1만 원 단위로 계산해 모든 경우에서 복지 절벽을 찾았습니다.",
      "같은 계산을 Python과 JavaScript 두 엔진으로 돌려 테스트 가구에서 결과가 같은지 자동으로 검사합니다.",
      "AI가 만든 규칙은 사람이 승인해야만 계산에 들어가도록 설계했습니다.",
    ],
    showHighlights: true,
    learnings: [
      "공공데이터와 법령 원문을 계산 가능한 규칙으로 바꾸려면 근거와 기준일을 함께 기록해야 한다는 점을 배웠습니다.",
      "AI 결과를 그대로 쓰지 않고 사람이 검수하는 흐름을 넣어야 서비스의 신뢰도를 지킬 수 있다는 점을 느꼈습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/X3fH_7oZhvk",
        alt: "오름 시연 영상",
        caption: "오름 시연 영상",
      },
    ],
    visualType: "dashboard",
    githubUrl: "https://github.com/oreum-welfare/oreum",
    deployUrl: "https://oreum-theta.vercel.app",
  },
  {
    slug: "ieogagi",
    card: {
      thumbnail: "/images/projects/ieogagi.jpg",
      kind: "team",
      label: "IEOGAGI",
      tagline: "배정 기간 = 열람 권한",
      accent: "yellow",
      shortRole: "보안 테스트",
      shortDesc: "봉사 멘토가 바뀌어도 아이의 학습 기록이 이어지고, 멘토는 배정 기간에만 기록을 볼 수 있는 보안 설계 인계 수첩입니다.",
    },
    title: "이어가기",
    englishTitle: "Ieogagi",
    subtitle: "아동센터 봉사 멘토 인계 수첩 · 배정 기간에만 아동 기록이 열리는 보안 설계 웹 서비스",
    type: "공모전 팀 프로젝트 (2026 SW개발보안 경진대회)",
    period: "2026.09 ~ 2026.11",
    members: "4명 (팀 임팩트)",
    role: "보안 테스트",
    roleDescription:
      "팀에서 보안 테스트를 맡아, 완성된 서비스에 수동 공격 시나리오를 시도하며 권한·인증 설계가 실제로 막아 내는지 확인했습니다. 팀원 모두와 함께 사용성 자체 점검과 시연 영상 제작에 참여했습니다.",
    roles: [
      "수동 공격 시나리오 테스트",
      "공통: 사용성 자체 점검, 시연 영상 제작",
    ],
    award: "SW개발보안 경진대회 우수상",
    awardDate: "2026.11",
    tags: ["Security Testing", "FastAPI", "React", "PostgreSQL", "Docker Compose", "Semgrep"],
    cardTags: ["Security Testing", "FastAPI", "React", "PostgreSQL"],
    summary:
      "봉사 멘토가 바뀌어도 아이의 학습 기록이 이어지도록 돕는 인계 수첩으로, 멘토는 담당자가 정한 배정 기간에만 아동 기록을 볼 수 있습니다.",
    description:
      "지역아동센터 봉사 멘토가 바뀌면 새 멘토는 아이를 처음부터 다시 파악해야 하고, 그렇다고 기록을 열어 주면 봉사를 마친 사람에게도 열람 권한이 남습니다. 이어가기는 '배정 기간이 곧 열람 권한'이라는 원칙으로 인계와 권한 회수를 묶었습니다. 멘토는 회차마다 세 칸만 기록하고, 후임 멘토의 배정이 시작되면 인계 카드가 열리며, 기간이 끝나거나 회수되면 다음 요청부터 자동으로 닫힙니다.",
    features: [
      "회차별 세 칸 기록 (그날 한 것 / 막힌 곳 / 다음에 할 것)",
      "후임 멘토 배정 시작일에 열리는 인계 카드",
      "배정 기간 밖이거나 회수된 경우 다음 요청부터 열람 차단",
      "담당자 메모 AES-256-GCM 암호화, 세션 쿠키·CSRF 방어, 감사 로그",
      "자체 Semgrep 규칙 26개와 8단계 자동 보안 점검, 백엔드 테스트 136개",
    ],
    highlights: [
      "2026 SW개발보안 경진대회 결선(11팀)에 진출해 우수상(첨단분야 혁신융합대학 사업협의회장상)을 받았습니다.",
      "KISA 소프트웨어 개발보안 가이드의 보안약점 49개 항목을 코드와 대조한 프로젝트에서 보안 테스트를 맡았습니다.",
    ],
    showHighlights: true,
    learnings: [
      "기능이 '동작하는지'와 '막아야 할 것을 막는지'는 다른 질문이라는 점을 공격자 입장에서 테스트하며 배웠습니다.",
      "권한 확인을 한 곳에 모으고 자동 규칙으로 누락을 막는 설계가 테스트 범위를 얼마나 줄여 주는지 경험했습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/NphndDwIK5k",
        alt: "이어가기 시연 영상",
        caption: "이어가기 시연 영상",
      },
    ],
    visualType: "rewind",
    mockupText: {
      label: "SECURE HANDOVER NOTE",
      detail: "Access = Assignment Period",
      extra: "FastAPI / PostgreSQL",
    },
    githubUrl: "https://github.com/Chae102/2026_Sogaeding_Ieogagi",
  },
  {
    slug: "pebble",
    card: {
      thumbnail: "/images/projects/pebble.jpg",
      kind: "team",
      label: "PEBBLE",
      tagline: "UMC 10기 팀 프로젝트",
      accent: "purple",
      shortRole: "프론트엔드",
      shortDesc: "Category → Milestone → Task 계층형 투두리스트입니다. 랜딩·설정 페이지와 앱 전반의 다크모드를 맡았습니다.",
    },
    title: "Pebble",
    koreanTitle: "페블",
    subtitle: "Category → Milestone → Task 계층형 여정 관리 투두리스트",
    type: "UMC 10기 팀 프로젝트",
    period: "2026.06 ~ 2026.08",
    members: "프론트엔드 4명 · 백엔드 6명",
    role: "Frontend 개발",
    roleDescription:
      "프론트엔드 팀원으로 랜딩 페이지와 설정 페이지를 맡았고, 인증·캘린더·리포트·설정 등 앱 전반의 다크모드 적용과 공통 컴포넌트 스타일 정리를 진행했습니다.",
    roles: [
      "랜딩 페이지와 설정 페이지 구현",
      "인증, 캘린더, 설정, 월말 리포트 화면 다크모드 적용",
      "모달 버튼과 공통 컴포넌트 색상·상태 스타일 통일",
      "카테고리·마일스톤 화면 디자인 수정",
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Axios", "Chart.js", "Vitest", "GitHub Actions"],
    cardTags: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Axios"],
    summary:
      "할 일과 중요 일정을 Category, Milestone, Task 세 단계로 나눠, 지금 하는 일이 어떤 목표의 일부인지 한눈에 보여 주는 투두리스트 서비스입니다.",
    description:
      "여러 일정을 동시에 관리하는 대학생과 취준생을 위해, 오늘 할 일은 가볍게 나열하고 프로젝트별 마일스톤은 캘린더에 독립된 이정표로 보여 줍니다. 필요한 카테고리만 친구와 공유할 수 있습니다.",
    features: [
      "Category, Milestone, Task 조회·생성·수정·삭제",
      "월간 캘린더 기반 일정 표시",
      "친구 검색, 요청, 수락과 공개 캘린더 조회",
      "월간 활동 통계와 요약 이미지를 만드는 월말 리포트",
      "알림, 화면, 계정 설정",
      "라이트·다크 모드",
    ],
    highlights: [
      "프론트엔드 저장소에서 가장 많은 커밋을 남겼습니다.",
      "디자인 토큰을 기준으로 라이트·다크 모드를 앱 전체에 일관되게 적용했습니다.",
      "PR마다 타입 검사, 린트, 테스트, 빌드를 자동으로 검증하는 흐름에서 협업했습니다.",
    ],
    showHighlights: true,
    learnings: [
      "디자인 토큰으로 색을 관리하면 다크모드처럼 앱 전체에 걸친 변경을 안전하게 할 수 있다는 점을 배웠습니다.",
      "여러 명이 같은 저장소에서 작업하며 브랜치 전략, PR 리뷰, 충돌 해결을 경험했습니다.",
    ],
    media: [
      {
        type: "video",
        src: "/videos/pebble-demo.mp4",
        poster: "/images/projects/pebble.jpg",
        alt: "Pebble 랜딩 페이지 시연 영상",
        caption: "Pebble 랜딩 페이지 시연 영상",
      },
    ],
    visualType: "rewind",
    mockupText: {
      label: "TODO / CALENDAR",
      detail: "Category → Milestone → Task",
      extra: "UMC Team Project",
    },
    githubUrl: "https://github.com/umc-pebble/Pebble-Frontend",
    deployUrl: "https://pebble-frontend-six.vercel.app",
  },
  {
    slug: "tireon",
    card: {
      thumbnail: "/images/projects/tireon.jpg",
      kind: "team",
      label: "TIREON",
      tagline: "Pleos Connect 운전 코칭",
      accent: "red",
      shortRole: "기획 · QA · 버그 수정",
      shortDesc: "차량 신호로 급가속·급제동·방향지시등 누락을 감지하고 음성과 화면으로 코칭하는 초보 운전자용 앱입니다.",
    },
    title: "TIREON",
    koreanTitle: "티레온",
    subtitle: "현대자동차 Pleos Connect 차량 데이터 기반 운전 코칭 앱",
    type: "공모전 팀 프로젝트",
    period: "2026.11",
    members: "3명",
    role: "기획 · QA · 버그 수정",
    roleDescription:
      "공모전 기획서와 제출 문서를 작성하고, 코드 검토와 에뮬레이터 검증을 맡았습니다. 후진 판정과 실시간 코칭 안내 오류를 수정하고 제출용 APK 정리를 진행했습니다.",
    roles: [
      "공모전 기획서·제출 문서 작성",
      "코드 검토와 에뮬레이터 검증",
      "후진 판정과 실시간 코칭 안내 오류 수정",
      "제출용 README 정리와 릴리스 APK 파일명 정리",
    ],
    tags: ["Kotlin", "Android Automotive OS", "Pleos Connect SDK", "Gradle", "GitHub Actions"],
    cardTags: ["Kotlin", "Android Automotive", "Pleos Connect SDK"],
    summary:
      "차량 신호로 운전 습관을 분석하고, 음성과 화면으로 개선 방향을 알려 주는 초보 운전자용 코칭 서비스입니다.",
    description:
      "Pleos Connect 플랫폼에서 속도, 기어, 조향각, 브레이크, 방향지시등 신호를 모아 급가속, 급제동, 급조향, 방향지시등 누락 같은 운전 행동을 찾습니다. 공터 연습 미션은 실시간 음성으로 코칭하고, 실제 도로 주행은 기록한 뒤 정차 후 리포트로 보여 줍니다.",
    features: [
      "차량 신호를 0.1초 간격으로 수집",
      "급가속·급제동·급조향·방향지시등 누락 감지와 점수 계산",
      "연습 미션 실시간 음성(TTS) 코칭",
      "주행 기록과 정차 후 리포트",
      "받지 못한 신호는 '측정 불가'로 남겨 나머지 신호로 계속 수집",
    ],
    highlights: [
      "실제 차량용 플랫폼(Android Automotive OS) 위에서 동작하는 앱을 다뤘습니다.",
      "기획 문서부터 검증, 버그 수정, 제출 빌드까지 공모전 제출 과정 전체에 참여했습니다.",
    ],
    showHighlights: true,
    learnings: [
      "차량 데이터처럼 값이 빠지거나 지원되지 않는 신호가 있는 환경에서는 예외 상황을 먼저 정의해야 한다는 점을 배웠습니다.",
      "에뮬레이터 검증으로 실제 차량 없이도 판정 로직의 오류를 찾아내는 방법을 익혔습니다.",
    ],
    media: [
      {
        type: "video",
        src: "/videos/tireon-demo.mp4",
        poster: "/images/projects/tireon.jpg",
        alt: "TIREON 시연 영상",
        caption: "TIREON 시연 영상",
      },
    ],
    visualType: "rewind",
    mockupText: {
      label: "VEHICLE DATA COACHING",
      detail: "Speed / Brake / Steering",
      extra: "Pleos Connect",
    },
    githubUrl: "https://github.com/TIREON1/TIREON",
  },
  {
    slug: "battle-kart",
    card: {
      thumbnail: "/images/projects/battle-kart.jpg",
      kind: "team",
      label: "BATTLE ARENA",
      tagline: "6x6 LED IoT 대전 게임",
      accent: "green",
      shortRole: "기획 · 시스템 설계 · HW/SW 통합",
      shortDesc: "LED 바닥 위에서 자율주행 카트 두 대가 점수 칸을 차지하고 공격하는 게임입니다. 서버가 맵과 점수를, 카트가 스스로 경로를 정합니다.",
      demoUrl: "https://github.com/Chae102/autonomous-battle-kart/blob/main/docs/demo.mp4",
    },
    title: "LED 타일 카트 배틀 아레나",
    englishTitle: "Autonomous Battle Kart",
    subtitle: "6×6 LED 바닥 위에서 자율주행 카트 두 대가 대결하는 IoT 게임",
    type: "IoT 기말 팀 프로젝트",
    period: "2026.12",
    members: "2명",
    role: "기획 · 시스템 설계 · 하드웨어 · 소프트웨어 통합",
    roleDescription:
      "작품 세부 기획과 전체 시스템 구성, 게임 규칙 설계를 맡았습니다. 주요 하드웨어를 조사·선정하고 LED 바닥을 제작했으며, 카트 배선과 센서 기준값 조정, AI를 활용한 소프트웨어 개발, 하드웨어·소프트웨어 통합과 테스트까지 진행했습니다. 아이디어 논의, 카트 한 칸 이동 구현, 바닥 격자 제작, 최종 시연은 팀원과 함께했습니다.",
    roles: [
      "작품 세부 기획, 전체 시스템 구성, 게임 규칙과 동작 방식 설계",
      "네오픽셀 LED 스트립, 라즈베리파이, ESP32 등 주요 하드웨어와 센서·전자 부품 조사 및 선정",
      "격자 칸막이 재료 준비와 LED 바닥 제작",
      "LED 스트립 배선과 36칸 좌표 ↔ LED 번호 매핑",
      "카트 최종 핀 연결과 센서 배선, 센서별 측정값 분석과 기준값 조정",
      "AI를 활용한 소프트웨어 개발과 게임 로직 구현",
      "하드웨어·소프트웨어 통합, 동작 테스트와 오류 수정",
      "공동: 아이디어 논의, 카트 초기 핀 연결, 바닥 격자 제작과 경계선 부착, 카트 한 칸 이동 구현, 최종 시연",
    ],
    tags: ["Arduino", "C++", "Raspberry Pi", "Python", "ESP32", "WS2812B", "Bluetooth", "Wi-Fi TCP"],
    cardTags: ["Arduino", "Raspberry Pi", "ESP32", "Python"],
    summary:
      "라즈베리파이 서버가 맵과 점수를 관리하고, 카트는 서버가 보낸 맵을 보고 스스로 다음 칸을 정해 점수 칸을 차지하고 서로 공격하는 대전 게임입니다.",
    description:
      "카트 A·B는 Arduino Uno로 움직이고 블루투스로 게임 서버와 통신합니다. 바닥 LED는 ESP32가 Wi-Fi로 명령을 받아 칸 색으로 점수를 표시하고, 노트북 브라우저에서 경기 상황을 실시간으로 볼 수 있습니다.",
    features: [
      "자이로로 방향을 유지하며 한 칸씩 이동",
      "주변 칸 점수를 비교하고, 없으면 BFS로 가장 가까운 점수 칸 탐색",
      "서버 칸 예약으로 두 카트 충돌 방지",
      "직선 2칸 사거리 공격과 서버 명중 판정",
      "함정, 터널, 맵 리셋 등 게임 규칙",
      "PING/PONG으로 연결 유지와 블루투스 재연결",
    ],
    highlights: [
      "카트, 서버, LED 바닥, 웹 화면 네 가지 장치를 블루투스와 Wi-Fi로 연결한 분산 시스템입니다.",
      "배터리가 닳아 느려지면 이동 시간을 자동으로 늘리는 보정 로직이 들어 있습니다.",
    ],
    showHighlights: true,
    learnings: [
      "센서 값이 환경(그늘, 배터리 상태)에 따라 바뀌기 때문에 보정과 예외 처리가 중요하다는 점을 배웠습니다.",
      "여러 장치가 주고받는 메시지 규칙을 먼저 정해 두면 디버깅이 훨씬 쉬워진다는 점을 느꼈습니다.",
    ],
    visualType: "rewind",
    mockupText: {
      label: "IOT BATTLE ARENA",
      detail: "Arduino / Raspberry Pi / ESP32",
      extra: "6×6 LED Floor",
    },
    githubUrl: "https://github.com/Chae102/autonomous-battle-kart",
  },
  {
    slug: "rewind",
    card: {
      thumbnail: "/images/projects/rewind.jpg",
      kind: "solo",
      label: "REWIND",
      tagline: "레트로 영화 아카이브",
      accent: "yellow",
      shortRole: "프론트엔드",
      shortDesc: "시대별 명작 영화와 시청 가능한 OTT를 함께 보여 주는 영화 큐레이션 서비스입니다.",
    },
    title: "REWIND",
    subtitle: "시대별 명작 영화와 OTT 정보를 탐색하는 레트로 영화 아카이브",
    type: "개인 프로젝트",
    period: "2026.06",
    members: "개인",
    role: "Frontend 개발",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "TMDB API", "localStorage"],
    summary:
      "TMDB API를 활용해 1970년대부터 2020년대까지 시대별 명작 영화를 탐색하고, 영화 상세 정보와 시청 가능한 OTT 정보를 확인할 수 있도록 만든 영화 아카이브 웹 서비스입니다.",
    description:
      "시대별 영화 큐레이션, 상세 정보, OTT 필터, MY LIST 저장 흐름을 중심으로 실제 API 데이터를 다루는 프론트엔드 프로젝트입니다. 일반적인 OTT 화면 대신 빈티지 영화 포스터와 독립 영화관 브로슈어처럼 따뜻한 크림 배경과 포스터 중심 UI로 디자인했습니다.",
    features: [
      "1970s~2020s 시대별 영화 탐색",
      "시대별 TOP 10 영화 출력",
      "영화 상세 페이지 (포스터, 개봉연도, 평점, 줄거리, 장르)",
      "시청 가능한 OTT 정보 확인",
      "시대별 영화 목록의 OTT 필터",
      "MY LIST 저장 및 삭제",
      "localStorage를 활용한 저장 목록 유지",
      "Skeleton UI 로딩 상태 처리",
      "반응형 UI",
    ],
    pageStructure: [
      "Home: 시대 선택 및 시대별 TOP 10 미리보기",
      "EraPage: 선택한 시대의 영화 목록과 OTT 필터",
      "MovieDetail: 영화 상세 정보 및 시청 가능 OTT",
      "MY LIST: 저장한 영화 목록",
    ],
    highlights: [
      "TMDB API를 활용한 실제 영화 데이터 조회",
      "시대별 연도 범위를 기준으로 영화 데이터 요청",
      "Watch Providers API를 활용한 OTT 정보 표시",
      "useContext와 localStorage를 활용한 MY LIST 기능",
      "Skeleton UI를 활용한 로딩 상태 처리",
      "Tailwind CSS 기반 반응형 레이아웃",
    ],
    showHighlights: true,
    futureImprovements: ["영화 검색 기능", "장르별 필터", "예고편 보기", "MY LIST 정렬 기능", "OTT 링크 고도화"],
    learnings: [
      "API 요청은 항상 성공하지 않기 때문에 로딩과 에러 처리가 중요하다는 점을 배웠습니다.",
      "여러 컴포넌트에서 공유하는 상태는 Context로 관리하면 편하다는 것을 이해했습니다.",
      "화면 구성에서는 기능만큼 사용자 흐름과 정보 배치가 중요하다는 점을 느꼈습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/ORr9f2Nok90",
        alt: "REWIND preview video 1",
      },
      {
        type: "youtube",
        src: "https://youtu.be/LdeaN4KBwPA",
        alt: "REWIND preview video 2",
      },
    ],
    visualType: "rewind",
    githubUrl: "https://github.com/Chae102/REWIND",
  },
  {
    slug: "rescue-robot",
    card: {
      thumbnail: "/images/projects/rescue-robot.jpg",
      kind: "solo",
      label: "A.R.I.",
      tagline: "자율주행 재난대응 로봇",
      accent: "red",
      shortRole: "임베디드 개발",
      shortDesc: "다중 센서로 화재·고온·암흑·전복 위험을 감지하고 우선순위에 따라 대응하는 로봇입니다. 중간값 필터와 논블로킹 제어를 적용했습니다.",
    },
    title: "A.R.I.",
    englishTitle: "Autonomous Rescue Intelligence",
    koreanTitle: "스마트 자율주행 재난대응 로봇",
    subtitle: "다중 센서를 활용해 장애물과 위험 상황을 감지하는 스마트 자율주행 재난대응 로봇",
    type: "IoT / Embedded Project",
    period: "2026.05 ~ 2026.06 (약 1개월)",
    members: "개인",
    role: "기획 · 하드웨어 구성 · 센서 제어 · 주행 알고리즘 구현",
    roleDescription:
      "본 프로젝트에서 저는 전체 주제 기획부터 하드웨어 구성, 센서 제어 코드 작성, 장애물 회피 알고리즘 구현, 위험 상황 판단 로직 구성까지 전반적인 개발 과정을 담당했습니다. 특히 여러 센서가 동시에 동작하는 환경에서 로봇이 안정적으로 주행할 수 있도록 센서 데이터 처리와 모터 제어 흐름을 조정하는 데 집중했습니다.",
    roles: [
      "프로젝트 주제 기획",
      "하드웨어 부품 선정 및 배치",
      "Arduino 기반 센서 제어 코드 작성",
      "초음파 센서 기반 장애물 회피 알고리즘 구현",
      "DHT11, 불꽃 감지 센서, 조도 센서, MPU6050 센서 연동",
      "LCD와 부저를 활용한 상태 출력 및 경고 기능 구현",
      "로봇 균형 문제 해결을 위한 부품 위치 조정",
      "전원 문제 해결을 위한 배터리 상태 점검 및 배선 수정",
      "최종 테스트 및 기능 보완",
    ],
    tags: [
      "Arduino Uno R3",
      "C/C++",
      "HC-SR04",
      "MPU6050",
      "DHT11",
      "Flame Sensor",
      "Light Sensor",
      "Servo Motor",
      "DC Motor",
      "I2C LCD",
      "Buzzer",
      "LED",
      "Median Filter",
      "millis()",
      "Non-blocking Control",
    ],
    cardTags: ["Arduino", "C/C++", "HC-SR04", "MPU6050", "DHT11", "Median Filter"],
    summary:
      "A.R.I.는 Autonomous Rescue Intelligence의 약자로, 화재, 지진, 건물 붕괴와 같이 사람이 직접 접근하기 어려운 재난 환경에서 위험 지역을 탐색하기 위해 제작한 스마트 자율주행 재난대응 로봇입니다.",
    description:
      "본 프로젝트는 초음파 센서를 활용해 장애물을 감지하고 회피하며 이동하고, 온습도 센서, 불꽃 감지 센서, 조도 센서, 자이로 센서 등을 활용해 화재, 고온, 어두운 공간, 전복 위험과 같은 다양한 상황을 감지하도록 구현했습니다. 단순한 장애물 회피 로봇이 아니라, 여러 센서 데이터를 기반으로 주변 환경을 판단하고, 위험 상황이 발생하면 LCD와 부저를 통해 사용자에게 현재 상태를 알려주는 것을 목표로 했습니다.",
    developmentGoal: [
      "본 프로젝트는 재난 현장에서 구조대원이 직접 진입하기 어려운 위험 지역을 대신 탐색할 수 있는 로봇을 제작하는 것을 목표로 진행되었습니다.",
      "로봇은 장애물을 피하며 이동하고, 화재나 온도 상승, 어두운 환경, 전복 위험 등을 감지하여 사용자에게 현재 상태를 알려줄 수 있도록 설계했습니다.",
      "여러 위험 상황이 동시에 발생할 경우 우선순위에 따라 더 위험한 상황을 먼저 처리하도록 구성했습니다.",
    ],
    whyThisProject: [
      "기존 교육용 자율주행 로봇은 주로 장애물 감지와 회피 기능에 집중되어 있습니다. 하지만 실제 재난 현장에서는 장애물뿐만 아니라 화재, 고온, 어두운 공간, 전복 위험 등 다양한 위험 요소가 함께 존재합니다.",
      "따라서 본 프로젝트에서는 단순한 주행 기능을 넘어 여러 센서를 활용해 주변 환경을 종합적으로 판단하고, 위험 상황을 사용자에게 알릴 수 있는 로봇을 구현하고자 했습니다.",
      "또한 아두이노 기반 센서 제어, 모터 제어, 데이터 처리, 예외 처리 등 임베디드 시스템 개발 흐름을 직접 경험하는 데 의미를 두었습니다.",
    ],
    hardware: [
      "Arduino Uno R3",
      "HC-SR04 초음파 센서",
      "MPU6050 자이로 센서",
      "DHT11 온습도 센서",
      "불꽃 감지 센서",
      "조도 센서",
      "DC 모터 2개",
      "모터 드라이버",
      "SG90 서보모터",
      "I2C LCD",
      "패시브 부저",
      "LED",
      "18650 리튬이온 배터리",
    ],
    hardwareDescription: [
      "로봇 전면에 초음파 센서를 서보모터 위에 장착하여 좌우 방향을 탐색할 수 있도록 구성했습니다.",
      "장애물이 감지되면 좌우 거리를 비교해 더 넓은 공간으로 이동하도록 설계했습니다.",
      "불꽃 감지 센서, 조도 센서, 온습도 센서를 전면에 배치하여 주변 환경 변화를 빠르게 감지하도록 했습니다.",
      "LED를 장착해 어두운 환경에서 시야 확보를 보조했습니다.",
      "로봇 중앙에는 Arduino, 모터 드라이버, 자이로 센서, 배터리를 배치하고, LCD는 상단에 배치하여 현재 상태와 센서 정보를 확인할 수 있도록 구성했습니다.",
      "후면에는 부저를 배치하여 화재나 전복 위험 발생 시 경고음을 출력하도록 했습니다.",
    ],
    software: [
      "A.R.I.의 소프트웨어는 센서 데이터 수집, 위험 상황 판단, 모터 제어, LCD 출력, 부저 경고 기능으로 구성했습니다.",
      "주행 중 초음파 센서를 통해 전방 장애물을 감지하고, 일정 거리 이내에 장애물이 발견되면 서보모터로 좌우 방향을 탐색한 뒤 더 넓은 공간으로 이동하도록 구현했습니다.",
      "초음파 센서 값이 순간적으로 튀는 문제가 있었기 때문에 거리 값을 3번 측정한 후 중간값을 사용하는 Median Filter를 적용했습니다. 이를 통해 장애물 감지 성능을 더 안정적으로 만들었습니다.",
      "DHT11 온습도 센서는 측정 시간이 오래 걸리기 때문에 millis()를 활용해 일정 시간마다 데이터를 읽도록 구현했습니다. 이를 통해 센서 측정 중에도 모터와 다른 센서 동작이 멈추지 않도록 구성했습니다.",
      "화재가 감지되거나 로봇이 심하게 기울어진 경우에는 즉시 모터를 정지시키고 부저를 울려 사용자에게 위험 상황을 알리도록 설계했습니다.",
    ],
    codeKeywords: [
      "decideState()",
      "updateSensors()",
      "updateDrive()",
      "avoidObstacle()",
      "getFilteredDistance()",
      "millis()",
      "Median Filter",
      "MPU6050",
      "DHT11",
    ],
    features: [
      "초음파 센서를 활용한 전방 장애물 감지",
      "서보모터 기반 좌우 거리 탐색",
      "좌우 거리 비교를 통한 자율 회피 주행",
      "DHT11 온습도 센서를 활용한 고온 환경 감지",
      "불꽃 감지 센서를 활용한 화재 감지",
      "조도 센서를 활용한 어두운 공간 감지",
      "MPU6050 자이로 센서를 활용한 전복 위험 감지",
      "LCD를 통한 현재 상태 및 센서 정보 출력",
      "부저를 활용한 위험 상황 경고",
      "LED를 활용한 어두운 환경 보조 조명",
      "위험 상황 우선순위 기반 상태 처리",
    ],
    highlights: [
      "Median Filter를 적용해 초음파 센서의 순간적인 오차를 줄임",
      "millis() 기반 센서 측정 구조로 주행 중에도 센서와 모터가 함께 동작하도록 구현",
      "여러 위험 상황이 동시에 발생할 경우 우선순위를 설정해 더 위험한 상태를 먼저 처리",
      "화재 감지 또는 전복 위험 발생 시 즉시 모터를 정지하는 안전 로직 구현",
      "LCD와 부저를 활용해 로봇의 현재 상태와 위험 상황을 사용자에게 전달",
      "서보모터를 활용해 초음파 센서를 좌우로 회전시키고 더 넓은 경로를 선택",
      "하드웨어 무게 중심 문제를 해결하기 위해 부품 배치와 모터 속도를 조정",
    ],
    showHighlights: true,
    stateSystem: [
      "정상 상태: 장애물 회피 주행",
      "어두운 공간 감지: LED 점등",
      "고온 또는 고습 감지: LCD와 부저로 경고",
      "화재 감지: 모터 정지 및 부저 경고",
      "전복 위험 감지: 자이로 센서 값을 기준으로 위험 판단 후 모터 정지",
      "코드에서는 decideState() 함수를 통해 현재 센서 값을 기반으로 로봇의 상태를 판단했습니다.",
      "여러 위험 상황이 동시에 발생할 수 있기 때문에 전복 위험과 화재 감지를 더 높은 우선순위로 처리하고, 일반적인 환경 경고보다 먼저 대응하도록 구성했습니다.",
    ],
    problems: [
      {
        title: "문제 1. 초음파 센서 값이 자주 튀는 문제",
        problem: "초음파 센서 값이 순간적으로 튀면서 로봇이 불안정하게 움직이는 문제가 발생했습니다.",
        solution: "거리 값을 3번 측정한 후 중간값만 사용하는 Median Filter를 적용했습니다.",
        result: "장애물 감지 성능이 더 안정적으로 개선되었습니다.",
      },
      {
        title: "문제 2. 2륜구동 구조의 균형 문제",
        problem: "센서, 배터리, Arduino 보드 등을 장착하면서 무게 중심이 한쪽으로 쏠려 직진 중 방향이 틀어지는 문제가 발생했습니다.",
        solution: "부품 위치를 여러 번 수정하고, 모터 속도를 조절하며 균형을 맞췄습니다.",
        result: "로봇이 더 안정적으로 주행할 수 있도록 개선했습니다.",
      },
      {
        title: "문제 3. 배터리 구동 시 LCD가 꺼지거나 로봇이 멈추는 문제",
        problem: "배터리로 구동할 때 LCD가 꺼지거나 로봇이 멈추는 현상이 발생했습니다.",
        cause: "모터가 동작할 때 순간적으로 전압이 떨어지는 것이 원인이었습니다.",
        solution: "배터리 상태를 점검하고 전원 배선을 수정했습니다.",
        result: "전원 공급 문제를 개선하고 로봇 동작을 안정화했습니다.",
      },
      {
        title: "문제 4. 하드웨어 제약으로 인한 기능 제외",
        problem: "IR 통신 기능과 RGB LED 상태 표시 기능을 추가하고 싶었지만, 핀 수와 부품 상태 문제로 최종 버전에는 적용하지 못했습니다.",
        solution: "RGB LED 대신 일반 LED와 LCD를 활용해 상태를 표시하도록 변경했습니다.",
      },
    ],
    limitations: [
      "하드웨어 핀 수 제약으로 IR 통신 기능을 최종 버전에 적용하지 못함",
      "RGB LED의 일부 색상이 정상 동작하지 않아 일반 LED와 LCD로 상태 표시 방식을 변경함",
      "2륜구동 구조 특성상 무게 중심과 직진 안정성 조정이 필요했음",
      "배터리 전압 강하로 인해 전원 공급 안정성 문제가 발생했음",
      "현재는 위험 감지와 상태 출력 중심이며, 무선 통신 기반 실시간 모니터링 기능은 구현되지 않음",
    ],
    learnings: [
      "여러 센서와 모터를 동시에 제어하는 임베디드 시스템 구현이 생각보다 복잡하다는 것을 경험했습니다.",
      "초음파 센서처럼 값이 불안정한 센서는 필터링 로직이 필요하다는 것을 배웠습니다.",
      "millis()를 활용하면 센서 측정 중에도 다른 동작이 멈추지 않도록 구성할 수 있다는 점을 이해했습니다.",
      "하드웨어 프로젝트에서는 코드뿐만 아니라 부품 배치, 무게 중심, 전원 공급도 매우 중요하다는 것을 느꼈습니다.",
      "예상하지 못한 하드웨어 문제를 해결하는 과정에서 원인 분석과 반복 테스트의 중요성을 배웠습니다.",
      "최종적으로 로봇이 스스로 장애물을 피하고 위험 상황을 감지하는 모습을 보며 큰 성취감을 느꼈습니다.",
    ],
    futureImprovements: [
      "Bluetooth 또는 Wi-Fi 모듈을 추가하여 스마트폰에서 실시간 상태 확인",
      "자이로 센서를 활용한 PID 제어 적용으로 더 정확한 직진 주행 구현",
      "모터와 제어 회로의 전원 공급을 분리하여 전원 안정성 개선",
      "위험 지역 정보를 무선으로 전송하는 기능 추가",
      "원격 제어 기능을 추가하여 실제 재난 대응 시스템에 가까운 형태로 확장",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/Y4N6PdhFPIQ",
        alt: "A.R.I. 재난대응 로봇 시연 영상 1",
        caption: "A.R.I. 시연 1",
      },
      {
        type: "youtube",
        src: "https://youtube.com/shorts/EzCVKfs1x_o?feature=share",
        alt: "A.R.I. 재난대응 로봇 시연 영상 2",
        caption: "A.R.I. 시연 2",
      },
      {
        type: "youtube",
        src: "https://youtube.com/shorts/FF0AEknFq-Q",
        alt: "A.R.I. 재난대응 로봇 시연 영상 3",
        caption: "A.R.I. 시연 3",
      },
    ],
    videoSrc: "/videos/ari_1.mp4",
    videoGallery: ["/videos/ari_1.mp4", "/videos/ari_2.mp4", "/videos/ari_3.mp4"],
    visualType: "robot",
    githubUrl: "https://github.com/Chae102/ari-rescue-robot",
  },
  {
    slug: "rarepick",
    card: {
      thumbnail: "/images/projects/rarepick.jpg",
      kind: "team",
      label: "RAREPICK",
      tagline: "특수동물 진단 · 병원 추천",
      accent: "purple",
      shortRole: "서비스 기획 · 와이어프레임",
      shortDesc: "특수동물 보호자를 위한 AI 진단과 위치 기반 병원 추천 서비스를 기획하고 와이어프레임으로 구체화했습니다.",
    },
    title: "RarePick",
    koreanTitle: "레어픽",
    subtitle: "특수동물 보호자를 위한 AI 진단 및 병원 추천 서비스",
    type: "Team Ideathon Project",
    period: "2026.05",
    members: "팀 프로젝트",
    role: "서비스 기획 / 와이어프레임",
    roleDescription:
      "RarePick은 아이디어톤 프로젝트로, 개발 없이 기획과 와이어프레임까지 진행했습니다. 팀원들과 함께 특수동물 보호자의 문제를 정의하고, 증상 입력부터 AI 진단 결과 확인, 위치 기반 병원 추천까지 이어지는 서비스 흐름을 화면 단위로 정리했습니다.",
    roles: [
      "사용자 문제 정의 참여",
      "특수동물 증상 입력 → AI 진단 → 병원 추천으로 이어지는 서비스 흐름 정리",
      "주요 화면 와이어프레임 구성",
      "AI 진단 결과와 병원 추천이 끊기지 않도록 화면 간 연결 흐름 설계",
      "아이디어톤 발표를 위한 핵심 기능과 차별점 정리",
    ],
    award: "솜커톤 우수상",
    awardDate: "2026.05.14",
    tags: ["Ideathon", "Service Planning", "Wireframe", "User Flow", "Presentation"],
    cardTags: ["Ideathon", "Service Planning", "Wireframe", "User Flow"],
    summary:
      "특수동물 보호자를 위한 AI 기반 진단 및 위치 기반 병원 추천 서비스를 기획하고 와이어프레임으로 구체화한 아이디어톤 프로젝트입니다.",
    description:
      "강아지나 고양이에 비해 특수동물은 관련 정보가 부족하고, 진료 가능한 병원을 찾기 어렵다는 문제가 있습니다. RarePick은 사용자가 반려 특수동물의 종류와 증상을 입력하면 AI가 증상 정보를 분석하고, 위치 기반으로 특수동물 진료가 가능한 병원을 추천하는 서비스 흐름을 기획한 프로젝트입니다.",
    features: [
      "특수동물 종류 선택",
      "증상 입력",
      "AI 기반 증상 분석",
      "보호자 맞춤형 안내 제공",
      "위치 기반 특수동물 병원 추천",
      "병원 위치 지도 표시",
      "AI 진단 결과와 병원 추천 흐름 연결",
      "특수동물 보호자 중심 서비스 구조 설계",
    ],
    highlights: [
      "특수동물 보호자라는 명확한 타깃: 기존 반려동물 서비스는 대부분 강아지와 고양이를 중심으로 구성되어 있습니다. RarePick은 정보 접근성이 낮은 특수동물 보호자를 대상으로 문제를 정의했다는 점에서 차별성을 가졌습니다.",
      "AI 진단과 병원 추천의 연결: 사용자가 증상을 입력하면 AI가 기본적인 증상 정보를 분석하고, 그 결과를 바탕으로 병원 추천 흐름까지 이어지도록 기획했습니다.",
      "와이어프레임으로 흐름 검증: 개발에 들어가기 전에 주요 화면을 와이어프레임으로 그려 증상 입력, AI 진단 결과, 병원 추천 화면이 자연스럽게 이어지는지 확인했습니다.",
    ],
    showHighlights: true,
    problems: [
      {
        title: "특수동물 정보 접근성 부족",
        problem: "특수동물은 강아지나 고양이에 비해 질병 정보와 보호자용 정보가 부족합니다.",
        solution: "AI를 활용해 사용자가 입력한 증상을 바탕으로 기본적인 상황 안내를 제공하는 흐름을 기획했습니다.",
      },
      {
        title: "진료 가능한 병원 탐색의 어려움",
        problem: "특수동물 진료가 가능한 병원을 찾기 어렵고, 보호자가 직접 여러 정보를 검색해야 합니다.",
        solution: "Kakao Maps API를 활용해 위치 기반으로 특수동물 병원을 추천하는 흐름을 기획했습니다.",
      },
      {
        title: "기능 간 연결 흐름 설계",
        problem: "AI 진단 결과와 병원 추천 기능이 따로 분리되면 사용자 경험이 끊길 수 있습니다.",
        solution: "증상 입력, AI 분석 결과, 병원 추천 화면이 하나의 흐름으로 이어지도록 와이어프레임에서 화면 간 연결을 설계했습니다.",
      },
    ],
    limitations: [
      "아이디어톤 프로젝트로 기획과 와이어프레임까지만 진행했고, 실제 개발과 배포는 하지 않았습니다.",
      "AI 진단 결과의 정확성을 높이기 위해서는 신뢰도 높은 데이터와 전문가 검증이 필요합니다.",
      "병원 데이터의 최신성과 진료 가능 여부 확인이 중요합니다.",
      "실제 서비스화 시 의료 정보 제공 범위에 대한 검토가 필요합니다.",
    ],
    learnings: [
      "RarePick 프로젝트를 통해 짧은 시간 안에 사용자 문제를 정의하고, 해결 방법을 서비스 흐름으로 구체화하는 경험을 할 수 있었습니다.",
      "와이어프레임을 그리면서 화면에 보이는 기능뿐만 아니라, 사용자가 입력한 정보가 어떤 단계를 거쳐 어떤 결과로 이어져야 하는지 고민할 수 있었습니다.",
      "또한 AI API와 지도 API가 각각 따로 존재하는 기능이 아니라, 사용자의 문제 해결 과정 안에서 자연스럽게 연결되어야 한다는 점을 배웠습니다.",
      "아이디어톤을 진행하며 기획, 기능 구조 정리, 발표 준비를 함께 경험했고, 팀원들과 제한된 시간 안에 결과물을 만들어가는 협업의 중요성을 느꼈습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/pntru3ntlzw",
        alt: "RarePick 프로젝트 시연 영상",
        caption: "RarePick 시연 영상",
      },
    ],
    videoSrc: "/videos/rarepick.mp4",
    videoGallery: ["/videos/rarepick.mp4"],
    visualType: "rarepick",
  },
  {
    slug: "google-dashboard",
    card: {
      thumbnail: "/images/projects/google-dashboard.jpg",
      kind: "solo",
      label: "MY GOOGLE",
      tagline: "개인 맞춤 대시보드",
      accent: "blue",
      shortRole: "프론트엔드",
      shortDesc: "검색·시간·날씨·할 일·뉴스·테마 설정을 한 화면에 모은 Google 스타일 개인 대시보드입니다.",
    },
    title: "맞춤형 구글 대시보드",
    englishTitle: "My Google",
    subtitle: "검색, 시간, 날씨, 할 일, 뉴스를 한 화면에 모은 개인 맞춤형 Google 스타일 대시보드",
    type: "개인 프로젝트",
    period: "2026.05 ~ 2026.06",
    members: "개인",
    role: "Frontend 개발",
    tags: ["React", "JavaScript", "Vite", "React Hooks", "localStorage", "Open-Meteo API", "Geolocation API"],
    cardTags: ["React", "JavaScript", "Vite", "Open-Meteo API"],
    summary:
      "Google 메인 화면을 모티브로, 검색을 중심에 두고 현재 시간, 날씨, 할 일, 기술 뉴스를 한 화면에서 확인하는 개인화 대시보드입니다.",
    description:
      "사용자가 자주 확인하는 정보를 카드형 레이아웃으로 나눠 한 화면에 모았습니다. 메인 색상을 직접 고르고 다크모드와 라이트모드를 바꿀 수 있으며, 선택한 테마는 새로고침 후에도 유지됩니다.",
    features: [
      "Google · Naver 검색 (Enter는 Google 검색, 결과는 새 창)",
      "1초마다 갱신되는 현재 시간·요일·날짜 카드",
      "할 일 추가·완료·삭제와 진행률 바",
      "현재 위치 기준 날씨 (온도, 체감 온도, 습도, 풍속, 시간별 예보)",
      "AI, 보안, 모바일, 스타트업, EV·로봇 카테고리별 기술 뉴스 카드 (현재 더미 데이터)",
      "사용자 메인 색상 변경",
      "다크모드 / 라이트모드 전환과 설정 저장",
    ],
    highlights: [
      "Open-Meteo API로 현재 위치의 날씨 데이터 연동",
      "선택한 색상과 모드를 localStorage에 저장해 새로고침 후에도 유지",
      "뉴스 API 키를 프론트엔드에 두지 않고 Express 서버를 거치는 프록시 구조로 설계",
      "실제 API 연결 전에도 화면을 확인할 수 있도록 더미 뉴스 데이터 구성",
    ],
    showHighlights: true,
    futureImprovements: [
      "네이버 뉴스 API 실제 연결",
      "할 일 목록 localStorage 저장",
      "날씨 지역 직접 선택",
      "모바일 반응형 UI 개선",
      "카드 순서 변경과 즐겨찾기 링크 추가",
    ],
    learnings: [
      "외부 API를 사용할 때 요청 흐름과 응답 데이터 구조를 이해하는 것이 중요하다는 점을 배웠습니다.",
      "대시보드는 정보의 우선순위와 카드 배치가 중요하다는 점을 느꼈습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/twroPzUPP3o",
        alt: "맞춤형 구글 대시보드 시연 영상 1",
        caption: "대시보드 시연 1",
      },
      {
        type: "youtube",
        src: "https://youtu.be/T_Kn-veXzvI",
        alt: "맞춤형 구글 대시보드 시연 영상 2",
        caption: "대시보드 시연 2",
      },
    ],
    videoSrc: "/videos/google_1.mp4",
    videoGallery: ["/videos/google_1.mp4", "/videos/google_2.mp4"],
    visualType: "dashboard",
    githubUrl: "https://github.com/Chae102/MyGoogle",
  },
  {
    slug: "comma-house",
    card: {
      thumbnail: "/images/projects/comma-house.jpg",
      kind: "team",
      label: "COMMA HOUSE",
      tagline: "첫 팀 프로젝트",
      accent: "green",
      shortRole: "팀장 · 프론트엔드",
      shortDesc: "숙소 검색부터 상세, 예약·결제, 마이페이지까지 이어지는 숙소 예약 웹사이트입니다. 팀장으로 역할 분담과 페이지 흐름을 맡았습니다.",
    },
    title: "쉼표하우스",
    englishTitle: "Comma House",
    subtitle: "웹프로그래밍 기초 기말 프로젝트 · 숙소 예약 웹사이트",
    type: "팀 프로젝트",
    period: "2025.05 ~ 2025.06",
    members: "5명",
    role: "팀장 / 프론트엔드 개발",
    roleDescription:
      "본 프로젝트에서 팀장으로 참여하여 전체 프로젝트 흐름을 관리하고 팀원들의 역할을 분담했습니다. 또한 프론트엔드 구현을 중심으로 주요 페이지 제작과 수정 작업을 담당했습니다. 특히 메인 페이지, 숙소 상세 페이지, 예약 및 결제 흐름, 마이페이지 일부 기능, 페이지 간 이동 구조를 구현하며 웹사이트의 전체 사용 흐름을 완성하는 데 집중했습니다.",
    roles: [
      "팀장으로서 전체 프로젝트 관리",
      "팀원 역할 분담 및 진행 상황 조율",
      "메인 페이지 설계 및 구현",
      "숙소 상세 페이지 최종 수정 및 완성",
      "예약 · 결제 페이지 수정 및 기능 보완 참여",
      "마이페이지의 쿠폰 / 예약내역 기능 구현",
      "전체 페이지 간 태그 연결 및 이동 구조 설계",
      "전체 페이지 흐름 점검 및 수정",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    summary:
      "쉼표하우스는 지친 일상 속 쉼표를 제공하는 숙소 예약 웹사이트입니다.",
    description:
      "사용자가 숙소를 검색하고, 숙소 상세 정보를 확인한 뒤 예약 및 결제 흐름까지 이동할 수 있도록 구성했습니다. HTML, CSS, JavaScript를 중심으로 웹사이트의 주요 화면을 직접 구현했으며, 숙소 예약 서비스의 기본적인 사용자 흐름을 경험할 수 있었던 팀 프로젝트입니다.",
    features: [
      "로그인 및 회원가입 페이지 제공",
      "숙소 검색 및 리스트 확인 기능",
      "숙소 상세 정보 확인",
      "예약 및 결제 페이지 구현",
      "마이페이지 기능 구현",
      "쿠폰 및 예약내역 확인 기능",
      "이벤트 페이지 제공",
      "Q&A 페이지 제공",
      "회사 소개 페이지 제공",
      "인기 여행지 및 패키지 여행 페이지 접근",
    ],
    highlights: [
      "HTML, CSS, JavaScript 중심 구현",
      "숙소 예약 서비스의 기본 사용자 흐름 설계",
      "여러 페이지 간 이동 구조 구현",
      "팀장 역할을 맡아 프로젝트 진행 관리",
    ],
    pageStructure: [
      "메인 페이지",
      "로그인 / 회원가입 페이지",
      "숙소 검색 페이지",
      "숙소 상세 페이지",
      "예약 / 결제 페이지",
      "마이페이지",
      "이벤트 페이지",
      "Q&A 페이지",
      "회사 소개 페이지",
      "인기 여행지 페이지",
      "패키지 여행 페이지",
    ],
    userFlow: [
      "main1.html 실행",
      "상단 메뉴 또는 마이페이지로 이동",
      "로그인 진행",
      "숙소 검색",
      "검색 시 제주 지역으로 이동하도록 구현",
      "숙소 선택 후 상세 페이지 확인",
      "예약 및 결제 페이지로 이동 가능",
      "메인 페이지에서 회사 소개, Q&A, 마이페이지 접근 가능",
      "인기 여행지 및 패키지 여행 페이지 접근 가능",
    ],
    limitations: [
      "프로젝트 진행 당시 백엔드와의 연동이 이루어지지 않아 실제 데이터 저장이나 예약 처리 기능에는 한계가 있었습니다.",
      "따라서 일부 기능은 실제 동작보다는 UI와 페이지 이동 흐름 중심으로 구현되었습니다.",
      "또한 검색 기능은 다양한 지역 검색이 아닌 제주 지역으로 이동하는 방식으로 제한되어 있었습니다.",
      "예약 및 결제 흐름은 실제 결제 처리 없이 화면 흐름 중심으로 구현되었습니다.",
    ],
    learnings: [
      "이번 프로젝트를 통해 HTML과 CSS를 활용한 UI 구성 능력을 향상시킬 수 있었습니다.",
      "또한 여러 페이지를 연결하며 웹사이트의 전체 흐름을 설계하는 경험을 할 수 있었습니다.",
      "숙소 예약 서비스의 사용자 흐름을 직접 설계하고 구현해볼 수 있었습니다.",
      "팀장으로 프로젝트를 진행하면서 역할 분담과 일정 조율의 중요성을 느꼈습니다.",
      "백엔드 연동이 없는 경우 실제 데이터 처리와 기능 구현에 한계가 있다는 점도 알게 되었습니다.",
      "이후 프로젝트에서는 프론트엔드와 백엔드 연동의 필요성을 더 크게 느끼게 되었습니다.",
    ],
    media: [
      {
        type: "youtube",
        src: "https://youtu.be/rp_jlRk9t2I",
        alt: "쉼표하우스 숙소 예약 웹사이트 시연 영상 1",
        caption: "쉼표하우스 시연 1",
      },
      {
        type: "youtube",
        src: "https://youtu.be/aR-elTYz-sc",
        alt: "쉼표하우스 숙소 예약 웹사이트 시연 영상 2",
        caption: "쉼표하우스 시연 2",
      },
      {
        type: "youtube",
        src: "https://youtu.be/d2GmzGZYtpM",
        alt: "쉼표하우스 숙소 예약 웹사이트 시연 영상 3",
        caption: "쉼표하우스 시연 3",
      },
    ],
    videoSrc: "/videos/comma_1.mp4",
    videoGallery: ["/videos/comma_1.mp4", "/videos/comma_2.mp4", "/videos/comma_3.mp4"],
    visualType: "house",
    githubUrl: "https://github.com/Chae102/commahouse",
  },
];
