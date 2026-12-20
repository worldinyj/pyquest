# 02. TRD — 파이 탐험대 (PyQuest)

> 기술 요구사항 및 설계 문서 | **v1.1** (게이미피케이션 경제·보상 엔진·섬·퀘스트·퍼즐·프로젝트 레슨 추가) | 기준 문서: `01_PRD.md` v1.1
> 기능 ID(FR/NFR)는 PRD와 동일하게 사용합니다.

---

## 1. 아키텍처 개요

### 1.1 원칙
- **클라이언트 중심(서버리스)**: 코드 실행·채점은 모두 브라우저에서 수행 → 서버 비용·지연·보안 부담 최소화
- **저장소 추상화**: MVP는 `localStorage`, 이후 Firebase(Auth + Firestore)로 교체 가능한 `Repository` 인터페이스
- **콘텐츠는 데이터**: 레슨은 코드가 아닌 **JSON/TS 데이터 + 스키마 검증**으로 관리
- **단순함 우선**: 라이브러리 최소화, AI Studio Build가 생성·수정하기 쉬운 구조

### 1.2 구성도
```
┌────────────────────────── Browser (Desktop) ──────────────────────────┐
│  React UI (Vite)                                                      │
│  ├─ Pages: Onboarding / Home / Roadmap / Lesson / Settings / Parent   │
│  ├─ State: Zustand (progress, ui, session)                            │
│  ├─ Editor: CodeMirror 6 (python)                                     │
│  ├─ Grader: 규칙 기반 채점 모듈                                        │
│  └─ Repository ──► LocalStorageRepo (MVP) / FirebaseRepo (P1)          │
│                                                                       │
│  Web Worker ── Pyodide (Python 3.12 WASM)  ◄── 코드 실행·타임아웃      │
└───────────────┬───────────────────────────────────────────────────────┘
                │ (선택, P1/P2)
        Firebase Auth/Firestore        Gemini API (AI 튜터, P2)
```

---

## 2. 기술 스택

| 영역 | 선택 | 사유 |
|---|---|---|
| 빌드 환경 | Google AI Studio Build | 프롬프트 기반 생성·미리보기·배포 일체화 |
| 프레임워크 | React 18 + TypeScript + Vite | AI Studio Build 기본 환경, 타입 안정성 |
| 스타일 | Tailwind CSS + CSS 변수(디자인 토큰) | `03_UXUI` 토큰과 1:1 대응 |
| 상태관리 | Zustand | 보일러플레이트 적음, 간단 |
| 라우팅 | React Router (HashRouter) | 정적 호스팅·새로고침 안전 |
| 에디터 | CodeMirror 6 (`@codemirror/lang-python`) | Monaco 대비 가볍고 폰트·테마 제어 쉬움 |
| Python 실행 | Pyodide (버전 고정, Web Worker) | 설치 불필요, 안전한 샌드박스 |
| 애니메이션 | Motion(Framer Motion), canvas-confetti | 마이크로 인터랙션·보상 연출 |
| 드래그앤드롭 | @dnd-kit/core (+ 탭 선택 대체 입력) | 코드 퍼즐, 소품 배치 (접근성 대안 포함) |
| 사운드 | Web Audio/HTMLAudio 소형 효과음(≤ 20KB씩) | 코인·상자·퍼즐 피드백, 설정으로 끄기 |
| 아이콘 | lucide-react | 일관된 라인 아이콘 |
| 검증 | Zod | 레슨 JSON 스키마 검증 |
| 테스트 | Vitest + (콘텐츠 검증 스크립트) | 레슨 자동 검증(NFR-08) |
| 백엔드(P1) | Firebase Auth(익명→구글) + Firestore | 서버 코드 없이 저장·동기화 |
| AI(P2) | Gemini API | 힌트 도우미 (서버 측 키 보호 필수) |
| 배포 | AI Studio → Cloud Run 배포 또는 Firebase Hosting | 정적 SPA 배포 |

> ⚠️ 버전은 AI Studio 환경 기준으로 **고정(pin)** 하고, Pyodide CDN 접근 불가 시 대체 경로(§12 위험)를 사용합니다.

---

## 3. 프로젝트 구조

