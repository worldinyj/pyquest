# 05. Google AI Studio Build 단계별 개발 지시 프롬프트

> v1.1 | 저장소: https://github.com/worldinyj/pyquest (docs 폴더)
> 기준 문서: `01_PRD` · `02_TRD` · `03_UXUI` · `04_TaskList` (모두 v1.1)

---

## 0. 사용 방법

1. **한 번에 한 단계씩** 프롬프트를 넣고, 미리보기에서 **완료 기준(✅)** 을 확인한 뒤 다음 단계로 진행합니다.
2. 첫 단계(Step 0)에서 **마스터 프롬프트**를 먼저 넣습니다. 이후 단계는 마스터 규칙을 계속 따르도록 요청합니다.
3. AI Studio가 GitHub 주소를 직접 읽지 못하면(저장소가 비공개이거나 URL 접근이 제한되는 경우) **`docs/*.md` 파일을 채팅에 첨부**하거나 해당 섹션을 붙여 넣으세요. 프롬프트의 "참조" 항목은 그대로 사용할 수 있습니다.
4. 단계가 끝날 때마다 GitHub에 저장(커밋)하면 되돌리기가 쉽습니다.
5. 오류가 나면 **"다음 에러를 해결해줘 + 에러 전문"** 형태로 이어서 요청하고, 기능 추가는 새 단계로 분리합니다.

**권장 진행 순서 (04_TaskList 마일스톤 대응)**

| 프롬프트 | 내용 | 대응 작업 | 마일스톤 |
|---|---|---|---|
| Step 0 | 마스터 프롬프트 + 프로젝트 골격 | T-001~006 | M0 |
| Step 1 | 디자인 시스템 | T-004, 005, 040~045 | M0~M2 |
| Step 2 | 데이터·저장소 | T-010~015, 155 | M0 |
| Step 3 | 실행·채점 엔진 | T-020~030 | M1 |
| Step 4 | 레슨 4분할 화면 | T-050~059, 062 | M2 |
| Step 5 | 온보딩·홈·로드맵·기본 보상 | T-060~061, 070~076 | M2~M4 |
| Step 6 | 게임화 코어(재화·섬·상점) | T-140~145 | M4 |
| Step 7 | 퀘스트·상자·보상 연출·건강한 사용 | T-146~153, 157~158 | M4 |
| Step 8 | 프로젝트 데이 | T-154 | M4 |
| Step 9 | Ch1~2 콘텐츠(Day 1~56) | T-080~089 | M3 |
| Step 10 | 품질·접근성·배포 | T-090~103, 156 | M4 |
| Step 11 | (1.1) 펫·퍼즐·달력 | T-160~167 | M5 |
| Step 12 | (1.2) 계정·보호자·터틀 | T-120~125, 172 | M6 |
| Step 13 | (1.3) AI 튜터·졸업 | T-130~134 | M6 |

---

## Step 0. 마스터 프롬프트 + 프로젝트 골격

