import type { Lesson } from '@/lib/schema';

/**
 * Chapter 4 · Week 15 (Day 99~105)
 * 개념 계획: while 기본 → 저금통 목표 모으기 → break → continue → 무한반복 고치기 / 복습 / 3·6·9 박수 게임기
 */
export const ch4Week15Lessons: Lesson[] = [
  {
    id: 'd099',
    day: 99,
    chapter: 4,
    week: 15,
    type: 'learn',
    title: '조건이 참인 동안: while 반복문',
    goal: 'while 조건:을 써서 조건이 참인 동안 코드를 반복할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`while 조건:`은 조건이 `True`인 동안 계속 반복해요. 반복 안에서 변숫값을 꼭 바꿔 주어야 언젠가 조건이 `False`가 되어 깔끔하게 멈춘답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⏳',
          body: '"배가 고픈 동안 계속 한 숟가락씩 먹기"처럼 끝날 조건이 될 때까지 반복하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'while 안의 n += 1을 빼먹으면 조건이 영원히 참이 되어 무한 반복에 빠져요.',
        },
      ],
    },
    example: {
      code: 'n = 1\nwhile n <= 3:\n    print(n)\n    n += 1',
      expectedOutput: '1\n2\n3',
      notes: [
        { line: 2, text: 'n이 3 이하인 동안 계속 실행돼요.' },
        { line: 4, text: 'n을 1씩 키워 4가 되면 멈춰요.' },
      ],
    },
    practice: {
      instruction:
        'while 반복문을 완성해 1부터 4까지 한 줄에 하나씩 출력해 보세요.',
      starterCode: 'n = 1\nwhile ____:\n    print(n)\n    n += 1',
      missions: [
        { id: 'm1', label: 'while n <= 4: 조건 작성하기' },
        { id: 'm2', label: '1, 2, 3, 4 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'while\\s+n\\s*(?:<=\\s*4|<\\s*5)\\s*:',
          message: 'while n <= 4: 형태로 조건을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n2\n3\n4',
          trim: true,
        },
      ],
      hints: [
        'n이 4 이하일 때까지 반복해야 하니 n <= 4를 써요.',
        '2번째 줄 빈칸에 n <= 4를 넣어 주세요.',
        'while n <= 4: 로 완성하고 실행해 보세요.',
      ],
      solution: 'n = 1\nwhile n <= 4:\n    print(n)\n    n += 1',
    },
  },
  {
    id: 'd100',
    day: 100,
    chapter: 4,
    week: 15,
    type: 'learn',
    title: 'Day 100! 저금통 목표 금액 모으기',
    goal: 'while로 목표 금액에 도달할 때까지 며칠 걸리는지 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '와, 벌써 100일째 탐험이에요! 몇 번 반복해야 할지 미리 모르고 **목표에 도달할 때까지** 돌릴 때는 `for`보다 `while`이 훨씬 자연스러워요.',
        },
        {
          kind: 'analogy',
          emoji: '🎉',
          body: '목표 금액 100코인이 될 때까지 매일 25코인씩 저금하며 며칠 걸리는지 세는 저금통이에요!',
        },
        {
          kind: 'tip',
          body: 'while saved < 100: 은 아직 100보다 적을 때 계속 저금하고, 100 이상이 되면 멈춰요.',
        },
      ],
    },
    example: {
      code: 'saved, days = 0, 0\nwhile saved < 100:\n    saved += 25\n    days += 1\nprint(f"{days}일 만에 {saved}코인!")',
      expectedOutput: '4일 만에 100코인!',
      notes: [
        { line: 2, text: '100코인이 될 때까지 반복해요.' },
        { line: 4, text: '하루가 지날 때마다 days를 1씩 올려요.' },
      ],
    },
    practice: {
      instruction:
        '매일 20코인씩 모아 100코인 이상이 되려면 며칠 걸리는지 계산해 "5일 완료!"를 출력해 보세요.',
      starterCode:
        'saved = 0\ndays = 0\nwhile ____:\n    saved += 20\n    days += 1\nprint(f"{days}일 완료!")',
      missions: [
        { id: 'm1', label: 'while saved < 100: 조건 작성하기' },
        { id: 'm2', label: '5일 완료! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'while\\s+saved\\s*<\\s*100\\s*:',
          message: 'while saved < 100: 으로 목표 조건을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '5일 완료!',
          trim: true,
        },
      ],
      hints: [
        '모은 돈(saved)이 100보다 작은 동안 계속 저금해야 해요.',
        '3번째 줄 빈칸에 saved < 100을 써 주세요.',
        'while saved < 100: 으로 완성하면 5일 완료!가 나와요.',
      ],
      solution:
        'saved = 0\ndays = 0\nwhile saved < 100:\n    saved += 20\n    days += 1\nprint(f"{days}일 완료!")',
    },
  },
  {
    id: 'd101',
    day: 101,
    chapter: 4,
    week: 15,
    type: 'learn',
    title: '목표를 찾으면 즉시 멈춤: break',
    goal: 'break 명령어로 반복문 도중 원하는 순간에 바로 빠져나올 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '반복문이 아직 남아 있더라도 보물을 찾았을 때 바로 멈추고 싶으면 `break`를 써요. `break`를 만나면 그 즉시 반복문 바깥으로 쏙 빠져나온답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🛑',
          body: '숨바꼭질에서 친구를 찾자마자 "찾았다!" 외치고 탐색을 바로 끝내는 비상 정지 버튼이에요!',
        },
        {
          kind: 'tip',
          body: 'break는 보통 if 조건문과 짝을 이루어 "특정 조건일 때 멈추기"로 사용해요.',
        },
      ],
    },
    example: {
      code: 'for n in range(1, 10):\n    print(n)\n    if n == 3:\n        break',
      expectedOutput: '1\n2\n3',
      notes: [
        { line: 4, text: 'n이 3이 되면 4~9는 돌지 않고 즉시 종료해요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 10까지 출력하다가 n이 4가 되면 break로 반복을 멈춰 1, 2, 3, 4만 출력해 보세요.',
      starterCode:
        'for n in range(1, 11):\n    print(n)\n    if n == 4:\n        ____',
      missions: [
        { id: 'm1', label: 'break 명령어 사용하기' },
        { id: 'm2', label: '1, 2, 3, 4만 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\bbreak\\b',
          message: 'if n == 4: 아래에 break를 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n2\n3\n4',
          trim: true,
        },
      ],
      hints: [
        '반복문을 즉시 빠져나오는 파이썬 키워드는 break예요.',
        '4번째 줄 빈칸에 break를 적어 주세요.',
        '들여쓰기 8칸을 유지한 채 실행해 보세요.',
      ],
      solution:
        'for n in range(1, 11):\n    print(n)\n    if n == 4:\n        break',
    },
  },
  {
    id: 'd102',
    day: 102,
    chapter: 4,
    week: 15,
    type: 'learn',
    title: '이번 차례만 건너뛰기: continue',
    goal: 'continue로 특정 차례만 건너뛰고 다음 반복을 이어 갈 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`continue`는 반복을 끝내지 않고 **이번 한 번만 아래 코드를 건너뛴 뒤** 다음 차례로 넘어가요. 특정 숫자나 장애물만 피해서 실행할 때 딱이에요.',
        },
        {
          kind: 'analogy',
          emoji: '🦘',
          body: '물웅덩이(특정 숫자)만 깡충 뛰어넘고 계속 앞으로 달려가는 거예요!',
        },
        {
          kind: 'tip',
          body: 'break는 반복 자체를 끝내고, continue는 이번 차례만 건너뛴다는 차이가 있어요.',
        },
      ],
    },
    example: {
      code: 'for n in range(1, 5):\n    if n == 3:\n        continue\n    print(n)',
      expectedOutput: '1\n2\n4',
      notes: [
        { line: 3, text: '3일 때만 print(n)을 건너뛰고 4로 넘어가요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 5까지 반복하면서 숫자 2만 continue로 건너뛰어 1, 3, 4, 5를 출력해 보세요.',
      starterCode:
        'for n in range(1, 6):\n    if n == 2:\n        ____\n    print(n)',
      missions: [
        { id: 'm1', label: 'continue 명령어 사용하기' },
        { id: 'm2', label: '2를 빼고 1, 3, 4, 5 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\bcontinue\\b',
          message: 'if n == 2: 아래에 continue를 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n3\n4\n5',
          trim: true,
        },
      ],
      hints: [
        '이번 차례만 건너뛰는 키워드는 continue예요.',
        '3번째 줄 빈칸에 continue를 적어 주세요.',
        '실행해서 2가 빠진 1, 3, 4, 5가 나오는지 확인해 보세요.',
      ],
      solution:
        'for n in range(1, 6):\n    if n == 2:\n        continue\n    print(n)',
    },
  },
  {
    id: 'd103',
    day: 103,
    chapter: 4,
    week: 15,
    type: 'learn',
    title: '무한 반복 조심! 종료 조건 고치기',
    goal: 'while 반복문이 끝나지 않는 원인을 찾아 변수가 올바르게 변하도록 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`while`에서 조건에 쓰인 변수가 반대 방향으로 움직이거나 변하지 않으면 멈추지 않는 **무한 반복**이 생겨요. 실행 전에 "이 변수가 결국 멈춤 조건에 다다르는가?" 꼭 확인해요!',
        },
        {
          kind: 'analogy',
          emoji: '🧭',
          body: '도착점(0)으로 가야 하는데 반대로 숫자가 커지기만 하면 영원히 도착할 수 없어요!',
        },
        {
          kind: 'tip',
          body: '파이 탐험대는 무한 반복이 생겨도 2초 뒤에 안전하게 멈춰 주니 걱정하지 말고 고쳐 봐요.',
        },
      ],
    },
    example: {
      code: 'hp = 3\nwhile hp > 0:\n    print(f"체력 {hp}")\n    hp -= 1',
      expectedOutput: '체력 3\n체력 2\n체력 1',
      notes: [
        { line: 4, text: 'hp가 1씩 줄어야 0이 되었을 때 깔끔하게 멈춰요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 while 조건 방향이 반대로 되어 있어 한 번도 실행되지 않아요. count가 0보다 클 동안 3, 2, 1을 출력하고 멈추도록 고쳐 보세요.',
      starterCode: 'count = 3\nwhile count < 0:\n    print(count)\n    count -= 1',
      missions: [
        { id: 'm1', label: 'while count > 0: 으로 종료 조건 고치기' },
        { id: 'm2', label: '3, 2, 1 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'while\\s+count\\s*>\\s*0\\s*:',
          message: 'while count > 0: 으로 조건 부등호 방향을 고쳐 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3\n2\n1',
          trim: true,
        },
      ],
      hints: [
        'count가 3으로 시작하므로 count < 0은 처음부터 거짓이에요.',
        '0보다 큰 동안 반복해야 하므로 while count > 0: 으로 바꿔 주세요.',
        '2번째 줄의 <를 >로 고치고 실행해 보세요.',
      ],
      solution: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1',
    },
  },
  {
    id: 'd104',
    day: 104,
    chapter: 4,
    week: 15,
    type: 'review',
    title: '15주차 복습: while · break · continue',
    goal: 'break와 continue의 차이를 구분해 원하는 숫자만 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '15주차에 배운 `while`, `break`, `continue`를 정리해요. 짝수는 건너뛰고(`continue`), 숫자가 7을 넘으면 멈추는(`break`) 코드를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🚦',
          body: '특정 칸은 점프(continue)하고, 결승선에서는 딱 멈추는(break) 장애물 달리기예요!',
        },
        {
          kind: 'tip',
          body: 'continue는 아래 줄을 건너뛰고, break는 반복문 전체를 종료해요.',
        },
      ],
    },
    example: {
      code: 'for n in range(1, 10):\n    if n > 5:\n        break\n    if n % 2 == 1:\n        print(n)',
      expectedOutput: '1\n3\n5',
      notes: [
        { line: 3, text: '5를 넘으면 즉시 종료해요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 10까지 돌면서 짝수는 continue로 건너뛰고, n이 7이면 break로 멈춰 1, 3, 5만 출력해 보세요.',
      starterCode:
        'for n in range(1, 11):\n    if n == 7:\n        ____\n    if n % 2 == 0:\n        ____\n    print(n)',
      missions: [
        { id: 'm1', label: 'break와 continue 알맞은 자리에 넣기' },
        { id: 'm2', label: '1, 3, 5 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'break[\\s\\S]*continue',
          message: 'n == 7 아래에 break, 짝수 아래에 continue를 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n3\n5',
          trim: true,
        },
      ],
      hints: [
        '7에서 멈추려면 첫 번째 빈칸에 break를 써요.',
        '짝수만 건너뛰려면 두 번째 빈칸에 continue를 써요.',
        '위에는 break, 아래에는 continue를 넣고 실행해 보세요.',
      ],
      solution:
        'for n in range(1, 11):\n    if n == 7:\n        break\n    if n % 2 == 0:\n        continue\n    print(n)',
    },
  },
  {
    id: 'd105',
    day: 105,
    chapter: 4,
    week: 15,
    type: 'project',
    title: '놀이: 3·6·9 박수 게임기',
    goal: '반복문과 조건문으로 3·6·9가 들어간 숫자마다 박수를 치는 게임기를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '15주차 놀이 데이예요! 1부터 내가 정한 숫자까지 차례대로 세면서 3, 6, 9가 나오면 "짝! 👏"을 외치는 **3·6·9 박수 게임기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '👏',
          body: '쉬는 시간에 친구들과 하던 3·6·9 게임을 파이썬이 척척 진행해 주는 놀이 기계예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 끝 숫자나 박수 소리 중 한 곳만 바꿔 실행해도 미션 통과예요.',
        },
      ],
    },
    example: {
      code: 'limit = 10\nclap = "짝! 👏"\nfor n in range(1, limit + 1):\n    s = str(n)\n    if "3" in s or "6" in s or "9" in s:\n        print(clap)\n    else:\n        print(n)',
      expectedOutput: '1\n2\n짝! 👏\n4\n5\n짝! 👏\n7\n8\n짝! 👏\n10',
      notes: [
        { line: 1, text: '어디까지 숫자를 셀지 정할 수 있어요.' },
        { line: 2, text: '3·6·9일 때 외칠 재미있는 박수 문구로 바꿔 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 끝 숫자(limit)나 박수 소리(clap) 중 한 곳 이상을 바꿔 나만의 3·6·9 게임기를 실행해 보세요!',
      starterCode:
        'limit = 10\nclap = "짝! 👏"\nfor n in range(1, limit + 1):\n    s = str(n)\n    if "3" in s or "6" in s or "9" in s:\n        print(clap)\n    else:\n        print(n)',
      missions: [
        { id: 'm1', label: '오류 없이 3·6·9 게임기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 limit을 15나 20으로 늘려 보세요.',
        '2번째 줄 clap 문구를 "찰싹! 🥁" 같은 말로 바꿔도 재미있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'limit = 15\nclap = "짜잔! 🥁"\nfor n in range(1, limit + 1):\n    s = str(n)\n    if "3" in s or "6" in s or "9" in s:\n        print(clap)\n    else:\n        print(n)',
    },
    project: {
      level: 'remix',
      baseCode:
        'limit = 10\nclap = "짝! 👏"\nfor n in range(1, limit + 1):\n    s = str(n)\n    if "3" in s or "6" in s or "9" in s:\n        print(clap)\n    else:\n        print(n)',
      remixSlots: [
        {
          line: 1,
          label: '끝 숫자',
          options: ['12', '15', '20'],
        },
        {
          line: 2,
          label: '박수 소리',
          options: ['짜잔! 🥁', '파이 박수! 🎉', '반짝! ⭐'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👏 3·6·9 박수 게임기',
      },
    },
  },
];