```
/src
  /app            # 라우터, 레이아웃, 전역 Provider
  /pages          # OnboardingPage, HomePage, RoadmapPage, LessonPage, SettingsPage, ParentPage
  /features
    /lesson       # LessonLayout, ExplainPane, ExamplePane, PracticePane, ResultPane, ActionBar
    /editor       # CodeEditor (CodeMirror 래퍼)
    /runner       # pyRunner.ts, pyodide.worker.ts, errorTranslator.ts
    /grader       # grader.ts, rules.ts
    /progress     # progressStore.ts, rewards.ts, streak.ts
    /roadmap      # RoadmapGrid
    /game         # wallet, rewardEngine, chests, quests, island(IslandScene), shop, pets, calendar, rewardSequence
    /puzzle       # PuzzleBoard, parsonsGrader
    /project      # ProjectLesson, RemixSlots, Showcase
  /data
    /curriculum   # chapter-01.ts ... chapter-12.ts, index.ts (lazy import)
    /badges.ts
    /economy.ts      # 보상표·가격표·확률표·감쇠 (튜닝은 이 파일 한 곳)
    /shop.ts         # 소품/세트 데이터
    /pets.ts         # 펫 12종 + 전설
    /quests.ts       # 퀘스트 템플릿 풀
    /regions.ts      # 12 지역(세계관) 데이터
    /errorMessages.ko.ts
  /repo           # Repository.ts, LocalStorageRepo.ts, FirebaseRepo.ts(P1)
  /ui             # Button, Card, Pane, Badge, ProgressBar, Toast, Modal (디자인 시스템)
  /styles         # tokens.css, globals.css
  /lib            # schema.ts(Zod), utils.ts, date.ts
/tests            # content.validate.test.ts
```

---

## 4. 데이터 모델

### 4.1 레슨 스키마 (콘텐츠)
```ts
type LessonType = 'learn' | 'review' | 'puzzle' | 'project' | 'graduation';

interface Lesson {
  id: string;               // "d001"
  day: number;              // 1..365
  chapter: number;          // 1..12
  week: number;             // 1..52
  type: LessonType;
  title: string;            // "화면에 글자 보여주기"
  goal: string;             // "print로 글자를 출력할 수 있어요"
  explain: {                // 설명 영역
    blocks: Array<
      | { kind: 'text'; body: string }          // 최대 3문장
      | { kind: 'analogy'; emoji: string; body: string }
      | { kind: 'tip'; body: string }
    >;
  };
  example: {                // 예시 영역
    code: string;           // 5줄 이하 권장
    expectedOutput: string;
    notes?: Array<{ line: number; text: string }>;
  };
  practice: {               // 실습 영역
    instruction: string;
    starterCode: string;    // 빈칸/수정/백지
    missions: Array<{ id: string; label: string }>;
    checks: Check[];        // 아래 4.2
    hints: [string, string, string];
    solution: string;
    stdinSample?: string[]; // input() 사용 시 기본 입력값
  };
  reward?: { badgeId?: string; chestTier?: ChestTier };
  puzzle?: {                // type === 'puzzle' (FR-24)
    goal: string;
    blocks: Array<{ id: string; code: string; indent: number; kind: 'print'|'var'|'if'|'loop'|'func'|'other' }>;
    solutionOrder: string[];            // block id 순서 (정답)
    altOrders?: string[][];             // 허용되는 다른 정답 순서
    distractors?: string[];             // 섞인 오답 블록 id
    expectedOutput: string;
  };
  project?: {               // type === 'project' (FR-11)
    level: 'remix' | 'extend' | 'create';        // 🌱🌿🌳
    baseCode: string;
    remixSlots: Array<{ line: number; label: string; options?: string[] }>;
    showcase: { kind: 'text' | 'canvas'; title: string };
    isBoss?: boolean;                   // 챕터 보스 프로젝트
  };
}
```

### 4.2 채점 규칙 (Check)
```ts
type Check =
  | { missionId: string; type: 'stdoutEquals'; expected: string; trim?: boolean }
  | { missionId: string; type: 'stdoutIncludes'; text: string }
  | { missionId: string; type: 'stdoutRegex'; pattern: string }
  | { missionId: string; type: 'codeIncludes'; pattern: string; message?: string }   // 예: "print\\("
  | { missionId: string; type: 'pyAssert'; code: string };  // 사용자 코드 실행 후 숨은 파이썬 테스트
```
- 각 `missionId`는 `practice.missions[].id`와 반드시 매핑
- `pyAssert`는 사용자 코드가 정의한 함수·변수를 검사 (예: `assert add(2,3)==5`)

### 4.3 진행 데이터 (저장)
```ts
interface UserProfile { nickname: string; avatarColor: string; createdAt: string; }

interface Progress {
  currentDay: number;                         // 다음 학습할 Day
  completed: Record<string, {                 // key: lesson id
    stars: 1 | 2 | 3;
    hintsUsed: number;
    completedAt: string;                      // ISO
    durationSec: number;
  }>;
  drafts: Record<string, string>;             // lesson id → 임시 코드
  streak: { count: number; lastDate: string; shieldUsedWeek?: string };
  totalStars: number;
  badges: string[];
  gallery: Array<{ lessonId: string; code: string; savedAt: string }>;  // 프로젝트 데이
  settings: { fontScale: 0 | 1 | 2; theme: 'light' | 'dark'; sound: boolean };
  game: GameState;                              // §4.6
}
```

