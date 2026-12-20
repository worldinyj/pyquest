import type { MascotState } from '@/ui';

export type TourId = 'home' | 'lesson';

export type TourPlacement = 'top' | 'bottom' | 'left' | 'right' | 'center';

export type LessonTourMobileTab = 'explain' | 'example' | 'practice' | 'result';

export interface TourStep {
  id: string;
  /** Short section label displayed in the guide card header */
  category: string;
  /** CSS selector (usually `[data-tour="..."]`) to spotlight. Omit for centered intro card. */
  target?: string;
  title: string;
  body: string;
  tip?: string;
  placement?: TourPlacement;
  mascotState?: MascotState;
  /** On narrow lesson screens (<1024px), automatically switch to this tab before measuring. */
  mobileTab?: LessonTourMobileTab;
}

export const HOME_TOUR_STEPS: readonly TourStep[] = [
  {
    id: 'home-welcome',
    category: '시작하기',
    title: '파이 탐험대에 온 걸 환영해요! 🧭',
    body: '파이 탐험대는 매일 10분씩 365일 동안 파이썬을 놀이처럼 익히는 코딩 탐험 앱이에요. 화면의 모든 기능을 파이와 함께 하나씩 둘러볼까요?',
    tip: '키보드 방향키(←/→)로도 이동할 수 있고, 언제든 건너뛸 수 있어요.',
    placement: 'center',
    mascotState: 'cheer',
  },
  {
    id: 'home-today-lesson',
    category: '오늘의 학습',
    target: '[data-tour="home-today-lesson"]',
    title: '1. 오늘의 레슨 카드',
    body: '매일 접속하면 가장 먼저 보는 카드예요! [시작하기] 버튼만 누르면 오늘 배울 Day 레슨이 바로 열리고, 약 10분이면 완주할 수 있어요.',
    tip: '하루 레슨을 끝낸 뒤에도 원하면 [하나 더 해볼까요?]로 이어서 탐험할 수 있어요.',
    placement: 'bottom',
    mascotState: 'cheer',
  },
  {
    id: 'home-island',
    category: '보상 & 꾸미기',
    target: '[data-tour="home-island"]',
    title: '2. 나만의 파이 섬 미리보기',
    body: '레슨을 완료할 때마다 코인과 경험치(XP)가 쌓여요. 상점에서 나무·집·탈것 소품을 사고 코드 펫을 부화시켜 나만의 섬을 멋지게 꾸며 보세요!',
    tip: '섬 레벨이 오르면 소품을 놓을 수 있는 칸이 점점 늘어나요.',
    placement: 'left',
    mascotState: 'idle',
  },
  {
    id: 'home-quests',
    category: '보상 & 꾸미기',
    target: '[data-tour="home-quests"]',
    title: '3. 오늘의 퀘스트 & 보물상자',
    body: '매일 바뀌는 3가지 작은 목표예요. 퀘스트를 모두 채우면 일일 보물상자가 도착하고, 보석·펫 간식·희귀 소품을 얻을 수 있어요!',
    placement: 'top',
    mascotState: 'cheer',
  },
  {
    id: 'home-next-reward',
    category: '보상 & 꾸미기',
    target: '[data-tour="home-next-reward"]',
    title: '4. 다음 보상 게이지 & 내일 미리보기',
    body: '다음 섬 레벨업이나 보물상자까지 얼마나 남았는지 한눈에 보여줘요. 내일 열릴 새 지역과 보상도 미리 확인할 수 있어요.',
    placement: 'top',
    mascotState: 'think',
  },
  {
    id: 'home-streak',
    category: '꾸준한 습관',
    target: '[data-tour="home-streak"]',
    title: '5. 연속 출석 불꽃 & 쉬는 날 보호권',
    body: '매일 레슨을 완료하면 불꽃이 하루씩 커져요! 바쁜 날 하루 쉬더라도 일주일에 한 번은 🛡️ 보호권이 연속 출석을 자동으로 지켜줘요.',
    placement: 'top',
    mascotState: 'cheer',
  },
  {
    id: 'home-weekly',
    category: '꾸준한 습관',
    target: '[data-tour="home-weekly"]',
    title: '6. 이번 주 7일 학습 리듬',
    body: '매주 [📘 학습 5일 → 🔁 복습 1일 → 🎮 놀이 프로젝트 1일] 리듬으로 진행돼요. 완료한 날짜 버튼을 누르면 언제든 다시 복습할 수 있어요.',
    placement: 'top',
    mascotState: 'idle',
  },
  {
    id: 'home-chapter',
    category: '365일 여정',
    target: '[data-tour="home-chapter"]',
    title: '7. 챕터 진행률과 탐험 지역',
    body: '총 12개 챕터(인사의 숲부터 졸업의 성까지) 중 지금 어느 지역을 탐험하고 있는지 보여줘요. 챕터를 끝내면 새 섬 테마도 열려요!',
    placement: 'top',
    mascotState: 'idle',
  },
  {
    id: 'home-badges',
    category: '365일 여정',
    target: '[data-tour="home-badges"]',
    title: '8. 모은 별(★)과 탐험 배지',
    body: '힌트 없이 스스로 해내면 별 ★3개를 받아요! 첫 레슨, 첫 작품, 연속 출석 등 특별한 순간마다 멋진 기념 배지가 차곡차곡 모여요.',
    placement: 'top',
    mascotState: 'cheer',
  },
  {
    id: 'home-calendar',
    category: '꾸준한 습관',
    target: '[data-tour="home-calendar"]',
    title: '9. 7일 출석 선물 달력',
    body: '접속해서 오늘 칸을 누르면 코인·간식·보물상자 선물을 받아요. 중간에 하루 쉬어도 처음부터 초기화되지 않고 이어서 받을 수 있어요!',
    placement: 'top',
    mascotState: 'cheer',
  },
  {
    id: 'home-nav-roadmap',
    category: '전체 메뉴 안내',
    target: '[data-tour="nav-roadmap"]',
    title: '10. [로드맵] — 365일 전체 지도',
    body: 'Day 1부터 Day 365까지 12개 챕터 전체 커리큘럼을 지도처럼 한눈에 보고, 내가 끝낸 레슨을 골라 다시 풀어볼 수 있어요.',
    placement: 'right',
    mascotState: 'idle',
  },
  {
    id: 'home-nav-puzzles',
    category: '전체 메뉴 안내',
    target: '[data-tour="nav-puzzles"]',
    title: '11. [퍼즐] — 코드 퍼즐 놀이터',
    body: '타자가 아직 낯설어도 걱정 마세요! 코드 블록을 순서대로 끌어다 조립하면서 파이썬 문법 감각을 재미있게 키울 수 있어요.',
    placement: 'right',
    mascotState: 'think',
  },
  {
    id: 'home-nav-friends',
    category: '전체 메뉴 안내',
    target: '[data-tour="nav-friends"]',
    title: '12. [친구] — 친구 광장 & 칭찬 모임',
    body: '6자리 초대 코드로 친한 친구끼리만 모임을 만들 수 있어요. 등수 경쟁 없이 서로의 진도를 보고 좋아요 스티커와 칭찬 댓글로 응원해요!',
    placement: 'right',
    mascotState: 'cheer',
  },
  {
    id: 'home-nav-gallery',
    category: '전체 메뉴 안내',
    target: '[data-tour="nav-gallery"]',
    title: '13. [내 작품] — 나만의 파이썬 갤러리',
    body: '놀이(프로젝트) 데이에 직접 꾸민 코드와 미니 터틀 그림을 저장해 두고, 언제든 다시 실행하거나 친구·가족에게 자랑할 수 있어요.',
    placement: 'right',
    mascotState: 'cheer',
  },
  {
    id: 'home-nav-settings',
    category: '전체 메뉴 안내',
    target: '[data-tour="nav-settings"]',
    title: '14. [설정] — 클라우드 동기화 · 보호자 요약',
    body: 'Google 계정을 연동해 다른 기기에서도 진도를 이어가고, 보호자 열람 코드·글자 크기·다크 모드·효과음을 내 마음에 맞게 바꿀 수 있어요.',
    placement: 'right',
    mascotState: 'idle',
  },
  {
    id: 'home-top-wallet',
    category: '상단 도구',
    target: '[data-tour="top-wallet"]',
    title: '15. 상단 탐험 주머니 & 가이드 다시 보기',
    body: '여기에서 내 코인·보석·섬 레벨을 언제든 확인할 수 있고, 왼쪽의 [가이드(?)] 버튼이나 설정에서 이 안내 투어를 다시 열 수 있어요. 이제 첫 모험을 떠나 볼까요?',
    tip: '준비됐다면 [시작할게요!]를 눌러 오늘의 레슨으로 출발해 보세요!',
    placement: 'bottom',
    mascotState: 'cheer',
  },
] as const;

