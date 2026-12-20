import type { Lesson } from '@/lib/schema';

/**
 * Chapter 4 · Week 17 (Day 113~119)
 * 개념 계획: 개수 세기(count+=1) → 최댓값 찾기 → 글자 개수 세기 → 반복 입력 합계 → 반복문 오류 탐정 / Ch4 총복습 / Ch4 보스: 3라운드 숫자 퀴즈 쇼
 */
export const ch4Week17Lessons: Lesson[] = [
  {
    id: 'd113',
    day: 113,
    chapter: 4,
    week: 17,
    type: 'learn',
    title: '조건에 맞는 개수 세기 (count)',
    goal: 'count = 0과 count += 1로 조건을 만족하는 숫자가 몇 개인지 셀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '합계(`total += n`)가 숫자를 더하는 것이라면, 개수 세기(`count += 1`)는 조건이 맞을 때마다 **1씩** 올려 숫자가 몇 개인지 세는 방법이에요.',
        },
        {
          kind: 'analogy',
          emoji: '🧮',
          body: '운동회 입구에서 통과하는 친구마다 딸깍딸깍 1씩 누르는 계수기(카운터)와 같아요!',
        },
        {
          kind: 'tip',
          body: 'total += n과 count += 1의 차이(값 n을 더할지, 개수 1을 더할지)를 잘 구분해요.',
        },
      ],
    },
    example: {
      code: 'count = 0\nfor n in range(1, 11):\n    if n % 2 == 0:\n        count += 1\nprint(count)',
      expectedOutput: '5',
      notes: [
        { line: 4, text: '짝수(2, 4, 6, 8, 10)를 만날 때마다 count가 1씩 늘어요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 20까지의 숫자 중 5의 배수(n % 5 == 0)가 모두 몇 개인지 세어 4를 출력해 보세요.',
      starterCode:
        'count = 0\nfor n in range(1, 21):\n    if ____:\n        ____\nprint(count)',
      missions: [
        { id: 'm1', label: '5의 배수 조건과 count += 1 작성하기' },
        { id: 'm2', label: '4 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'n\\s*%\\s*5\\s*==\\s*0[\\s\\S]*count\\s*\\+=\\s*1',
          message: 'if n % 5 == 0: 아래에 count += 1 을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '4',
          trim: true,
        },
      ],
      hints: [
        '5의 배수 조건은 n % 5 == 0이에요.',
        '개수를 1 올릴 때는 count += 1을 써요.',
        'if n % 5 == 0: 과 count += 1 로 완성해 보세요.',
      ],
      solution:
        'count = 0\nfor n in range(1, 21):\n    if n % 5 == 0:\n        count += 1\nprint(count)',
    },
  },
  {
    id: 'd114',
    day: 114,
    chapter: 4,
    week: 17,
    type: 'learn',
    title: '반복문으로 최고 기록 찾기',
    goal: 'best 변수에 지금까지 본 값 중 가장 큰 숫자를 갱신하며 찾을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 점수 중 가장 높은 기록을 찾으려면 `best = 0`으로 시작해, 새 점수 `score`가 `best`보다 클 때마다 `best = score`로 갈아 끼우면 돼요!',
        },
        {
          kind: 'analogy',
          emoji: '🏆',
          body: '줄넘기 대회에서 기존 1등 기록을 넘는 선수가 나올 때마다 챔피언 명패를 새로 써 붙이는 거예요!',
        },
        {
          kind: 'tip',
          body: 'for s in (12, 45, 30): 처럼 괄호 안에 숫자를 쉼표로 나열해 차례대로 꺼낼 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'best = 0\nfor s in (15, 42, 28):\n    if s > best:\n        best = s\nprint(f"최고 점수: {best}")',
      expectedOutput: '최고 점수: 42',
      notes: [
        { line: 3, text: '지금까지의 1등(best)보다 크면 챔피언을 교체해요.' },
      ],
    },
    practice: {
      instruction:
        '(70, 95, 84, 88) 점수 중 가장 높은 점수를 best에 찾아 "최고 기록: 95"를 출력해 보세요.',
      starterCode:
        'best = 0\nfor s in (70, 95, 84, 88):\n    if ____:\n        ____\nprint(f"최고 기록: {best}")',
      missions: [
        { id: 'm1', label: 's > best 조건과 best = s 갱신 작성하기' },
        { id: 'm2', label: '최고 기록: 95 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+s\\s*>\\s*best\\s*:[\\s\\S]*best\\s*=\\s*s',
          message: 'if s > best: 아래에 best = s 를 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '최고 기록: 95',
          trim: true,
        },
      ],
      hints: [
        '새 점수 s가 기존 best보다 큰지 s > best로 확인해요.',
        '더 크다면 best = s 로 최고 기록을 바꿔 주세요.',
        'if s > best: 와 best = s 로 완성해 보세요.',
      ],
      solution:
        'best = 0\nfor s in (70, 95, 84, 88):\n    if s > best:\n        best = s\nprint(f"최고 기록: {best}")',
    },
  },
  {
    id: 'd115',
    day: 115,
    chapter: 4,
    week: 17,
    type: 'learn',
    title: '단어 속 특정 글자 개수 세기',
    goal: '문자열 순회(for ch in word)와 if, count += 1로 특정 글자 수를 셀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '단어에서 특정 글자가 몇 번 나오는지 셀 때도 `for ch in word:` 안에 `if ch == "a":`와 `count += 1`을 넣으면 아주 간단하게 해결돼요!',
        },
        {
          kind: 'analogy',
          emoji: '🍌',
          body: '"banana" 글자 카드 속에서 알파벳 "a" 카드만 쏙쏙 골라 몇 장인지 세는 놀이예요!',
        },
        {
          kind: 'tip',
          body: '글자를 비교할 때는 반드시 "a"처럼 따옴표로 감싸야 해요.',
        },
      ],
    },
    example: {
      code: 'count = 0\nfor ch in "banana":\n    if ch == "a":\n        count += 1\nprint(count)',
      expectedOutput: '3',
      notes: [
        { line: 3, text: '글자가 "a"와 같을 때마다 count를 1 늘려요.' },
      ],
    },
    practice: {
      instruction:
        'word = "파이파이썬파이" 안에 "파" 글자가 몇 번 나오는지 세어 3을 출력해 보세요.',
      starterCode:
        'word = "파이파이썬파이"\ncount = 0\nfor ch in word:\n    if ____:\n        count += 1\nprint(count)',
      missions: [
        { id: 'm1', label: 'ch == "파" 조건으로 글자 세기' },
        { id: 'm2', label: '3 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'ch\\s*==\\s*["\']파["\']',
          message: 'if ch == "파": 로 "파" 글자를 찾아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3',
          trim: true,
        },
      ],
      hints: [
        '꺼낸 글자 ch가 "파"와 같은지 확인해요.',
        '4번째 줄 빈칸에 ch == "파"를 써 주세요.',
        'if ch == "파": 로 완성하고 실행해 보세요.',
      ],
      solution:
        'word = "파이파이썬파이"\ncount = 0\nfor ch in word:\n    if ch == "파":\n        count += 1\nprint(count)',
    },
  },
  {
    id: 'd116',
    day: 116,
    chapter: 4,
    week: 17,
    type: 'learn',
    title: '반복문으로 입력 3번 받아 합계 구하기',
    goal: 'for 문 안에서 int(input())을 여러 번 호출해 입력값들의 합계를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`for i in range(3):` 안에 `int(input())`을 넣으면 입력값을 3번 차례대로 받아 바로 합계에 더할 수 있어요. 10개, 100개 입력도 코드 길이는 똑같답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🛒',
          body: '마트 계산대에서 바코드를 3번 삑삑 찍으면 자동으로 총액을 더해 주는 계산기예요!',
        },
        {
          kind: 'tip',
          body: '입력값 탭에 한 줄에 하나씩 숫자를 적어 두면 input()이 위에서부터 차례대로 읽어요.',
        },
      ],
    },
    example: {
      code: 'total = 0\nfor i in range(3):\n    num = int(input())\n    total += num\nprint(f"합계: {total}")',
      expectedOutput: '합계: 60',
      notes: [
        { line: 3, text: '반복할 때마다 입력값 한 줄씩 숫자로 읽어 와요.' },
      ],
    },
    practice: {
      instruction:
        '3번 입력받은 코인(10, 20, 30)을 모두 더해 "총 코인: 60"을 출력하도록 완성해 보세요.',
      starterCode:
        'total = 0\nfor i in range(3):\n    coin = ____\n    ____\nprint(f"총 코인: {total}")',
      stdinSample: ['10', '20', '30'],
      missions: [
        { id: 'm1', label: 'int(input())으로 입력받아 total += coin 누적하기' },
        { id: 'm2', label: '총 코인: 60 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\s*\\(\\s*input\\s*\\(\\s*\\)\\s*\\)[\\s\\S]*total\\s*\\+=\\s*coin',
          message: 'coin = int(input()) 과 total += coin 을 작성해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '총 코인: 60',
          trim: true,
        },
      ],
      hints: [
        '숫자로 입력받으려면 coin = int(input())을 써요.',
        '그 다음 줄에서 total += coin으로 합계에 더해 주세요.',
        '두 빈칸을 채운 뒤 실행해 보세요.',
      ],
      solution:
        'total = 0\nfor i in range(3):\n    coin = int(input())\n    total += coin\nprint(f"총 코인: {total}")',
    },
  },
  {
    id: 'd117',
    day: 117,
    chapter: 4,
    week: 17,
    type: 'learn',
    title: '반복문 오류 탐정 (초깃값·범위)',
    goal: 'total = 0 위치 실수와 range 끝 숫자 실수를 찾아 올바르게 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '반복문에서 가장 흔한 두 가지 버그는 `total = 0`을 `for` **안쪽**에 두어 매번 지워지는 실수와, `range(1, 5)`처럼 끝 숫자를 1 작게 쓰는 실수예요.',
        },
        {
          kind: 'analogy',
          emoji: '🔧',
          body: '동전을 넣을 때마다 저금통 바닥을 열어 버리는 고장을 고쳐 주는 수리 시간이에요!',
        },
        {
          kind: 'tip',
          body: '누적 변수(total, count, best)는 언제나 반복문이 시작되기 전 위쪽에 초기화해요.',
        },
      ],
    },
    example: {
      code: 'total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)',
      expectedOutput: '10',
      notes: [
        { line: 1, text: 'total = 0이 for 바깥에 있어야 합계가 유지돼요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 5까지의 합(15)을 구하려는데 버그 2곳 때문에 4가 나와요. total = 0 위치와 range 범위를 고쳐 15를 출력해 보세요.',
      starterCode: 'for i in range(1, 5):\n    total = 0\n    total += i\nprint(total)',
      missions: [
        { id: 'm1', label: 'total = 0을 for 위로 옮기고 range(1, 6)으로 고치기' },
        { id: 'm2', label: '15 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'total\\s*=\\s*0[\\s\\S]*for\\s+i\\s+in\\s+range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)',
          message: 'total = 0을 for 위로 옮기고 range(1, 6)으로 고쳐 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '15',
          trim: true,
        },
      ],
      hints: [
        'total = 0을 1번째 줄(for 위)로 옮겨야 합계가 지워지지 않아요.',
        '1부터 5까지 더하려면 range(1, 6)이어야 해요.',
        'total = 0을 맨 위로 옮기고 range(1, 6)으로 바꾼 뒤 실행해 보세요.',
      ],
      solution: 'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)',
    },
  },
  {
    id: 'd118',
    day: 118,
    chapter: 4,
    week: 17,
    type: 'review',
    title: '챕터 4 총복습 퀴즈',
    goal: 'for, if, count, total을 모두 활용해 합격자 수와 합격 점수 합계를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '반복 폭포의 마지막 보스 프로젝트 바로 전 단계예요! 4개의 점수 중 80점 이상인 합격 점수의 **개수**와 **합계**를 한 번의 반복문으로 동시에 구해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌊',
          body: '반복 폭포에서 배운 모든 마법을 한꺼번에 펼치는 최종 관문이에요!',
        },
        {
          kind: 'tip',
          body: 'if 블록 안에서 count += 1과 total += s 두 줄을 나란히 8칸 들여쓰기해 써요.',
        },
      ],
    },
    example: {
      code: 'count, total = 0, 0\nfor s in (90, 60, 85):\n    if s >= 80:\n        count += 1; total += s\nprint(count, total)',
      expectedOutput: '2 175',
      notes: [
        { line: 3, text: '80점 이상인 90과 85만 개수와 합계에 반영해요.' },
      ],
    },
    practice: {
      instruction:
        '(75, 80, 95, 60) 점수 중 80점 이상인 점수의 개수(count)와 합계(total)를 구해 "합격 2명, 총점 175"를 출력해 보세요.',
      starterCode:
        'count = 0\ntotal = 0\nfor s in (75, 80, 95, 60):\n    if ____:\n        count += 1\n        ____\nprint(f"합격 {count}명, 총점 {total}")',
      missions: [
        { id: 'm1', label: 's >= 80 조건과 total += s 작성하기' },
        { id: 'm2', label: '합격 2명, 총점 175 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+s\\s*>=\\s*80\\s*:[\\s\\S]*total\\s*\\+=\\s*s',
          message: 'if s >= 80: 과 total += s 를 작성해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '합격 2명, 총점 175',
          trim: true,
        },
      ],
      hints: [
        '80점 이상은 s >= 80이에요.',
        '두 번째 빈칸에는 합계를 누적하는 total += s를 적어 주세요.',
        'if s >= 80: 과 total += s 로 완성하고 실행해 보세요.',
      ],
      solution:
        'count = 0\ntotal = 0\nfor s in (75, 80, 95, 60):\n    if s >= 80:\n        count += 1\n        total += s\nprint(f"합격 {count}명, 총점 {total}")',
    },
  },
  {
    id: 'd119',
    day: 119,
    chapter: 4,
    week: 17,
    type: 'project',
    title: 'Ch4 보스: 3라운드 숫자 퀴즈 쇼',
    goal: 'for 반복문, input(), if~else, 점수 누적을 모두 담아 3라운드 퀴즈 쇼 게임을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '대단해요! 반복 폭포의 마지막 **보스 프로젝트**까지 왔어요! 3라운드 동안 구구단 문제를 내고 정답을 맞힐 때마다 점수를 쌓아 트로피를 주는 **숫자 퀴즈 쇼**를 완성해 👑 챕터 4 보물상자를 받아 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '👑',
          body: '반복 폭포를 정복한 탐험가가 직접 진행자가 되어 여는 신나는 TV 퀴즈 쇼예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 퀴즈 쇼 이름이나 문제 단 숫자 중 한 곳만 바꿔도 성공! 입력값 탭의 답도 바꿔서 채점을 테스트해 보세요.',
        },
      ],
    },
    example: {
      code: 'show_name = "파이 숫자 퀴즈 쇼"\ndan = 4\nscore = 0\nprint(f"🎤 {show_name} 시작!")\nfor r in range(1, 4):\n    ans = int(input())\n    if ans == dan * r:\n        score += 10\n        print(f"라운드 {r}: 정답! ⭐ (+10점)")\n    else:\n        print(f"라운드 {r}: 아쉽지만 정답은 {dan * r}!")\nprint(f"🏆 최종 점수: {score} / 30점")',
      expectedOutput:
        '🎤 파이 숫자 퀴즈 쇼 시작!\n라운드 1: 정답! ⭐ (+10점)\n라운드 2: 정답! ⭐ (+10점)\n라운드 3: 정답! ⭐ (+10점)\n🏆 최종 점수: 30 / 30점',
      notes: [
        { line: 1, text: '내가 진행하는 퀴즈 쇼의 멋진 이름을 지어 주세요.' },
        { line: 2, text: '출제할 구구단 단 숫자를 바꿀 수 있어요.' },
        { line: 5, text: 'for 반복문으로 3라운드를 차례대로 진행해요!' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 퀴즈 쇼 이름이나 단 숫자 중 한 곳 이상을 바꿔 나만의 3라운드 숫자 퀴즈 쇼를 완성하고 갤러리에 저장해 보세요!',
      starterCode:
        'show_name = "파이 숫자 퀴즈 쇼"\ndan = 4\nscore = 0\nprint(f"🎤 {show_name} 시작!")\nfor r in range(1, 4):\n    ans = int(input())\n    if ans == dan * r:\n        score += 10\n        print(f"라운드 {r}: 정답! ⭐ (+10점)")\n    else:\n        print(f"라운드 {r}: 아쉽지만 정답은 {dan * r}!")\nprint(f"🏆 최종 점수: {score} / 30점")',
      stdinSample: ['4', '8', '12'],
      missions: [
        { id: 'm1', label: '오류 없이 3라운드 퀴즈 쇼 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 퀴즈 쇼로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 show_name이나 2번째 줄 dan 숫자를 바꿔 보세요.',
        '에디터 아래 추천 칩을 누르면 손쉽게 나만의 퀴즈 쇼로 바꿀 수 있어요.',
        '한 곳 이상 바꾼 뒤 ▶ 실행 → ✔ 제출을 누르면 👑 챕터 4 보물상자가 열려요!',
      ],
      solution:
        'show_name = "별빛 천재 퀴즈 쇼"\ndan = 4\nscore = 0\nprint(f"🎤 {show_name} 시작!")\nfor r in range(1, 4):\n    ans = int(input())\n    if ans == dan * r:\n        score += 10\n        print(f"라운드 {r}: 정답! ⭐ (+10점)")\n    else:\n        print(f"라운드 {r}: 아쉽지만 정답은 {dan * r}!")\nprint(f"🏆 최종 점수: {score} / 30점")',
    },
    project: {
      level: 'extend',
      isBoss: true,
      baseCode:
        'show_name = "파이 숫자 퀴즈 쇼"\ndan = 4\nscore = 0\nprint(f"🎤 {show_name} 시작!")\nfor r in range(1, 4):\n    ans = int(input())\n    if ans == dan * r:\n        score += 10\n        print(f"라운드 {r}: 정답! ⭐ (+10점)")\n    else:\n        print(f"라운드 {r}: 아쉽지만 정답은 {dan * r}!")\nprint(f"🏆 최종 점수: {score} / 30점")',
      remixSlots: [
        {
          line: 1,
          label: '퀴즈 쇼 이름',
          options: ['별빛 천재 퀴즈 쇼', '도전! 골든 파이', '우주 수학 챔피언십'],
        },
        {
          line: 2,
          label: '출제 단 숫자',
          options: ['3', '5', '7'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👑 Ch4 보스: 3라운드 숫자 퀴즈 쇼',
      },
    },
    reward: {
      badgeId: 'chapter-4',
      chestTier: 'chapter',
    },
  },
];