```
너는 Google AI Studio Build 전문가이자 시니어 프런트엔드 개발자야.
아래 GitHub 저장소의 docs 폴더를 이 프로젝트의 단일 기준(Source of Truth)으로 삼아 개발해줘.

저장소: https://github.com/worldinyj/pyquest
문서: docs/01_PRD.md, docs/02_TRD.md, docs/03_UXUI.md, docs/04_TaskList.md
(접근이 안 되면 내가 첨부한 파일을 기준으로 해줘. 임의로 추측해서 설계를 바꾸지 마.)

[제품] 파이 탐험대(PyQuest): 초등학생이 매일 10분, 1년(365일) 동안 파이썬을 자가학습하는 데스크톱 웹앱.
한 화면에 ①설명 ②예시 ③실습 ④실행결과를 동시에 보여주는 4분할 레슨 화면이 핵심이야.

[공통 규칙 — 이후 모든 단계에 적용]
1. 스택: React + TypeScript + Vite + Tailwind, Zustand, React Router(HashRouter), CodeMirror 6, Pyodide(Web Worker). 서버 없이 클라이언트 중심.
2. 폴더 구조는 02_TRD §3을 따른다(app/pages/features/data/repo/ui/styles/lib).
3. 색·반경·그림자·폰트는 03_UXUI §2의 디자인 토큰(CSS 변수)만 사용. 하드코딩 금지.
4. 모든 사용자 문구는 data/copy.ko.ts에 모으고, 03_UXUI §7의 톤(존댓말, 격려, 죄책감 없음)을 따른다.
5. 외부 이미지·외부 폰트 파일 의존 금지(폰트는 CDN 가능). 아이콘은 lucide-react, 마스코트·소품·펫은 인라인 SVG+이모지.
6. localStorage는 LocalStorageRepo(Repository 인터페이스) 뒤에서만 사용한다.
7. 용어 통일: 레슨/미션/챕터/별/코인/파이(마스코트)/파이 섬.
8. 문서에 없는 기능을 임의로 추가하지 마. 모호하면 구현 전에 질문해줘.
9. 각 단계가 끝나면 "구현한 것 / 아직 안 한 것 / 확인 방법"을 짧게 요약해줘.

[이번 단계 — Step 0: 프로젝트 골격]
- 02_TRD §2~3 기준으로 프로젝트를 구성하고 의존성(zustand, react-router-dom, codemirror 관련, zod, motion, lucide-react, canvas-confetti)을 설치해줘.
- HashRouter로 라우트 골격을 만들어줘: /welcome, /, /roadmap, /lesson/:day, /gallery, /settings, /parent, /island, /quests (02_TRD §5 표). 각 페이지는 제목만 있는 빈 화면으로.
- 프로필이 없으면 /welcome으로 보내는 가드를 넣어줘(프로필 저장은 아직 임시로 메모리).

✅ 완료 기준: 빌드가 되고, 각 경로로 이동하면 빈 페이지가 보이며, 프로필이 없을 때 /welcome으로 리다이렉트된다.
```

---

## Step 1. 디자인 시스템

```
[참조] docs/03_UXUI.md §1~3, §6, §10 / docs/02_TRD.md §3 (ui 폴더)
[작업] T-004, T-005, T-040~T-045 (CodeEditor/CodeBlock은 Step 3~4에서 연결해도 됨)

1. styles/tokens.css에 03_UXUI §2.1 컬러(라이트/다크), §2.2 타이포, §2.3 간격·반경·그림자, §2.5 게임 토큰을 CSS 변수로 정의하고 Tailwind theme.extend에서 같은 이름으로 참조해줘.
   폰트: Pretendard(대체 Noto Sans KR), 코드 JetBrains Mono(대체 D2Coding). font-display: swap.
2. ui 컴포넌트를 만들어줘: Button(primary/secondary/ghost/success, 44px·52px), Card(default/tile), Chip(code/status), Pane(explain/example/practice/result 4색 — 번호·아이콘·제목 헤더, 내부 스크롤), ProgressBar(linear/step), StarRating, Toast, Modal/Sheet.
3. Mascot SVG 컴포넌트(상태 prop: idle/cheer/think/oops/sleep)를 귀여운 뱀 캐릭터 '파이'로 만들어줘. 외부 이미지 사용 금지.
4. 개발 확인용 /#/design 임시 페이지에 모든 컴포넌트와 라이트/다크 테마 토글을 보여줘(출시 전 제거 예정).

✅ 완료 기준: /design 에서 모든 컴포넌트가 토큰 색으로 렌더되고, 다크 모드 전환이 되며, 텍스트 대비가 읽기 편하다.
```

---

## Step 2. 데이터 모델·저장소

```
[참조] docs/02_TRD.md §4(§4.1~4.6), §5 / docs/04_TaskList.md Phase 2
[작업] T-010~T-015, T-155

1. lib/schema.ts에 Zod 스키마를 만들어줘: Lesson(learn/review/puzzle/project/graduation, puzzle·project 필드 포함), Check, Progress, UserProfile, GameState (02_TRD §4.1~4.6 그대로).
2. repo/Repository.ts 인터페이스와 LocalStorageRepo(키 접두사 pyquest:v1:)를 구현해줘. 저장은 debounce 500ms, exportAll/importAll(JSON) 포함.
3. progressStore(Zustand)와 useLessonSession 스토어를 만들어줘(02_TRD §5).
4. data/curriculum/chapter-01.ts에 Day 1~3 샘플 레슨을 스키마에 맞게 작성하고(01_PRD §4.3 규칙 준수), 챕터별 lazy import 로더(index.ts)를 만들어줘.
5. 프로필 가드를 LocalStorageRepo 기반으로 교체해줘.

✅ 완료 기준: 샘플 레슨이 Zod 검증을 통과하고, 새로고침해도 프로필·진행 데이터가 유지된다.
```