### 4.4 Repository 인터페이스
```ts
interface Repository {
  loadProfile(): Promise<UserProfile | null>;
  saveProfile(p: UserProfile): Promise<void>;
  loadProgress(): Promise<Progress>;
  saveProgress(p: Progress): Promise<void>;     // debounce 500ms
  exportAll(): Promise<string>;                 // JSON (FR-16)
  importAll(json: string): Promise<void>;
}
```
- `LocalStorageRepo`: 키 `pyquest:v1:profile`, `pyquest:v1:progress` (버전 접두사로 마이그레이션 대비)
- `FirebaseRepo`(P1): `users/{uid}` 문서에 `profile`, `progress` 저장

### 4.5 Firestore 구조 & 보안 규칙 (P1)
```
users/{uid}
  ├─ profile: { nickname, avatarColor, createdAt }
  ├─ progress: { ...Progress }
  └─ parentLink?: { code, enabled }     // 보호자 읽기 전용 코드
```
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
- 인증: **익명 로그인 기본** → 구글 로그인 연결(`linkWithPopup`)로 기록 유지(FR-17)
- 수집 항목: 닉네임·진도만. 이메일은 보호자가 구글 연동 시에만 Firebase Auth에 존재

### 4.6 게임 상태 & 경제 규칙 (FR-18~25)

```ts
type ChestTier = 'daily' | 'weekly' | 'chapter' | 'welcome';

interface GameState {
  wallet: { coins: number; gems: number; xp: number; level: number; petSnacks: number };
  inventory: Record<string, number>;                  // itemId → 보유 수 (미배치)
  island: { name: string; slots: Record<string, string | null>; unlockedSlots: number; theme: string };
  pets: Record<string, { hearts: number; placed: boolean; hatchedAt: string }>;
  eggs: number;
  chests: Array<{ id: string; tier: ChestTier; earnedAt: string }>;   // 미개봉
  chestPity: { eggMiss: number; rareMiss: number };
  quests: { date: string; daily: QuestState[]; weekKey: string; weekly: QuestState[] };
  calendar: { claimed: number; lastClaimDate: string };               // 7일 달력, 놓쳐도 이어받기
  regions: string[];                                                   // 해금된 지역 id
  dailyLedger: { date: string; lessonsCompleted: number; chestsEarned: number };
  seed: number;                                                        // 상자 RNG 시드
}
interface QuestState { id: string; progress: number; goal: number; claimed: boolean }
```

**경제 상수 (`data/economy.ts`, 초기값 — 튜닝 대상)**
```ts
export const ECONOMY = {
  lessonCoins: { 1: 20, 2: 25, 3: 30 },          // ★ 수 기준, 첫 완료만
  replayCoins: 5,
  firstLessonBonus: 30,                           // Day 1 첫 구매 보장
  xp: { lesson: 10, puzzle: 8, project: 15, combo: 2 },
  puzzleCoins: { base: 15, perStar: 5 },          // 15~30
  projectCoins: 40, projectSaveBonus: 10,
  questCoins: 10,                                 // 일일 퀘스트 각각
  dailyDecay: [1, 0.5, 0.2],                      // 그날 n번째 레슨 보상 배율 (3번째 이후 0.2)
  maxChestsPerDay: 2,
  levelXp: (n: number) => 40 * n,                 // n→n+1 레벨 필요 XP
  slots: (level: number) => Math.min(24, 6 + 2 * (level - 1)),
  eggPrice: 200,
  chapterGems: 5,
} as const;
```

**가격 가이드 (`data/shop.ts`)**: 소품(작은 것) 30~80 · 중형 150 · 대형 400 · 지역 세트 600 · 펫 알 200.
**수입/지출 설계 목표**: 일 평균 수입 약 55~70🪙, 상점 총액 약 15,000🪙(= 1년에 걸쳐 모으는 규모), 첫 구매 Day 1, 첫 레어 소품 Day 5~7, 첫 대형 소품 약 Day 14, 무료 펫 알 1개 Day 3 지급.

**희귀도**: C(커먼) / R(레어) / E(에픽) / L(레전드). 소품·펫 공통.