export const LESSON_TOUR_STEPS: readonly TourStep[] = [
  {
    id: 'lesson-welcome',
    category: '레슨 화면 소개',
    title: '파이썬 실습실에 오신 걸 환영해요! 💻',
    body: '레슨 화면은 [① 설명 읽기 → ② 예시 보기 → ③ 직접 해보기 → ④ 결과 확인] 4단계로 구성되어 있어요. 버튼 하나하나를 천천히 살펴볼까요?',
    tip: '어려워 보여도 순서대로 따라 하면 10분 만에 끝낼 수 있어요.',
    placement: 'center',
    mascotState: 'cheer',
  },
  {
    id: 'lesson-header-steps',
    category: '상단 안내바',
    target: '[data-tour="lesson-header-steps"]',
    title: '1. 4단계 진행 표시줄',
    body: '지금 내가 읽기·보기·해보기·확인 중 어느 단계에 있는지 실시간으로 보여줘요. 왼쪽 [홈] 버튼을 누르면 언제든 홈으로 돌아갈 수 있어요.',
    placement: 'bottom',
    mascotState: 'idle',
  },
  {
    id: 'lesson-timer',
    category: '상단 안내바',
    target: '[data-tour="lesson-timer"]',
    title: '2. 부담 없는 참고 타이머',
    body: '오늘 몇 분째 탐험 중인지 부드럽게 알려 주는 참고용 시계예요. 제한 시간이 아니니 서두르지 말고 내 속도로 천천히 풀어 보세요!',
    tip: '설정에서 하루 안내 기준을 10분 또는 20분으로 바꿀 수 있어요.',
    placement: 'bottom',
    mascotState: 'idle',
  },
  {
    id: 'lesson-explain',
    category: '4분할 학습실',
    target: '[data-tour="lesson-explain"]',
    title: '3. ① 설명 패널 — 개념을 쉬운 비유로',
    body: '오늘 배울 핵심 목표와 생활 속 쉬운 비유, 꼭 기억할 꿀팁이 짧고 읽기 편하게 정리되어 있어요.',
    placement: 'right',
    mascotState: 'idle',
    mobileTab: 'explain',
  },
  {
    id: 'lesson-example',
    category: '4분할 학습실',
    target: '[data-tour="lesson-example"]',
    title: '4. ② 예시 패널 — 먼저 실행해 보기',
    body: '완성된 예시 코드를 보고 [예시 실행]을 눌러 결과를 미리 확인해 보세요! 줄 번호 옆 설명을 읽거나 [내 코드로 복사] 버튼으로 실습창에 옮길 수도 있어요.',
    placement: 'right',
    mascotState: 'think',
    mobileTab: 'example',
  },
  {
    id: 'lesson-practice',
    category: '4분할 학습실',
    target: '[data-tour="lesson-practice"]',
    title: '5. ③ 실습 패널 — 미션 & 코드 에디터',
    body: '위쪽 미션 체크리스트를 보면서 아래 에디터에 파이썬 코드를 직접 써 보세요. 틀려도 몇 번이든 고칠 수 있으니 마음껏 실험해 보세요!',
    placement: 'left',
    mascotState: 'idle',
    mobileTab: 'practice',
  },
  {
    id: 'lesson-result',
    category: '4분할 학습실',
    target: '[data-tour="lesson-result"]',
    title: '6. ④ 실행결과 패널 — 출력·그림·입력값',
    body: '코드를 실행한 출력 결과와 미니 터틀 그림, input() 입력값 탭이 여기에 모여 있어요. 오류가 나면 파이가 쉬운 한글로 원인을 알려줘요!',
    placement: 'left',
    mascotState: 'cheer',
    mobileTab: 'result',
  },
  {
    id: 'lesson-btn-hint',
    category: '하단 액션바',
    target: '[data-tour="lesson-btn-hint"]',
    title: '7. [💡 힌트] — 3단계 힌트 & 파이 AI 질문',
    body: '어디서 막혔는지 모르겠다면 힌트 버튼을 눌러 보세요! 방향 힌트부터 구체 힌트까지 단계별로 열어보거나, 파이에게 직접 질문할 수 있어요.',
    tip: '단축키 Alt+H로도 바로 열 수 있어요.',
    placement: 'top',
    mascotState: 'think',
  },
  {
    id: 'lesson-btn-reset',
    category: '하단 액션바',
    target: '[data-tour="lesson-btn-reset"]',
    title: '8. [↺ 다시하기] — 시작 코드로 되돌리기',
    body: '코드를 고치다가 너무 복잡해졌다면 걱정 마세요! 이 버튼을 누르면 처음 시작 코드 상태로 깔끔하게 되돌릴 수 있어요.',
    placement: 'top',
    mascotState: 'idle',
  },
  {
    id: 'lesson-btn-run',
    category: '하단 액션바',
    target: '[data-tour="lesson-btn-run"]',
    title: '9. [▶ 실행] — 내 코드 미리 테스트하기',
    body: '제출하기 전에 내 코드가 원하는 대로 출력되는지 마음껏 테스트해 보는 버튼이에요. 작성한 코드는 자동으로 임시 저장돼요.',
    tip: '단축키 Ctrl+Enter(Mac은 ⌘+Enter)로 빠르게 실행해 보세요!',
    placement: 'top',
    mascotState: 'cheer',
  },
  {
    id: 'lesson-btn-submit',
    category: '하단 액션바',
    target: '[data-tour="lesson-btn-submit"]',
    title: '10. [✔ 제출] — 미션 채점 & 보상 받기',
    body: '결과가 잘 나왔다면 [✔ 제출]을 눌러 채점해 보세요! 모든 미션을 통과하면 별(★), 코인, XP를 받고 친구 모임에도 자동으로 공유돼요.',
    placement: 'top',
    mascotState: 'cheer',
  },
  {
    id: 'lesson-btn-next',
    category: '하단 액션바',
    target: '[data-tour="lesson-btn-next"]',
    title: '11. [다음 레슨] — 다음 모험으로 이동!',
    body: '레슨을 통과하면 이 버튼이 활성화되어 바로 다음 날짜 레슨으로 이어갈 수 있어요. 상단 [가이드(?)]에서 이 안내를 언제든 다시 볼 수 있어요!',
    placement: 'top',
    mascotState: 'cheer',
  },
] as const;

export const TOUR_STEPS_MAP: Record<TourId, readonly TourStep[]> = {
  home: HOME_TOUR_STEPS,
  lesson: LESSON_TOUR_STEPS,
};
