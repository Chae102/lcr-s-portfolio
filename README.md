# 이채린 포트폴리오

풀스택 개발자 이채린의 포트폴리오 웹사이트입니다.

**배포 주소:** https://lcr-s-portfolio.vercel.app

<!-- 메인 화면 캡처를 docs/preview.png로 저장한 뒤 아래 줄의 주석을 풀어 주세요. -->
<!-- ![메인 화면](docs/preview.png) -->

## 소개

- 활동과 수상 경험, 프로젝트, 기술 스택, 연락처를 한 페이지에서 볼 수 있습니다.
- 프로젝트마다 상세 페이지(`/projects/:slug`)가 있어 기능, 문제 해결 과정, 배운 점, 시연 영상을 볼 수 있습니다.
- 콘텐츠는 `src/data`의 데이터 파일로 관리해서 컴포넌트를 고치지 않고도 내용을 추가하거나 바꿀 수 있습니다.

## 수록 프로젝트

| 프로젝트 | 구분 | 역할 | 저장소 |
|---|---|---|---|
| 빌려드립니다 | 팀 (2명) · 실서비스 운영 예정 | 백엔드, 인프라 | [dmu-loan/campus-loan](https://github.com/dmu-loan/campus-loan) |
| 오름 | 공모전 팀 (3명) | 기획, 데이터 분석, 풀스택 개발 | [oreum-welfare/oreum](https://github.com/oreum-welfare/oreum) |
| 이어가기 🏆 | 공모전 팀 (4명) · SW개발보안 경진대회 우수상 | 보안 테스트 | [Chae102/2026_Sogaeding_Ieogagi](https://github.com/Chae102/2026_Sogaeding_Ieogagi) (비공개) |
| Pebble | UMC 10기 팀 | 프론트엔드 개발 | [umc-pebble/Pebble-Frontend](https://github.com/umc-pebble/Pebble-Frontend) |
| TIREON | 공모전 팀 (3명) | 기획, QA, 버그 수정 | [TIREON1/TIREON](https://github.com/TIREON1/TIREON) |
| LED 타일 카트 배틀 아레나 | IoT 팀 (2명) | 기획, 시스템 설계, 하드웨어, 소프트웨어 통합 | [Chae102/autonomous-battle-kart](https://github.com/Chae102/autonomous-battle-kart) |
| REWIND | 개인 | 프론트엔드 개발 | [Chae102/REWIND](https://github.com/Chae102/REWIND) |
| A.R.I. (자율주행 재난 구조 로봇) | 개인 / IoT | 기획, 하드웨어, 센서 제어, 주행 알고리즘 | [Chae102/ari-rescue-robot](https://github.com/Chae102/ari-rescue-robot) |
| RarePick | 팀 아이디어톤 | 서비스 기획, 와이어프레임 | |
| 맞춤형 구글 대시보드 | 개인 | 프론트엔드 개발 | [Chae102/MyGoogle](https://github.com/Chae102/MyGoogle) |
| 쉼표하우스 | 팀 (5명) | 팀장, 프론트엔드 개발 | [Chae102/commahouse](https://github.com/Chae102/commahouse) |

## 기술 스택

- **프레임워크:** React 19, TypeScript, Vite
- **스타일과 애니메이션:** Tailwind CSS 4, Framer Motion
- **라우팅:** React Router 7
- **아이콘:** lucide-react, react-icons
- **배포:** Vercel

## 실행 방법

Node.js 20.19 이상이 필요합니다.

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 검사 후 프로덕션 빌드 (dist/)
npm run preview  # 빌드 결과 미리 보기
```

## 폴더 구조

```
src/
├── components/   화면 섹션과 UI 컴포넌트 (Hero, Projects, Contact 등)
├── data/         프로젝트, 경력, 기술 스택 콘텐츠
├── hooks/        스크롤 위치와 현재 섹션을 추적하는 훅
├── pages/        메인 페이지와 프로젝트 상세 페이지
└── utils/        동영상과 YouTube 링크 처리
public/
└── videos/       첫 화면 프로필 영상
```

## 프로젝트 추가하기

`src/data/projects.ts`의 `projects` 배열에 항목을 추가하면 목록과 상세 페이지에 함께 반영됩니다.
`githubUrl`과 `deployUrl`을 넣으면 상세 페이지에 저장소 버튼과 배포 버튼이 표시됩니다.

## 연락처

- GitHub: [Chae102](https://github.com/Chae102)
- Email: coth4498@naver.com