**상자 확률표 (무료, 가변 보상)**
| 상자 | 획득 경로 | 내용 (가중치) |
|---|---|---|
| daily 🎁 | 일일 퀘스트 3개 완료 | 코인 20~40 (60%) · 소품 (25%) · 펫 알 (10%) · 펫 간식 ×2 (5%) |
| weekly 🎁 | 주 5일 학습 | 코인 60~100 (40%) · 소품(R 이상 가능) (30%) · 펫 알 (20%) · 💎1 (10%) |
| chapter 👑 | 챕터 완료 | 고정: 소품 세트 1 + 펫 알 1 + 💎3, + 코인 보너스 |
| welcome 🎁 | 3일 이상 쉰 뒤 복귀 | 고정: 코인 50 + 소품 1 |

**천장(pity)**: daily 상자에서 6회 연속 펫 알 미획득 → 다음 상자 펫 알 보장 / weekly 3회 연속 R 이상 미획득 → R 이상 보장.
**중복 처리**: 이미 보유한 소품 → 가격의 50% 코인 환산, 이미 보유한 펫 → 펫 간식 지급(친밀도 상승용). → 낭비감 없음.

---

## 5. 라우팅 & 상태

| 경로 | 페이지 | 화면 ID(UXUI) | 관련 FR |
|---|---|---|---|
| `/#/welcome` | 온보딩 | SCR-01 | FR-01 |
| `/#/` | 홈 | SCR-02 | FR-02 |
| `/#/roadmap` | 로드맵 | SCR-03 | FR-12 |
| `/#/lesson/:day` | 레슨(4분할) | SCR-04 | FR-03~07, 09 |
| `/#/complete/:day` | 완료 보상 (모달/오버레이) | SCR-05 | FR-09 |
| `/#/gallery` | 내 작품 | SCR-06 | FR-11 |
| `/#/settings` | 설정 | SCR-07 | FR-15, 16 |
| `/#/island` | 파이 섬 (상점·펫·보관함 탭 포함) | SCR-09, 10, 11 | FR-19, 20 |
| `/#/quests` | 퀘스트·출석 달력 | SCR-12 | FR-21, 23 |
| `/#/lesson/:day` (type=puzzle) | 코드 퍼즐 | SCR-13 | FR-24 |
| `/#/parent` | 보호자 요약 | SCR-08 | FR-13 |

- 가드: 프로필 없으면 `/welcome` 리다이렉트, `day > currentDay`면 `/lesson/currentDay`로 이동 (순서 잠금)
- Zustand 스토어: `useProgressStore`(영구), `useLessonSession`(휘발: 현재 코드, 실행 결과, 힌트 수, 시작 시각), `useUiStore`

---

## 6. 핵심 모듈 설계

### 6.1 코드 실행기 (FR-05)
**Web Worker + Pyodide** 구성.

메시지 프로토콜:
```ts
// UI → Worker
type ToWorker =
  | { type: 'init' }
  | { type: 'run'; id: string; code: string; stdin: string[]; timeoutMs: number }
  | { type: 'runTests'; id: string; code: string; testCode: string; stdin: string[] };

// Worker → UI
type FromWorker =
  | { type: 'ready' }
  | { type: 'progress'; percent: number }
  | { type: 'result'; id: string; ok: boolean; stdout: string; stderr?: ParsedError; durationMs: number }
  | { type: 'testResult'; id: string; passed: boolean; message?: string };
```
처리 흐름:
1. 앱 시작 시 Worker 생성 → Pyodide 로드(진행률 표시)
2. `run` 수신 → stdout/stderr를 `io.StringIO`로 가로채기 → `runPython`
3. **타임아웃 5초**: UI 측 타이머가 만료되면 `worker.terminate()` 후 새 Worker 재생성 → "너무 오래 걸려서 멈췄어요. 반복이 끝나는지 확인해 볼까요?" 메시지
4. 출력 제한: 10,000자 초과 시 잘라내고 안내
5. 실행마다 **글로벌 네임스페이스 초기화**(레슨 간 오염 방지)

### 6.2 안전 실행 (NFR-06)
- 허용 import 목록: `math, random, time(sleep은 즉시 반환 또는 상한 적용), datetime, string, collections, itertools, statistics, minituttle`
- `__import__` 래핑으로 목록 외 모듈 차단 → "이 모듈은 아직 사용할 수 없어요"
- `js`, `pyodide`, `micropip`, `os`, `sys`, `subprocess`, `socket` 등은 차단
- `open`, `eval`, `exec`, `compile` 등 위험 내장 함수 제한(필요 시 레슨에서만 화이트리스트)
- 네트워크 요청 코드는 Worker 내에서 노출되지 않도록 Python→JS 브리지 비활성화