---

## Step 3. 실행·채점 엔진

```
[참조] docs/02_TRD.md §6.1~6.6, §8 / docs/01_PRD.md §5.2 / docs/04_TaskList.md Phase 3
[작업] T-020~T-030

1. features/runner/pyodide.worker.ts: Web Worker에서 Pyodide(버전 고정)를 로드하고 진행률을 알려줘. 메시지 프로토콜은 02_TRD §6.1 그대로.
2. features/runner/pyRunner.ts: Promise 기반 래퍼. stdout/stderr 분리, 출력 10,000자 제한, 실행마다 네임스페이스 초기화.
3. 5초 타임아웃: 초과 시 worker.terminate() 후 새 Worker 재생성하고 "너무 오래 걸려서 멈췄어요…" 결과를 돌려줘.
4. 안전 실행: import 화이트리스트(math, random, time, datetime, string, collections, itertools, statistics), js/pyodide/micropip/os/sys/subprocess/socket 차단, 위험 내장 함수 제한(02_TRD §6.2).
5. input(): 미리 입력 큐(stdin queue) 방식(02_TRD §6.3). 입력이 부족하면 "입력이 더 필요해요" 안내.
6. errorTranslator.ts + data/errorMessages.ko.ts: 02_TRD §6.6 표대로 아이용 한글 메시지와 줄 번호 추출.
7. features/grader: stdoutEquals/stdoutIncludes/stdoutRegex/codeIncludes/pyAssert 채점, 별 계산(힌트 0회=3★, 1~2회=2★, 그 외/정답 보기=1★).
8. Vitest 단위 테스트: grader, errorTranslator, 별 계산.
9. 임시 /#/runner-test 페이지에서 코드를 실행하고 채점해 볼 수 있게 해줘.

✅ 완료 기준: print("안녕")이 실행되고, 오류가 한글로 번역되며, while True: pass 는 5초 후 멈추고 다시 실행 가능하다. 단위 테스트가 통과한다.
⚠️ Pyodide/Worker가 AI Studio 미리보기에서 막히면 원인을 알려주고 02_TRD §12의 폴백을 제안해줘(임의로 구조를 바꾸지 마).
```

---

## Step 4. 레슨 4분할 화면 (핵심)

```
[참조] docs/03_UXUI.md §4(§4.1~4.7), docs/01_PRD.md §5.1 / docs/04_TaskList.md Phase 5
[작업] T-044, T-045, T-050~T-059, T-062

03_UXUI §4 와이어프레임대로 /lesson/:day 를 만들어줘.
- 그리드: 루트 36fr/64fr, 상단 56px·하단 액션바 64px 고정. 좌측 ①설명 45% / ②예시 55%, 우측 ③실습 55% / ④결과 45%. 각 패널 min-height:0; overflow:auto.
- 1280×720에서 스크롤 없이 4개 패널이 모두 보여야 해.
- ①ExplainPane: text/analogy/tip 블록. ②ExamplePane: 읽기 전용 코드(CodeBlock), [▶ 예시 실행](결과 패널에 '예시 실행' 라벨), [내 코드로 복사].
- ③PracticePane: CodeEditor(CodeMirror 6, 18px, 줄 번호, 오류 줄 마커), 미션 체크리스트, 빈칸(____) 노랑 하이라이트.
- ④ResultPane: 출력/오류/채점 결과/파이 말풍선, input 사용 시 '입력값' 탭.
- ActionBar: 힌트·다시하기·▶실행·✔제출·다음 레슨, 단축키(Ctrl/⌘+Enter 실행, Ctrl/⌘+Shift+Enter 제출, Alt+H 힌트).
- 힌트 시트 3단계 + 정답 보기 확인 모달(03_UXUI §4.5). 코드 임시저장(drafts) 복원. 10분 참고 타이머(강제 종료 없음).
- 상태 머신(03_UXUI §4.4): 초기/로딩/실행중/오류/타임아웃/부분통과/전체통과.
- 이 단계에서는 제출 통과 시 progress에 완료만 저장해줘(보상 연출은 Step 5~7에서).

✅ 완료 기준: Day 1~3을 처음부터 끝까지 풀 수 있고(실행→채점→힌트→저장→다음), 1280×720에서 스크롤이 생기지 않는다.
```

---

## Step 5. 온보딩·홈·로드맵·기본 보상

