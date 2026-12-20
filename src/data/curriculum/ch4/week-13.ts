import type { Lesson } from '@/lib/schema';

/**
 * Chapter 4 · Week 13 (Day 85~91)
 * 개념 계획: 첫 for+range(n) → i로 0부터 세기 → range(시작,끝) → range 간격 → 거꾸로 카운트다운 / 복습 / 로켓 발사 카운트다운
 */
export const ch4Week13Lessons: Lesson[] = [
  {
    id: 'd085',
    day: 85,
    chapter: 4,
    week: 13,
    type: 'learn',
    title: '첫 for 반복문과 range()',
    goal: 'for i in range(n):으로 같은 명령을 원하는 횟수만큼 반복할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '똑같은 `print()`를 여러 번 복사해 쓰지 않아도 `for i in range(3):`을 쓰면 들여쓰기한 코드를 자동으로 3번 반복해 줘요.',
        },
        {
          kind: 'analogy',
          emoji: '🔁',
          body: '회전목마가 정해진 바퀴 수만큼 신나게 빙글빙글 도는 반복 마법이에요!',
        },
        {
          kind: 'tip',
          body: 'if처럼 for 줄 끝에도 콜론(:)을 꼭 붙이고, 반복할 줄은 4칸 들여쓰기해요.',
        },
      ],
    },
    example: {
      code: 'for i in range(3):\n    print("안녕 파이!")',
      expectedOutput: '안녕 파이!\n안녕 파이!\n안녕 파이!',
      notes: [
        { line: 1, text: 'range(3)은 안쪽 코드를 3번 반복하게 해 줘요.' },
        { line: 2, text: '들여쓰기된 print()가 3번 실행돼요.' },
      ],
    },
    practice: {
      instruction:
        'for와 range()를 사용해 "파이팅!"을 4번 출력해 보세요.',
      starterCode: 'for i in range(____):\n    print("파이팅!")',
      missions: [
        { id: 'm1', label: 'for와 range(4)로 반복문 만들기' },
        { id: 'm2', label: '파이팅!을 4줄 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*4\\s*\\)\\s*:',
          message: 'for i in range(4): 형태로 4번 반복해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이팅!\n파이팅!\n파이팅!\n파이팅!',
          trim: true,
        },
      ],
      hints: [
        '4번 반복하려면 range() 괄호 안에 숫자 4를 넣어요.',
        'for i in range(4): 로 빈칸을 채워 주세요.',
        '채운 뒤 ▶ 실행으로 4줄이 나오는지 확인해 보세요.',
      ],
      solution: 'for i in range(4):\n    print("파이팅!")',
    },
    reward: {
      badgeId: 'first-loop',
    },
  },
  {
    id: 'd086',
    day: 86,
    chapter: 4,
    week: 13,
    type: 'learn',
    title: '반복 변수 i는 0부터 시작해요',
    goal: 'range(n)이 0부터 n-1까지의 숫자를 차례대로 만들어 줌을 이해하고 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`range(5)`는 `0, 1, 2, 3, 4` 다섯 개의 숫자를 순서대로 `i` 상자에 넣어 줘요. 파이썬은 언제나 0부터 숫자를 세기 시작한다는 점이 중요해요!',
        },
        {
          kind: 'analogy',
          emoji: '🔢',
          body: '0번부터 번호표가 적힌 기차 칸을 차례대로 한 칸씩 지나가는 거예요!',
        },
        {
          kind: 'tip',
          body: '반복 변수 이름은 i 대신 num이나 step처럼 내가 원하는 이름으로 지어도 돼요.',
        },
      ],
    },
    example: {
      code: 'for i in range(4):\n    print(i)',
      expectedOutput: '0\n1\n2\n3',
      notes: [
        { line: 2, text: 'i가 0, 1, 2, 3으로 바뀌며 한 줄씩 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'for와 range(5)를 사용해 0부터 4까지 한 줄에 하나씩 출력해 보세요.',
      starterCode: 'for i in range(____):\n    print(____)',
      missions: [
        { id: 'm1', label: 'range(5)로 반복 변수 i 출력하기' },
        { id: 'm2', label: '0부터 4까지 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+i\\s+in\\s+range\\s*\\(\\s*5\\s*\\)',
          message: 'for i in range(5): 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '0\n1\n2\n3\n4',
          trim: true,
        },
      ],
      hints: [
        '0, 1, 2, 3, 4는 모두 5개 숫자이므로 range(5)를 써요.',
        'print() 안에는 따옴표 없이 변수 i를 넣어 주세요.',
        'for i in range(5): 와 print(i) 로 완성해 보세요.',
      ],
      solution: 'for i in range(5):\n    print(i)',
    },
  },
  {
    id: 'd087',
    day: 87,
    chapter: 4,
    week: 13,
    type: 'learn',
    title: 'range(시작, 끝)으로 1부터 세기',
    goal: 'range(start, stop)으로 원하는 시작 숫자부터 끝-1까지 반복할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '1부터 세고 싶을 때는 `range(1, 6)`처럼 시작과 끝 숫자를 함께 적어요. 이때 **끝 숫자 바로 앞(5)까지만** 나온다는 규칙을 꼭 기억해 주세요!',
        },
        {
          kind: 'analogy',
          emoji: '🏃',
          body: '1번 출발선에서 뛰기 시작해 6번 문 바로 앞(5번)에서 딱 멈추는 달리기 코스예요!',
        },
        {
          kind: 'tip',
          body: '1부터 N까지 세려면 끝 자리에 N + 1을 넣으면 돼요. (예: 1~5는 range(1, 6))',
        },
      ],
    },
    example: {
      code: 'for day in range(1, 4):\n    print(f"Day {day} 완료!")',
      expectedOutput: 'Day 1 완료!\nDay 2 완료!\nDay 3 완료!',
      notes: [
        { line: 1, text: 'range(1, 4)는 1, 2, 3을 차례대로 만들어요.' },
      ],
    },
    practice: {
      instruction:
        'range(시작, 끝)을 사용해 1부터 5까지 숫자를 한 줄에 하나씩 출력해 보세요.',
      starterCode: 'for n in range(____, ____):\n    print(n)',
      missions: [
        { id: 'm1', label: 'range(1, 6) 사용하기' },
        { id: 'm2', label: '1부터 5까지 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)',
          message: '1부터 5까지 나오려면 range(1, 6)을 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n2\n3\n4\n5',
          trim: true,
        },
      ],
      hints: [
        '시작 숫자는 1이에요.',
        '끝 숫자는 포함되지 않으므로 5까지 나오려면 6을 적어야 해요.',
        'range(1, 6) 으로 완성해 보세요.',
      ],
      solution: 'for n in range(1, 6):\n    print(n)',
    },
  },
  {
    id: 'd088',
    day: 88,
    chapter: 4,
    week: 13,
    type: 'learn',
    title: 'range(시작, 끝, 간격) 뛰어 세기',
    goal: 'range의 세 번째 숫자로 2씩, 3씩 뛰어 세며 반복할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`range(2, 11, 2)`처럼 세 번째 숫자를 넣으면 그 간격만큼 껑충껑충 뛰어 세어요. 2부터 10까지 짝수만 뽑거나 5씩 건너뛸 때 아주 편리해요!',
        },
        {
          kind: 'analogy',
          emoji: '🐸',
          body: '개구리가 징검다리를 한 번에 두 칸씩 껑충껑충 뛰어 건너는 모습이에요!',
        },
        {
          kind: 'tip',
          body: '간격을 생략하면 기본값은 1씩 증가하는 것이에요.',
        },
      ],
    },
    example: {
      code: 'for n in range(2, 9, 2):\n    print(n)',
      expectedOutput: '2\n4\n6\n8',
      notes: [
        { line: 1, text: '2부터 8까지 2씩 커지며 반복해요.' },
      ],
    },
    practice: {
      instruction:
        'range()의 간격을 이용해 1부터 9까지의 홀수(1, 3, 5, 7, 9)를 출력해 보세요.',
      starterCode: 'for n in range(1, 10, ____):\n    print(n)',
      missions: [
        { id: 'm1', label: 'range(1, 10, 2) 사용하기' },
        { id: 'm2', label: '1, 3, 5, 7, 9 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*1\\s*,\\s*10\\s*,\\s*2\\s*\\)',
          message: 'range(1, 10, 2) 로 2씩 뛰어 세어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n3\n5\n7\n9',
          trim: true,
        },
      ],
      hints: [
        '1에서 3, 5, 7, 9로 가려면 매번 2씩 커져야 해요.',
        '세 번째 빈칸에 숫자 2를 넣어 주세요.',
        'range(1, 10, 2) 로 완성하고 실행해 보세요.',
      ],
      solution: 'for n in range(1, 10, 2):\n    print(n)',
    },
  },
  {
    id: 'd089',
    day: 89,
    chapter: 4,
    week: 13,
    type: 'learn',
    title: '거꾸로 세는 카운트다운',
    goal: '간격에 음수(-1)를 넣어 큰 수에서 작은 수로 거꾸로 셀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`range(5, 0, -1)`처럼 간격에 `-1`을 넣으면 `5, 4, 3, 2, 1`처럼 거꾸로 줄어들어요. 끝 숫자 `0`은 포함되지 않아서 딱 1에서 멈춘답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🚀',
          body: '우주선 발사 전 "5, 4, 3, 2, 1, 발사!"를 외치는 카운트다운 시계예요!',
        },
        {
          kind: 'tip',
          body: '거꾸로 셀 때는 시작 숫자가 끝 숫자보다 커야 해요.',
        },
      ],
    },
    example: {
      code: 'for sec in range(3, 0, -1):\n    print(sec)\nprint("출발!")',
      expectedOutput: '3\n2\n1\n출발!',
      notes: [
        { line: 1, text: '3에서 1까지 1씩 줄어들어요.' },
        { line: 3, text: '들여쓰기가 없으므로 반복이 끝난 뒤 한 번만 실행돼요.' },
      ],
    },
    practice: {
      instruction:
        'range(5, 0, -1)을 사용해 5부터 1까지 거꾸로 출력한 뒤 마지막에 "발사!"를 출력해 보세요.',
      starterCode: 'for sec in range(____, ____, ____):\n    print(sec)\nprint("발사!")',
      missions: [
        { id: 'm1', label: 'range(5, 0, -1)로 거꾸로 세기' },
        { id: 'm2', label: '5, 4, 3, 2, 1, 발사! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*5\\s*,\\s*0\\s*,\\s*-1\\s*\\)',
          message: 'range(5, 0, -1) 형태로 거꾸로 세어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '5\n4\n3\n2\n1\n발사!',
          trim: true,
        },
      ],
      hints: [
        '5부터 시작해 1까지 내려가려면 끝 숫자를 0으로 적어요.',
        '1씩 줄어들어야 하니 간격은 -1이에요.',
        'range(5, 0, -1) 로 빈칸을 채워 보세요.',
      ],
      solution: 'for sec in range(5, 0, -1):\n    print(sec)\nprint("발사!")',
    },
  },
  {
    id: 'd090',
    day: 90,
    chapter: 4,
    week: 13,
    type: 'review',
    title: '13주차 복습: range() 마법 퀴즈',
    goal: 'range(시작, 끝, 간격)을 활용해 원하는 숫자 규칙을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '13주차에 배운 `for`와 `range()` 세 가지 형태를 복습해요. 10부터 40까지 10씩 커지는 점수 안내 문구를 반복문으로 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎯',
          body: '10점, 20점, 30점, 40점 계단을 한 번에 쭉 만들어 주는 자동 계단기예요!',
        },
        {
          kind: 'tip',
          body: '40까지 출력하려면 끝 숫자는 40보다 큰 41(또는 50)을 넣어야 해요.',
        },
      ],
    },
    example: {
      code: 'for p in range(5, 20, 5):\n    print(f"{p}점")',
      expectedOutput: '5점\n10점\n15점',
      notes: [
        { line: 1, text: '5부터 15까지 5씩 증가해요.' },
      ],
    },
    practice: {
      instruction:
        'for와 range()를 사용해 10점, 20점, 30점, 40점을 차례대로 출력해 보세요.',
      starterCode: 'for p in range(____, ____, ____):\n    print(f"{p}점")',
      missions: [
        { id: 'm1', label: 'for와 10씩 증가하는 range() 사용하기' },
        { id: 'm2', label: '10점~40점 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+p\\s+in\\s+range\\s*\\(\\s*10\\s*,\\s*(?:41|50)\\s*,\\s*10\\s*\\)',
          message: 'range(10, 41, 10) 또는 range(10, 50, 10)을 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '10점\n20점\n30점\n40점',
          trim: true,
        },
      ],
      hints: [
        '시작은 10, 간격은 10이에요.',
        '40이 포함되려면 끝 자리에 41이나 50을 넣어야 해요.',
        'range(10, 41, 10) 으로 완성해 보세요.',
      ],
      solution: 'for p in range(10, 41, 10):\n    print(f"{p}점")',
    },
  },
  {
    id: 'd091',
    day: 91,
    chapter: 4,
    week: 13,
    type: 'project',
    title: '놀이: 로켓 발사 카운트다운',
    goal: '거꾸로 반복문으로 로켓 이름과 카운트다운을 출력하는 발사 관제실을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '13주차 놀이 데이예요! 내가 이름 붙인 우주 로켓을 카운트다운과 함께 우주로 쏘아 올리는 **로켓 발사 관제실**을 꾸며 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '🛸',
          body: '나만의 우주 센터에서 발사 버튼을 누르는 카운트다운 전광판이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 로켓 이름이나 시작 카운트 숫자 중 한 곳만 바꿔도 미션 통과예요.',
        },
      ],
    },
    example: {
      code: 'rocket = "파이호"\nstart = 5\nprint(f"🚀 {rocket} 발사 준비!")\nfor sec in range(start, 0, -1):\n    print(f"⏱️ {sec}...")\nprint(f"🔥 {rocket} 우주로 발사 성공!")',
      expectedOutput:
        '🚀 파이호 발사 준비!\n⏱️ 5...\n⏱️ 4...\n⏱️ 3...\n⏱️ 2...\n⏱️ 1...\n🔥 파이호 우주로 발사 성공!',
      notes: [
        { line: 1, text: '내가 만든 우주 로켓의 멋진 이름을 지어 주세요.' },
        { line: 2, text: '몇 초부터 카운트다운할지 정할 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 로켓 이름이나 카운트다운 시작 초를 한 곳 이상 바꿔 나만의 발사 관제실을 실행해 보세요!',
      starterCode:
        'rocket = "파이호"\nstart = 5\nprint(f"🚀 {rocket} 발사 준비!")\nfor sec in range(start, 0, -1):\n    print(f"⏱️ {sec}...")\nprint(f"🔥 {rocket} 우주로 발사 성공!")',
      missions: [
        { id: 'm1', label: '오류 없이 로켓 카운트다운 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 rocket 이름이나 2번째 줄 start 숫자를 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 멋진 로켓으로 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'rocket = "별빛익스프레스호"\nstart = 3\nprint(f"🚀 {rocket} 발사 준비!")\nfor sec in range(start, 0, -1):\n    print(f"⏱️ {sec}...")\nprint(f"🔥 {rocket} 우주로 발사 성공!")',
    },
    project: {
      level: 'remix',
      baseCode:
        'rocket = "파이호"\nstart = 5\nprint(f"🚀 {rocket} 발사 준비!")\nfor sec in range(start, 0, -1):\n    print(f"⏱️ {sec}...")\nprint(f"🔥 {rocket} 우주로 발사 성공!")',
      remixSlots: [
        {
          line: 1,
          label: '로켓 이름',
          options: ['별빛익스프레스호', '무지개우주선', '번개탐험호'],
        },
        {
          line: 2,
          label: '카운트다운 초',
          options: ['3', '7', '10'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🚀 로켓 발사 카운트다운',
      },
    },
  },
];