### 6.3 input() 처리 (MVP → 개선)
| 단계 | 방식 | 비고 |
|---|---|---|
| **MVP** | **미리 입력 큐(stdin queue)**: 실행 패널 상단에 "입력값" 상자(줄마다 1개). `input()` 호출 시 큐에서 순서대로 소비. 부족하면 "입력이 더 필요해요" 안내 | Worker 구조 유지, 별도 헤더(COOP/COEP) 불필요 |
| P1 | 입력창 인라인 표시(대화형) | SharedArrayBuffer/JSPI 가능 시 적용. 불가 시 MVP 유지 |

- 레슨 JSON의 `stdinSample`을 기본값으로 채워 아이의 타이핑 부담 최소화
- 입력 안내 UI는 `03_UXUI` 결과 영역 §7.4 참조

### 6.4 미니 터틀 (`minituttle`, Ch8)
- 표준 `turtle`은 브라우저 불가 → **자체 모듈** 제공 (`forward, backward, left, right, penup, pendown, color, goto, begin_fill, end_fill, circle`)
- Worker 내 Python 모듈이 **명령 리스트**를 만들어 UI로 전달 → UI가 `<canvas>`에 그림 (결과 영역에 캔버스 탭 추가)
- 채점: 명령 리스트(예: 정사각형 = `forward×4, left(90)×4`) 기준 검증

### 6.5 채점기 (FR-06)
```
runTests(lesson, code, stdin):
  result = run(code, stdin)
  for check in lesson.practice.checks:
      stdoutEquals/Includes/Regex → result.stdout 비교 (공백·개행 trim, 대소문자 옵션)
      codeIncludes → 정규식으로 코드 검사 (주석/문자열 제외 옵션)
      pyAssert → Worker에서 사용자 코드 + 테스트 코드 연속 실행
  mission별 pass/fail 집계 → 모두 pass면 completed
별 계산: hintsUsed==0 →3, 1~2 →2, 그 외/정답보기 →1
```
- 피드백 메시지: 통과 시 랜덤 칭찬 문구, 실패 시 "어디가 다른지" 한 줄(예상 출력 vs 내 출력 비교)

### 6.6 오류 번역기
`errorTranslator.ts`: Python 예외 → `{ type, line, kidMessage, tip }`
| 예외 | 아이용 메시지 (예) |
|---|---|
| SyntaxError | "글자 모양이 파이썬이 읽을 수 없는 형태예요. 따옴표나 괄호를 확인해 볼까요?" |
| IndentationError | "줄 맞춤(들여쓰기)이 달라요. 앞 칸을 확인해 보세요." |
| NameError | "`{name}`(이)라는 이름은 아직 만들지 않았어요. 철자를 확인해 볼까요?" |
| TypeError | "서로 다른 종류(숫자/글자)를 섞어서 계산했어요." |
| ZeroDivisionError | "0으로 나눌 수는 없어요." |
| IndexError | "리스트에 없는 번호를 불렀어요." |
| KeyError | "사전에 없는 열쇠를 찾았어요." |
| ValueError | "값의 모양이 맞지 않아요." |
- 줄 번호는 에디터에 **빨간 밑줄/거터 마커**로 표시

### 6.7 진행·보상 로직 (FR-08, 09)
- **레슨 완료 처리**: 채점 통과 → `completed[id]` 저장 → `currentDay = max(currentDay, day+1)` → 별·배지·연속 출석 갱신 → 완료 화면
- **연속 출석(streak)**: 날짜는 기기 로컬 날짜(자정 기준). 하루 건너뛰면 끊기지만, 주 1회 **쉬는 날 보호권**이 자동 적용
- **소프트 제한**: 같은 날 2번째 레슨부터 "오늘은 충분히 했어요! 더 해볼까요?" 확인 (강제 아님)
- **배지 판정**: `evaluateBadges(progress)` 순수 함수. 배지 정의는 `data/badges.ts`

### 6.8 AI 튜터 (FR-14, P2)
- 클라이언트에 API 키를 노출하지 않도록 **서버 측 프록시**(Cloud Run 함수/Express) 경유
- 시스템 프롬프트 요지: 초등 3~6학년 눈높이, 한국어, **정답 코드 직접 제공 금지**, 질문 1개+힌트 1개로 응답, 안전하지 않은 주제 거절
- 호출 한도: 레슨당 최대 5회, 응답 300자 이내
- 입력 필터: 개인정보(전화번호 등) 패턴 마스킹