```
[참조] docs/03_UXUI.md §5(SCR-01,02,03,05), §7 / docs/02_TRD.md §6.7 / docs/04_TaskList.md Phase 5~6
[작업] T-060, T-061(게임 타일은 Step 6~7), T-070~T-076

1. SCR-01 온보딩 3단계(닉네임 2~8자·실명 입력 금지 안내, 파이 색상 6종, Pyodide 선로딩 진행바).
2. SCR-02 홈 Bento(오늘의 레슨, 연속 출석, 이번 주 진도, 챕터 진행, 별/배지). 게임 타일은 자리만 비워둬.
3. SCR-03 로드맵: 12챕터×주×7칸, 완료/오늘/다음/잠김 상태, 유형 아이콘(학습·복습·놀이·졸업), 전체 N/365.
4. 완료 처리(currentDay, completed, 별 합산), 연속 출석(로컬 날짜, 주 1회 보호권), 배지 판정 순수 함수 + 테스트, 순서 잠금 가드.
5. SCR-05 완료 화면의 기본형(별 팝 + 컨페티 + 배지)과 소프트 제한(하루 2번째 레슨 확인 모달).

✅ 완료 기준: 신규 사용자 온보딩 → 홈 → 오늘의 레슨 → 완료 → 홈 복귀 흐름이 동작하고, 잠긴 Day는 열리지 않는다.
```

---

## Step 6. 게임화 코어 — 재화·섬·상점

```
[참조] docs/01_PRD.md §5.4 / docs/02_TRD.md §4.6, §6.9, §6.11 / docs/03_UXUI.md SCR-09·10, §2.5 / docs/04_TaskList.md Phase 6-B
[작업] T-140~T-145

1. data/economy.ts에 ECONOMY 상수(02_TRD §4.6)를 그대로 정의하고, rewardEngine(grantReward/applyReward)을 순수 함수로 구현 + 단위 테스트(첫 클리어/재도전/일일 감쇠 1→0.5→0.2/콤보).
2. wallet/XP/레벨 스토어와 상단바 CoinCounter(🪙💎, 숫자 롤링).
3. 레슨 제출 통과 시 코인·XP 지급. 첫 레슨 완료 보너스 +30 (Day 1 첫 구매 가능).
4. data/shop.ts: 소품 24개(인라인 SVG+이모지, 희귀도 C/R/E/L, 가격 30~400, Ch1~2 지역 세트 포함).
5. SCR-09 파이 섬: IslandScene(SVG 레이어 + 슬롯 방식), 보관함 선택 → 빈 슬롯 탭 배치, 이동/회수, 레벨별 슬롯 수 ECONOMY.slots(level).
6. SCR-10 상점 탭: 카테고리, 구매(확인 모달 없음 + 5초 되돌리기), 코인 부족 시 "코인이 N개 더 필요해요 → 퀘스트 보러 가기".

중요 규칙: 코인·보석·XP는 학습 이벤트에서만 증가해야 해. 섬/상점 화면에는 재화를 늘리는 코드를 절대 넣지 마(02_TRD §6.9, NFR-09).

✅ 완료 기준: Day 1 완료 직후 코인으로 소품 1개를 사서 섬에 배치할 수 있고, 새로고침 후에도 유지된다. rewardEngine 테스트 통과.
```

---

## Step 7. 퀘스트·상자·보상 연출·건강한 사용

