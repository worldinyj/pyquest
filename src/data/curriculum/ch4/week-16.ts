import type { Lesson } from '@/lib/schema';

/**
 * Chapter 4 · Week 16 (Day 106~112)
 * 개념 계획: 별 계단 → 거꾸로 별 계단 → 피라미드 별 → 중첩 for 네모 도장 → 미니 구구단표 / 복습 / 별빛 탑 빌더
 */
export const ch4Week16Lessons: Lesson[] = [
  {
    id: 'd106',
    day: 106,
    chapter: 4,
    week: 16,
    type: 'learn',
    title: '별(*)로 계단 모양 찍기',
    goal: '문자열 곱셈("*" * i)과 for 문으로 점점 커지는 별 계단을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서는 `"*" * 3`처럼 글자에 숫자를 곱하면 `"***"`로 반복돼요. `for i in range(1, 5):`와 합치면 멋진 별 계단이 뚝딱 완성된답니다!',
        },
        {
          kind: 'analogy',
          emoji: '⭐',
          body: '1층에 별 1개, 2층에 별 2개씩 차례대로 쌓아 올리는 별빛 계단이에요!',
        },
        {
          kind: 'tip',
          body: '별 대신 "▲"나 "#" 같은 다른 기호로 바꿔도 재미있는 도형을 만들 수 있어요.',
        },
      ],
    },
    example: {
      code: 'for i in range(1, 4):\n    print("*" * i)',
      expectedOutput: '*\n**\n***',
      notes: [
        { line: 2, text: 'i가 1, 2, 3일 때 별이 1개, 2개, 3개 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'for와 "*" * i를 사용해 1개부터 5개까지 올라가는 별 계단을 출력해 보세요.',
      starterCode: 'for i in range(1, ____):\n    print(____)',
      missions: [
        { id: 'm1', label: 'range(1, 6)과 "*" * i 사용하기' },
        { id: 'm2', label: '5층 별 계단 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '["\']\\*["\']\\s*\\*\\s*i',
          message: '"*" * i 로 별 개수를 늘려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '*\n**\n***\n****\n*****',
          trim: true,
        },
      ],
      hints: [
        '1부터 5까지 반복하려면 range(1, 6)을 써요.',
        'print() 안에는 "*" * i 를 넣어 주세요.',
        'range(1, 6) 과 print("*" * i) 로 완성해 보세요.',
      ],
      solution: 'for i in range(1, 6):\n    print("*" * i)',
    },
  },
  {
    id: 'd107',
    day: 107,
    chapter: 4,
    week: 16,
    type: 'learn',
    title: '거꾸로 내려오는 별 계단',
    goal: 'range(시작, 0, -1)과 "*" * i로 점점 줄어드는 별 계단을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '이번에는 위에서 아래로 별 개수가 줄어드는 역삼각형 계단이에요! `range(4, 0, -1)`로 `i`가 `4, 3, 2, 1` 순서로 내려오게 만들면 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🌠',
          body: '별똥별 꼬리가 처음엔 굵고 끝으로 갈수록 가늘어지는 모양을 그리는 거예요!',
        },
        {
          kind: 'tip',
          body: '거꾸로 반복할 때 간격 -1을 꼭 써 주어야 숫자가 줄어들어요.',
        },
      ],
    },
    example: {
      code: 'for i in range(3, 0, -1):\n    print("*" * i)',
      expectedOutput: '***\n**\n*',
      notes: [
        { line: 1, text: 'i가 3, 2, 1 순서로 줄어들어요.' },
      ],
    },
    practice: {
      instruction:
        '4개부터 1개까지 줄어드는 거꾸로 별 계단을 출력해 보세요.',
      starterCode: 'for i in range(____, 0, -1):\n    print("*" * i)',
      missions: [
        { id: 'm1', label: 'range(4, 0, -1) 사용하기' },
        { id: 'm2', label: '****부터 *까지 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*4\\s*,\\s*0\\s*,\\s*-1\\s*\\)',
          message: 'range(4, 0, -1) 로 4부터 1까지 줄여 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '****\n***\n**\n*',
          trim: true,
        },
      ],
      hints: [
        '4개부터 시작해야 하므로 첫 번째 빈칸에 4를 넣어요.',
        'range(4, 0, -1)은 4, 3, 2, 1을 차례대로 만들어요.',
        '빈칸에 4를 넣고 실행해 보세요.',
      ],
      solution: 'for i in range(4, 0, -1):\n    print("*" * i)',
    },
  },
  {
    id: 'd108',
    day: 108,
    chapter: 4,
    week: 16,
    type: 'learn',
    title: '가운데 정렬 피라미드 별 만들기',
    goal: '빈칸(" ")과 별("*")의 개수를 함께 계산해 대칭 피라미드를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '별 앞에 빈칸을 `" " * (rows - i)`만큼 붙이고, 별을 `"*" * (2 * i - 1)`개 찍으면 좌우가 똑같은 피라미드가 돼요! 빈칸과 별 개수의 규칙을 눈으로 확인해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⛺',
          body: '캠핑 텐트를 세울 때 꼭대기는 뾰족하게 1개, 아래로 갈수록 양쪽으로 2개씩 넓히는 거예요!',
        },
        {
          kind: 'tip',
          body: '2 * i - 1 식은 i가 1, 2, 3일 때 홀수 1, 3, 5를 차례대로 만들어 줘요.',
        },
      ],
    },
    example: {
      code: 'rows = 3\nfor i in range(1, rows + 1):\n    spaces = " " * (rows - i)\n    stars = "*" * (2 * i - 1)\n    print(spaces + stars)',
      expectedOutput: '  *\n ***\n*****',
      notes: [
        { line: 3, text: '위층일수록 왼쪽에 빈칸을 더 많이 넣어요.' },
        { line: 4, text: '별 개수가 1, 3, 5개씩 홀수로 늘어나요.' },
      ],
    },
    practice: {
      instruction:
        'rows = 4일 때 4층 피라미드 별을 출력하도록 stars 계산식을 완성해 보세요.',
      starterCode:
        'rows = 4\nfor i in range(1, rows + 1):\n    spaces = " " * (rows - i)\n    stars = "*" * (____)\n    print(spaces + stars)',
      missions: [
        { id: 'm1', label: '2 * i - 1 식 완성하기' },
        { id: 'm2', label: '4층 피라미드 별 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '2\\s*\\*\\s*i\\s*-\\s*1',
          message: '홀수 개수를 만드는 2 * i - 1 식을 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '   *\n  ***\n *****\n*******\n',
          trim: false,
        },
      ],
      hints: [
        '1층에 1개, 2층에 3개, 3층에 5개, 4층에 7개가 필요해요.',
        '2 * i - 1을 쓰면 1, 3, 5, 7이 차례대로 만들어져요.',
        '빈칸에 2 * i - 1을 넣고 실행해 보세요.',
      ],
      solution:
        'rows = 4\nfor i in range(1, rows + 1):\n    spaces = " " * (rows - i)\n    stars = "*" * (2 * i - 1)\n    print(spaces + stars)',
    },
  },
  {
    id: 'd109',
    day: 109,
    chapter: 4,
    week: 16,
    type: 'learn',
    title: 'for 안에 또 for: 네모 도장 찍기',
    goal: '중첩 for 반복문과 end="" 옵션으로 가로·세로 네모 격자를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`for` 안에 또 `for`를 넣으면 바깥 반복이 **줄(행)**, 안쪽 반복이 **칸(열)**을 만들어요. `print("#", end="")`처럼 `end=""`를 쓰면 줄을 바꾸지 않고 옆으로 이어서 찍어요!',
        },
        {
          kind: 'analogy',
          emoji: '🧱',
          body: '가로로 벽돌을 한 줄 쭉 쌓은 뒤, 다음 층으로 올라가 다시 한 줄 쌓는 레고 조립이에요!',
        },
        {
          kind: 'tip',
          body: '안쪽 반복이 끝난 뒤 빈 print()를 한 번 호출해야 다음 줄로 내려가요.',
        },
      ],
    },
    example: {
      code: 'for r in range(2):\n    for c in range(3):\n        print("#", end="")\n    print()',
      expectedOutput: '###\n###',
      notes: [
        { line: 1, text: '바깥 for는 세로 2줄을 만들어요.' },
        { line: 2, text: '안쪽 for는 가로로 #을 3번 찍어요.' },
      ],
    },
    practice: {
      instruction:
        '중첩 for 문으로 세로 3줄, 가로 4칸의 "*" 네모 도장을 출력해 보세요.',
      starterCode:
        'for r in range(____):\n    for c in range(____):\n        print("*", end="")\n    print()',
      missions: [
        { id: 'm1', label: '바깥 range(3), 안쪽 range(4) 완성하기' },
        { id: 'm2', label: '3줄 x 4칸 별 네모 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*3\\s*\\)[\\s\\S]*range\\s*\\(\\s*4\\s*\\)',
          message: '세로 3줄(range(3)), 가로 4칸(range(4))으로 채워 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '****\n****\n****',
          trim: true,
        },
      ],
      hints: [
        '바깥 for가 세로 줄 수(3), 안쪽 for가 가로 칸 수(4)예요.',
        '첫 빈칸에 3, 두 번째 빈칸에 4를 넣어 주세요.',
        'range(3)과 range(4)로 완성하고 실행해 보세요.',
      ],
      solution:
        'for r in range(3):\n    for c in range(4):\n        print("*", end="")\n    print()',
    },
  },
  {
    id: 'd110',
    day: 110,
    chapter: 4,
    week: 16,
    type: 'learn',
    title: '중첩 for로 미니 구구단표 만들기',
    goal: '중첩 반복문으로 2단과 3단을 한꺼번에 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '바깥 `for`가 단(`dan`)을 바꾸고, 안쪽 `for`가 곱하는 수(`i`)를 바꾸면 단 몇 줄의 코드로 여러 단의 구구단표를 한 번에 뽑을 수 있어요!',
        },
        {
          kind: 'analogy',
          emoji: '📖',
          body: '바깥 시곗바늘이 1시간 움직일 때 안쪽 분침이 한 바퀴 도는 것과 똑같은 원리예요!',
        },
        {
          kind: 'tip',
          body: '바깥 변수(dan)와 안쪽 변수(i)는 서로 다른 이름을 써야 헷갈리지 않아요.',
        },
      ],
    },
    example: {
      code: 'for dan in range(2, 4):\n    for i in range(1, 3):\n        print(f"{dan}x{i}={dan * i}")',
      expectedOutput: '2x1=2\n2x2=4\n3x1=3\n3x2=6',
      notes: [
        { line: 1, text: 'dan이 2일 때 안쪽이 다 돌고, 다음으로 dan이 3이 돼요.' },
      ],
    },
    practice: {
      instruction:
        '중첩 for 문으로 2단과 3단의 1~3 곱셈(총 6줄)을 "2x1=2" 형식으로 출력해 보세요.',
      starterCode:
        'for dan in range(2, ____):\n    for i in range(1, ____):\n        print(f"{dan}x{i}={dan * i}")',
      missions: [
        { id: 'm1', label: 'range(2, 4)와 range(1, 4) 완성하기' },
        { id: 'm2', label: '2단·3단 각 1~3까지 6줄 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*2\\s*,\\s*4\\s*\\)[\\s\\S]*range\\s*\\(\\s*1\\s*,\\s*4\\s*\\)',
          message: 'range(2, 4) 와 range(1, 4) 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '2x1=2\n2x2=4\n2x3=6\n3x1=3\n3x2=6\n3x3=9',
          trim: true,
        },
      ],
      hints: [
        '2단과 3단만 나오려면 range(2, 4)예요.',
        '1부터 3까지 곱하려면 range(1, 4)예요.',
        '두 빈칸 모두 4를 넣어 실행해 보세요.',
      ],
      solution:
        'for dan in range(2, 4):\n    for i in range(1, 4):\n        print(f"{dan}x{i}={dan * i}")',
    },
  },
  {
    id: 'd111',
    day: 111,
    chapter: 4,
    week: 16,
    type: 'review',
    title: '16주차 복습: 숫자 계단 만들기',
    goal: '반복문과 문자열 곱셈을 활용해 숫자 계단 패턴을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '16주차 패턴 그리기를 복습해요! `str(i) * i`를 쓰면 1층에는 `"1"`, 2층에는 `"22"`, 3층에는 `"333"`처럼 숫자 계단을 만들 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔢',
          body: '층 번호 숫자 블록을 그 층 개수만큼 쌓아 올리는 숫자 탑이에요!',
        },
        {
          kind: 'tip',
          body: '숫자 i에 바로 i를 곱하면 수학 곱셈이 되므로 str(i)로 글자로 바꾼 뒤 곱해요.',
        },
      ],
    },
    example: {
      code: 'for i in range(1, 4):\n    print(str(i) * i)',
      expectedOutput: '1\n22\n333',
      notes: [
        { line: 2, text: 'str(i)를 i번 반복해 글자 계단을 만들어요.' },
      ],
    },
    practice: {
      instruction:
        'for와 str(i) * i를 사용해 1, 22, 333, 4444의 4층 숫자 계단을 출력해 보세요.',
      starterCode: 'for i in range(1, ____):\n    print(____)',
      missions: [
        { id: 'm1', label: 'str(i) * i 패턴 사용하기' },
        { id: 'm2', label: '1, 22, 333, 4444 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'str\\s*\\(\\s*i\\s*\\)\\s*\\*\\s*i',
          message: 'str(i) * i 형태로 숫자 글자를 반복해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n22\n333\n4444',
          trim: true,
        },
      ],
      hints: [
        '1부터 4까지 나오려면 range(1, 5)를 써요.',
        'print() 안에는 str(i) * i 를 넣어 주세요.',
        'range(1, 5) 와 print(str(i) * i) 로 완성해 보세요.',
      ],
      solution: 'for i in range(1, 5):\n    print(str(i) * i)',
    },
  },
  {
    id: 'd112',
    day: 112,
    chapter: 4,
    week: 16,
    type: 'project',
    title: '놀이: 나만의 별빛 탑 빌더',
    goal: '높이와 장식 기호를 골라 반짝이는 대칭 별빛 탑을 출력하는 작품을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '16주차 놀이 데이예요! 탑의 높이와 장식 기호, 꼭대기 장식을 마음대로 골라 나만의 **별빛 탑**을 하늘 높이 쌓아 올려 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎄',
          body: '크리스마스트리처럼 꼭대기에 별을 얹고 층층이 반짝이는 나만의 ASCII 아트 탑이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 높이, 꼭대기 장식, 벽돌 기호 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'height = 4\ntop = "🌟"\nbrick = "*"\nprint(" " * (height - 1) + top)\nfor i in range(1, height + 1):\n    print(" " * (height - i) + brick * (2 * i - 1))\nprint(" " * (height - 1) + "|")',
      expectedOutput: '   🌟\n   *\n  ***\n *****\n*******\n   |',
      notes: [
        { line: 1, text: '별빛 탑을 몇 층으로 쌓을지 숫자를 바꿔 보세요.' },
        { line: 2, text: '탑 꼭대기에 올릴 이모지를 골라 보세요.' },
        { line: 3, text: '탑 몸체를 채울 기호(*, #, ^ 등)를 바꿔 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 높이(height), 꼭대기 장식(top), 기호(brick) 중 한 곳 이상을 바꿔 나만의 별빛 탑을 완성해 보세요!',
      starterCode:
        'height = 4\ntop = "🌟"\nbrick = "*"\nprint(" " * (height - 1) + top)\nfor i in range(1, height + 1):\n    print(" " * (height - i) + brick * (2 * i - 1))\nprint(" " * (height - 1) + "|")',
      missions: [
        { id: 'm1', label: '오류 없이 별빛 탑 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 탑으로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 height를 6으로 키우거나 3번째 줄 brick을 "#"으로 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 새로운 별빛 탑이 완성돼요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'height = 6\ntop = "👑"\nbrick = "#"\nprint(" " * (height - 1) + top)\nfor i in range(1, height + 1):\n    print(" " * (height - i) + brick * (2 * i - 1))\nprint(" " * (height - 1) + "|")',
    },
    project: {
      level: 'remix',
      baseCode:
        'height = 4\ntop = "🌟"\nbrick = "*"\nprint(" " * (height - 1) + top)\nfor i in range(1, height + 1):\n    print(" " * (height - i) + brick * (2 * i - 1))\nprint(" " * (height - 1) + "|")',
      remixSlots: [
        {
          line: 1,
          label: '탑 높이(층)',
          options: ['5', '6', '7'],
        },
        {
          line: 2,
          label: '꼭대기 장식',
          options: ['👑', '🚀', '💎'],
        },
        {
          line: 3,
          label: '탑 기호',
          options: ['#', '^', '+'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🌟 나만의 별빛 탑 빌더',
      },
    },
  },
];