### 6.9 보상 엔진 (FR-18, 21, 22)
순수 함수 중심 — 테스트 용이, 밸런스 튜닝 쉬움.
```ts
// features/game/rewardEngine.ts
grantReward(ctx: { lesson: Lesson; stars: 1|2|3; isFirstClear: boolean; game: GameState; now: Date }): RewardBundle
// RewardBundle = { coins, xp, gems, chests: ChestTier[], questEvents: QuestEvent[], levelUp?: number, regionUnlock?: string }
applyReward(progress: Progress, bundle: RewardBundle): Progress
openChest(game: GameState, tier: ChestTier): { game: GameState; drops: Drop[] }   // seed 기반 RNG + 천장
```
- 처리 순서: ① 채점 통과 → ② `grantReward`(첫 클리어/재도전, 별 보너스, **일일 감쇠 배율**, 콤보) → ③ 퀘스트 이벤트 반영 → ④ 상자 적립(일 상한) → ⑤ 레벨업·지역 해금 판정 → ⑥ `applyReward` 저장 → ⑦ SCR-05 연출 시퀀스
- 재화는 **학습 이벤트(레슨/퍼즐/프로젝트/퀘스트/달력)에서만** 증가. 섬·상점 화면에는 재화 증가 로직 없음(NFR-09)
- RNG는 `seed`를 갱신하는 시드형 난수 → 새로고침으로 상자 결과를 바꾸는 꼼수 방지

### 6.10 퀘스트 엔진 (FR-21)
- 이벤트 버스: `lesson.completed`, `run.success`, `hint.used`, `error.fixed`, `puzzle.completed`, `project.saved`, `pet.petted`
- 일일 퀘스트 3개: `quests.ts` 풀에서 날짜 시드로 생성(난이도 쉬움 1 · 보통 1 · 선택 1)
  - 예: "오늘 레슨 완료", "힌트 없이 통과", "예시 코드를 바꿔서 3번 실행", "오류를 만나고 스스로 고치기", "코드 퍼즐 1개", "펫 쓰다듬기"
- 주간 퀘스트: "5일 학습", "프로젝트 1개 저장", "★ 12개 모으기"
- 날짜 변경 시(로컬 자정) 일일 퀘스트 재생성, 주 키(`YYYY-Www`)로 주간 재생성. 모든 퀘스트는 **오늘 안 해도 불이익 없음**(이월·삭제만)

### 6.11 파이 섬 (FR-19, 20, 25)
- 렌더링: **SVG/CSS 레이어 장면 + 슬롯 방식**(자유 드래그 대신 정해진 슬롯). 아이템은 인라인 SVG + 이모지 조합(외부 이미지 의존 없음)
- 배치: 보관함 아이템 선택 → 빈 슬롯 하이라이트 → 탭하여 배치(뿅 애니메이션). 이동/회수 가능. (P1: 드래그 지원)
- 슬롯 수 `ECONOMY.slots(level)`, 지역 해금 시 `island.theme` 오버레이(배경 요소 추가)
- 펫: 섬 위를 천천히 걷는 idle 애니메이션, 친밀도 하트 1~5(간식으로 상승), **나쁜 상태(배고픔·병·사라짐) 없음**
- 섬 사진 저장: `<svg>` → canvas → PNG 다운로드

### 6.12 코드 퍼즐 (FR-24)
- Parsons 문제: 섞인 코드 블록을 순서·들여쓰기에 맞춰 조립. 입력은 드래그앤드롭 **및** "블록 탭 → 위치 탭" 대체 방식
- 채점: ① 블록 순서가 `solutionOrder`/`altOrders`와 일치 → ② 조립 코드를 Pyodide로 실행해 `expectedOutput` 확인(두 단계 모두 통과)
- 오답 힌트: 어느 블록이 틀렸는지 직접 알려주지 않고 "위에서 N번째 줄을 다시 볼까요?" 형태
- 레이아웃은 SCR-13(4분할 유지, ③ 영역이 퍼즐 보드)

### 6.13 프로젝트 레슨 (FR-11)
- 완료 조건(관대): `run.ok && !equalsIgnoringWhitespace(code, baseCode)` (실행 성공 + 원본 대비 변경 ≥ 1곳)
- `remixSlots`는 에디터에서 하이라이트(바꿀 곳 표시)하고, `options`가 있으면 칩으로 선택 가능(타이핑 부담 최소화)
- 완료 시 `gallery` 저장 제안(출력 텍스트/캔버스 썸네일 포함), 보스 프로젝트는 `chapter` 상자 지급
- 보상: ECONOMY.projectCoins, 갤러리 저장 보너스

### 6.14 보상 연출 시퀀스
`rewardSequence.ts`가 SCR-05의 단계를 큐로 관리: 별 → 코인 카운트업(상단 카운터로 날아감) → 퀘스트 진행 → 상자 열기 → 레벨업/지역 해금 → 다음 보상 게이지 + 내일 미리보기.
총 ≤ 6초, **건너뛰기 즉시 최종 상태로 이동**(결과는 이미 저장 완료 상태). `prefers-reduced-motion` 시 페이드 위주로 단순화.