```
[참조] docs/01_PRD.md §5.4 / docs/02_TRD.md §4.6(상자 확률표·천장), §6.10, §6.14, §6.15 / docs/03_UXUI.md SCR-05·12, §2.5, §4.7, §7.2 / docs/04_TaskList.md T-146~T-153, T-157, T-158

1. 퀘스트 엔진: 이벤트 버스(lesson.completed, run.success, hint.used, error.fixed …), 일일 3개(날짜 시드, data/quests.ts 풀), 주간 퀘스트. 날짜 변경 시 재생성, 오늘 못 해도 불이익 없음.
2. 홈의 '오늘의 퀘스트' 타일과 SCR-12(퀘스트 카드, 일일/주간 상자 진행).
3. 상자 엔진 openChest: 02_TRD §4.6 확률표, 천장(daily 6회 연속 펫 알 미획득 → 다음 보장 / weekly 3회 연속 R 이상 미획득 → 보장), 중복 소품은 가격 50% 코인 환산, 시드 기반 RNG + 단위 테스트. 펫 알/간식은 재화로만 저장(펫 시스템 UI는 1.1).
4. SCR-05 보상 연출 시퀀스(별 → 코인 카운트업·상단 카운터로 이동 → 퀘스트 토스트 → 상자 열기 → 레벨업/지역 해금 → 다음 보상 게이지 + 내일 미리보기). 총 6초 이내, [건너뛰기] 항상 표시, 보상은 건너뛰어도 이미 저장.
5. NextRewardGauge("다음 보상까지 ★ N개", 가장 가까운 목표 1개)와 '내일의 보상 미리보기' 카드. data/regions.ts 12지역과 챕터 완료 시 해금·섬 테마 변경.
6. 건강한 사용(필수): 일일 감쇠, 상자 일 2개 상한, 목표 달성 후 파이 sleep 소프트 종료 화면, 섬/상점 5분 체류 시 토스트 1회(차단 아님), 3일 이상 쉬면 복귀 환영 상자(죄책감 문구 금지).
7. 레슨 화면 피드백: 미션 통과 반짝임, 연속 통과 콤보 칩. 레슨 중에는 게임 알림·팝업 금지(보상은 제출 후 SCR-05에서만).
8. 효과음(코인·상자·레어·통과, 각 0.8초 이내)과 설정에서 끄기.

✅ 완료 기준: 레슨 완료 → 연출(건너뛰기 가능) → 상자 열기 → 섬 꾸미기 → 내일 미리보기까지 한 흐름이 되고, 하루 3번째 레슨은 보상이 20%로 줄며, 결제·광고·부정적 문구가 없다.
```

---

## Step 8. 프로젝트(놀이) 데이

```
[참조] docs/01_PRD.md §4.4, FR-11 / docs/02_TRD.md §4.1(project 필드), §6.13 / docs/03_UXUI.md §4.8, SCR-06 / docs/04_TaskList.md T-154
[작업] T-154

레슨 type='project'를 구현해줘.
- ②예시: 원본 작품(baseCode) 실행([▶ 작품 보기]). ③실습: remixSlots 줄을 노랑 하이라이트하고 options가 있으면 칩으로 선택. ④결과: 쇼케이스 카드 + [📸 내 작품에 저장].
- 난이도 표시 🌱바꿔보기/🌿덧붙이기/🌳만들기. 보스 프로젝트는 👑 배너.
- 완료 조건: 오류 없이 실행 + 원본 대비 1곳 이상 변경("한 곳만 바꿔도 성공!"). 프로젝트 코인 40 + 갤러리 저장 +10. 보스는 챕터 상자 지급.
- SCR-06 '내 작품' 갤러리(카드, [다시 실행], [코드 보기]).
- 샘플 프로젝트 2개(Ch1 '자기소개 카드', Ch2 '내년 나이 계산기')로 동작을 확인해줘.

✅ 완료 기준: 샘플 프로젝트를 한 곳만 바꿔도 완료되고, 작품이 갤러리에 저장되며 코인이 지급된다.
```

---

## Step 9. 콘텐츠 Ch1~Ch2 (Day 1~56)

> 콘텐츠는 분량이 크므로 **주 단위(7일)로 나눠** 요청합니다. 아래 프롬프트를 주차(W1~W8)만 바꿔 반복하세요.

```
[참조] docs/01_PRD.md §4.1~4.4 / docs/02_TRD.md §4.1~4.2, §7 / docs/04_TaskList.md 부록 C
[작업] T-080~T-089

Ch{N} {W}주차(Day {시작}~{끝}) 레슨 데이터를 data/curriculum/chapter-{NN}.ts에 추가해줘.
구성: Day1~5 학습(개념 1개씩), Day6 복습(퀴즈+코드 고치기), Day7 놀이(쉬운 프로젝트, 🌱 중심).
이 주차의 개념 계획: {예: print로 글자 출력 → 문자열 따옴표 → 여러 줄 출력 → 주석 → 오류 읽기}

레슨 규칙(부록 C 체크리스트):
- 개념 1개, 설명 3문장 이내 + 비유 1개, 초등 어휘, 존댓말.
- 예시 코드 5줄 이하, expectedOutput 정확히 일치.
- 미션 1~3개, 각 미션에 check 연결. starterCode는 채점 불통과, solution은 통과.
- 힌트 3단계(방향→구체→거의 정답). 소요 10분 이내.
- 프로젝트는 baseCode 80% 제공, remixSlots 지정, "한 곳만 바꿔도 성공".

그리고 tests/content.validate.test.ts(없으면 먼저 만들어줘)로 검증을 돌려줘: Zod 통과 / example 실행 결과 일치 / solution 채점 통과 / starterCode 불통과 / 프로젝트 baseCode 실행 성공.
실패 항목은 고쳐서 100% 통과시켜줘.

✅ 완료 기준: 해당 주차 7개 레슨이 검증을 모두 통과하고, 로드맵에서 열어 끝까지 풀 수 있다.
```