### 6.15 건강한 사용 로직 (NFR-09)
- `dailyLedger`로 오늘 완료 레슨 수 추적 → 보상 감쇠 배율과 소프트 종료 화면 트리거
- 섬/상점 체류 타이머(화면 활성 시간) 5분 초과 시 토스트 1회(차단 없음)
- 복귀 판정: 마지막 학습일 대비 3일 이상 → `welcome` 상자 지급(죄책감 문구 금지, 카피는 `03_UXUI` §7.2)
- 모든 재화 소비는 즉시 반영 + 5초 **되돌리기(Undo)** 제공(실수 구매 방지)

---

## 7. 콘텐츠 파이프라인

1. **템플릿**: 챕터별 JSON/TS 파일 (`chapter-01.ts` …) — 52주 계획표 기반
2. **초안 생성**: Gemini로 레슨 초안(JSON) 생성 → 사람이 검수(초등 어휘·길이)
3. **자동 검증(CI/로컬)** — `content.validate.test.ts`
   - Zod 스키마 통과
   - `example.code`를 실제 Pyodide로 실행 → `expectedOutput` 일치
   - `practice.solution`을 채점기로 통과(모든 mission 충족)
   - `starterCode`는 **채점 불통과**여야 함 (이미 정답이면 오류)
   - 설명 문장 수·코드 줄 수 한도 검사
4. **로딩**: 챕터별 동적 `import()` (지연 로딩) → 초기 번들 최소화
5. **프로젝트·퍼즐 검증**: 프로젝트는 `baseCode`가 오류 없이 실행되고 `remixSlots` 줄 번호가 유효해야 함. 퍼즐은 `solutionOrder`로 조립한 코드가 `expectedOutput`을 출력하고, 섞인 초기 상태는 불통과여야 함
6. **게임 데이터 검증**: 소품/펫 ID 중복 없음, 가격·희귀도 범위, 지역·펫 12종 매핑 누락 없음

---

## 8. 성능·접근성 구현 기준
- 초기 번들 < 300KB(gzip, Pyodide 제외), Pyodide는 Worker에서 비동기 로드 + 브라우저 캐시
- 폰트: 본문 Pretendard(대체: Noto Sans KR), 코드 JetBrains Mono(대체: D2Coding, monospace) — `font-display: swap`
- 키보드: `Ctrl/⌘+Enter` 실행, `Ctrl/⌘+Shift+Enter` 제출, `Esc` 힌트 닫기
- 포커스 링 항상 표시, 색상만으로 상태 전달 금지(아이콘+텍스트 병기)
- `prefers-reduced-motion` 지원 (컨페티·애니메이션 축소)
- 화면 크기 대응: ≥1280 4분할 / 1024~1279 비율 축소 / <1024 탭 모드(보조)

---

## 9. 보안·개인정보
- 수집 최소화: 닉네임·진도·코드 임시저장만. 광고·분석 도구 미사용(필요 시 개인 식별 없는 집계만)
- 보호자 화면: 읽기 전용 코드(6자리) 방식, 코드 재발급 가능
- 14세 미만 아동 이용 서비스임을 고려해 **보호자 연동 로그인은 보호자 구글 계정**으로 진행하고, 개인정보처리방침·보호자 동의 문구를 설정 화면에 게시(정식 배포 전 법률 검토 권장)
- 사용자 코드는 Worker 내에서만 실행, DOM·네트워크 접근 불가
- 게임 상태는 개인 학습 앱 특성상 클라이언트 신뢰(순위·경쟁·결제 없음 → 조작 이득 없음). Firebase 도입(P1) 후에도 소셜 랭킹은 만들지 않음
- AI 튜터 사용 시 입력 내용 서버 저장 안 함(로그 최소화)

---

## 10. 배포·환경
| 항목 | 내용 |
|---|---|
| 개발 | AI Studio Build에서 생성·미리보기 → GitHub 연동(선택)으로 형상 관리 |
| 환경변수 | `GEMINI_API_KEY`(서버 측만), Firebase 설정(P1) |
| 배포 | AI Studio 내 Cloud Run 배포 또는 Firebase Hosting |
| 버전 | 시맨틱 버전(`1.0.0`), 저장 데이터 스키마 `v1` → 변경 시 마이그레이션 함수 |
| 모니터링 | 클라이언트 오류는 콘솔 + (선택) 개인정보 없는 오류 카운트 |

---

## 11. 테스트 전략
| 레벨 | 대상 | 방법 |
|---|---|---|
| 단위 | grader, streak, badges, errorTranslator | Vitest |
| 콘텐츠 | 모든 레슨 | 자동 검증 스크립트(§7) |
| 통합 | 레슨 흐름(실행→채점→저장→보상) | 수동 시나리오 + 가능 시 Playwright |
| 사용성 | 초등학생 3~5명 관찰 | 10분 레슨 1회 완주 여부, 막히는 지점 기록 |
| 회귀 | 새 챕터 추가 시 | 콘텐츠 검증 전체 재실행 |
| 경제 | rewardEngine, openChest(확률·천장), 일일 감쇠 | Vitest + **365일 시뮬레이션 스크립트**(하루 1레슨·퀘스트 완료 가정 시 코인 수입/구매 곡선 출력) |
| 건강한 사용 | 감쇠·상자 상한·소프트 종료·복귀 상자 | 단위 테스트 + 수동 시나리오 |

수용 기준(MVP): NFR-01~06 충족 + Ch1~2(56일) 콘텐츠 검증 100% 통과 + 사용성 테스트 완주율 ≥ 80%.

---

## 12. 기술 위험과 대응
| 위험 | 대응 |
|---|---|
| AI Studio 미리보기 환경에서 Pyodide CDN/Worker 제한 | Worker를 Blob/모듈 방식으로 생성, 안 되면 메인 스레드 실행 + `setTimeout` 기반 중단(제한적)으로 폴백, 배포 환경에서 최종 검증 |
| 무한 루프로 Worker 정지 | 타임아웃 후 `terminate` → 재생성(재로딩 시간은 캐시로 단축) |
| `input()` 동기 제약 | §6.3 단계적 접근 |
| 365개 콘텐츠 품질 편차 | §7 자동 검증 + 콘텐츠 작성 규칙(PRD §4.3) |
| 경제 밸런스 | 상수는 `economy.ts` 단일 파일, 시뮬레이션 스크립트로 사전 점검, 출시 후 조정 |
| 보상 연출로 인한 성능 저하 | 연출 큐 + 건너뛰기, 저사양에서 confetti 입자 수 감소, reduced-motion 대응 |
| 상태 크기 증가로 저장 지연 | 게임 상태는 가볍게 유지(ID 참조), debounce 저장 유지 |
| localStorage 삭제로 진행 손실 | 내보내기/가져오기(FR-16), P1 Firebase 동기화 |
| Gemini 키 노출 | 서버 프록시 필수, 클라이언트 번들에 키 금지 |

---

## 13. 요구사항 ↔ 기술 추적표
| FR/NFR | 핵심 구현 | 모듈 |
|---|---|---|
| FR-01 | 프로필 저장, 가드 | `OnboardingPage`, `Repository` |
| FR-02, 12 | 홈·로드맵 계산 | `HomePage`, `RoadmapGrid`, `progressStore` |
| FR-03 | 4분할 레이아웃 | `LessonLayout` + 4 Pane |
| FR-04 | CodeMirror 래퍼 | `CodeEditor` |
| FR-05, NFR-02, 06 | Worker+Pyodide, 타임아웃, 화이트리스트 | `pyRunner`, `pyodide.worker` |
| FR-06, 07 | 규칙 채점, 힌트 상태 | `grader`, `useLessonSession` |
| FR-08, 09 | 진행·보상 로직 | `progressStore`, `rewards`, `streak` |
| FR-10, 11 | 리뷰/프로젝트 유형 렌더러 | `ReviewLesson`, `ProjectLesson`, `gallery` |
| FR-13, 17 | 보호자 코드, Firebase | `ParentPage`, `FirebaseRepo` |
| FR-14 | 서버 프록시+Gemini | `/server/tutor` (P2) |
| FR-15, 16 | 설정, export/import | `SettingsPage`, `Repository` |
| NFR-08 | 콘텐츠 검증 | `tests/content.validate.test.ts` |
| FR-11 | 프로젝트 레슨 | `ProjectLesson`, `RemixSlots`, `gallery` |
| FR-18 | 재화·XP·레벨 | `wallet`, `rewardEngine`, `economy.ts` |
| FR-19 | 파이 섬·상점 | `IslandScene`, `shop.ts`, 보관함 |
| FR-20 | 펫 | `pets.ts`, 알 부화, 친밀도 |
| FR-21 | 퀘스트 | `quests.ts`, 이벤트 버스 |
| FR-22 | 보물상자 | `openChest`, 천장, 시드 RNG |
| FR-23 | 출석 달력·복귀 | `calendar`, welcome 상자 |
| FR-24 | 코드 퍼즐 | `PuzzleBoard`, `parsonsGrader` |
| FR-25 | 세계관·지역 | `regions.ts`, 지역 해금 |
| NFR-09, 10 | 건강한 사용·연출 | §6.14, §6.15, `rewardSequence` |