**주차별 개념 계획 (Ch1~2)** — `{...}` 자리에 붙여 쓰세요.
| 주 | Day | 개념 계획 |
|---|---|---|
| W1 | 1–7 | print 출력 → 문자열 따옴표 → 여러 줄 출력 → 주석 → 오류 읽기 / 복습 / 자기소개 카드 |
| W2 | 8–14 | 이스케이프(\n) → 글자 이어 붙이기 → 글자 곱하기(*) → 글자 그림(ASCII) → 나만의 문장 / 복습 / 응원 메시지 |
| W3 | 15–21 | 숫자 출력 → 덧셈·뺄셈 → 곱셈·나눗셈 → 계산 순서 → print로 계산 결과 말하기 / 복습 / 간식 영수증 |
| W4 | 22–28 | 오류 종류(SyntaxError 등) → 괄호·따옴표 짝 → 들여쓰기 맛보기 → 디버깅 습관 → Ch1 정리 / 퍼즐성 복습 / **Ch1 보스: 나만의 명함** |
| W5 | 29–35 | 변수란 → 변수 이름 짓기 → 변수 바꾸기 → 변수로 계산 → 변수 출력 조합 / 복습 / 이름 인사 봇 |
| W6 | 36–42 | 숫자형 vs 문자열 → type 보기 → 형 변환 → f-string → 문자열 길이 / 복습 / 내년 나이 계산기 |
| W7 | 43–49 | input 받기 → 숫자 입력 → 입력으로 계산 → 입력+f-string → 여러 입력 / 복습 / 미니 퀴즈 카드 |
| W8 | 50–56 | 변수 종합 → 오류 고치기 → 코드 읽기 → 코드 줄이기 → Ch2 정리 / 복습 / **Ch2 보스: 자기소개 챗봇** |

---

## Step 10. 품질·접근성·배포

```
[참조] docs/02_TRD.md §8~§11 / docs/03_UXUI.md §9 / docs/04_TaskList.md Phase 8~9, 부록 D
[작업] T-090~T-103, T-156

1. 접근성: 대비 4.5:1, 키보드만으로 실행/제출/힌트/내비 가능, 포커스 링, aria-live(결과 영역), prefers-reduced-motion, 클릭 영역 44px, 희귀도 색+문자 병기, 깜빡임 초당 3회 미만.
2. 성능: 초기 번들(Pyodide 제외) 300KB 이하 목표, Pyodide 백그라운드 로딩+캐시. 1280×720/1440×900/1920×1080에서 레슨 화면 스크롤 없음 확인.
3. 경제 시뮬레이션 스크립트: 365일(하루 1레슨+퀘스트 가정) 코인 수입·누적 구매 곡선을 출력하고, 02_TRD §4.6 설계 목표(일 55~70코인, 첫 구매 Day 1, 첫 레어 Day 5~7)와 비교해 ECONOMY 수치를 조정 제안해줘.
4. 04_TaskList 부록 D 점검표를 하나씩 확인해 결과를 표로 보고해줘.
5. 개인정보 안내(닉네임만 수집)를 온보딩과 설정에 반영하고, 임시 페이지(/design, /runner-test)를 제거해줘.
6. 배포 설정(Cloud Run 또는 Firebase Hosting)을 안내해줘. 배포 환경에서 Pyodide/Worker가 동작하는지 점검 항목을 알려줘.

✅ 완료 기준: 부록 D 전 항목 통과, 배포 URL에서 Day 1~56 학습이 가능하다.
```

---

## Step 11. (릴리스 1.1) 펫·퍼즐·달력

```
[참조] docs/01_PRD.md FR-20, 23, 24 / docs/02_TRD.md §4.6, §6.11, §6.12 / docs/03_UXUI.md SCR-11, 12, 13, §4.9 / docs/04_TaskList.md T-160~T-167

1. 펫: data/pets.ts 12종+전설(PRD §4.4 표의 대표 펫과 개념 연결 소개문), 알 부화 연출(🪙200), 도감 SCR-11(실루엣/상세/친밀도 하트 5/펫 간식/섬에 두기), 섬 위 idle 애니메이션. 펫에는 배고픔·아픔·사라짐 같은 부정적 상태를 절대 넣지 마(졸림 등 중립 상태만).
2. 출석 달력 7칸(놓쳐도 이어받기) + 복귀 환영 상자.
3. 코드 퍼즐(Parsons): PuzzleBoard(DnD + 블록 탭→위치 탭 대체 입력, 키보드 지원), parsonsGrader(순서 일치 + 실행 결과 일치), SCR-13 4분할 유지. 오답 힌트는 정답 줄을 직접 알려주지 말고 "위에서 N번째 줄을 다시 볼까요?".
4. 세트 완성 보너스·배지, 섬 사진 저장(PNG).
5. 퍼즐 콘텐츠 Ch1~4(챕터당 6개 이상)와 검증 스크립트 확장.

✅ 완료 기준: 알 부화→도감 등록→섬 배치, 퍼즐 완성→코인, 달력 수령이 동작한다.
```

---

## Step 12. (릴리스 1.2) 계정·보호자·터틀

```
[참조] docs/02_TRD.md §4.5, §6.4 / docs/03_UXUI.md SCR-08 / docs/04_TaskList.md T-120~T-125, T-172

1. Firebase(Auth 익명→구글 연결 linkWithPopup, Firestore) FirebaseRepo를 Repository 인터페이스로 구현하고, 로컬→클라우드 마이그레이션과 보안 규칙(02_TRD §4.5)을 적용해줘. 키는 환경변수로.
2. 보호자 요약 SCR-08(읽기 전용 코드 6자리, 주간 출석·완료 수·챕터 진행·평균 소요 시간) + 하루 학습 시간 안내 설정(10/20분).
3. 미니 터틀 모듈(minituttle: forward/backward/left/right/penup/pendown/color/goto/begin_fill/end_fill/circle)과 결과 패널 '그림' 탭(canvas).

✅ 완료 기준: 구글 연결 후 다른 기기에서 진행이 복원되고, 보호자 코드로 읽기 전용 화면이 열린다.
```

---

## Step 13. (릴리스 1.3) AI 튜터·졸업

```
[참조] docs/01_PRD.md FR-14 / docs/02_TRD.md §6.8, §9 / docs/04_TaskList.md T-130~T-134

1. AI 튜터: 클라이언트에 API 키를 넣지 말고 서버 프록시(Cloud Run 함수 등)를 통해 Gemini를 호출. 시스템 프롬프트 — 초등 3~6학년 눈높이 한국어, 정답 코드 직접 제공 금지, 질문 1개+힌트 1개, 300자 이내, 안전하지 않은 주제 거절. 레슨당 5회 제한, 개인정보 패턴 마스킹, 입력 내용 서버 저장 금지.
2. 힌트 시트에 "파이에게 물어보기" 추가.
3. Day 365 졸업 프로젝트와 수료증(닉네임 포함 이미지/PDF 저장).
4. 개인정보 처리방침·보호자 동의 문구 초안 화면(법률 검토 전제 문구 포함).

✅ 완료 기준: 튜터가 정답을 직접 알려주지 않고 힌트만 주며, 수료증이 저장된다.
```

---

## 부록. 자주 쓰는 보정 프롬프트

**문서와 다르게 구현됐을 때**
```
docs/{문서}.md의 {섹션}과 현재 구현이 다릅니다. 문서를 기준으로 {파일/컴포넌트}를 수정해줘. 문서에 없는 변경은 하지 마.
```

**디자인 불일치**
```
03_UXUI §2 토큰 외의 색·크기 값이 하드코딩된 곳을 모두 찾아 토큰으로 교체해줘. 변경 목록을 알려줘.
```

**범위 폭주 방지**
```
이번 단계(Step N)에 해당하지 않는 기능은 구현하지 마. 구현하지 않은 기능은 TODO 주석 대신 목록으로만 알려줘.
```

**검증**
```
04_TaskList의 {Phase/T-ID} 완료 기준을 하나씩 확인해서 ✅/❌ 표로 보고하고, ❌는 원인과 수정안을 알려줘.
```