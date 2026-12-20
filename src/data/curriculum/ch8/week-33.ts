import type { Lesson } from '@/lib/schema';

export const week33Lessons: Lesson[] = [
  {
    id: 'd225',
    day: 225,
    chapter: 8,
    week: 33,
    type: 'learn',
    title: '함수 + 터틀: 사각형 도장 만들기',
    goal: '크기 size를 매개변수로 받는 draw_square(size) 함수를 만들어 크기별 사각형을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '7장에서 배운 **함수**와 미니 터틀이 만나면 엄청난 도형 도장이 탄생해요! `def draw_square(size):`를 한 번 만들어 두면 작은 네모, 큰 네모를 한 줄로 꾹꾹 찍을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧊',
          body: '크기 조절 다이얼이 달린 네모 도장 기계로 40짜리·80짜리 네모를 차례대로 찍는 거예요!',
        },
        {
          kind: 'tip',
          body: '도형 그리기 코드를 함수로 묶으면 반복문 안에서 멋진 패턴을 만들기 정말 쉬워져요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef draw_square(size):\n    for _ in range(4): t.forward(size); t.right(90)\ndraw_square(50)\ndraw_square(90)',
      expectedOutput: '',
      notes: [
        { line: 2, text: 'size만 바꾸면 어떤 크기의 정사각형도 그릴 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '한 변 길이 size를 받아 정사각형을 그리는 draw_square(size) 함수를 완성해 40, 70, 100 크기 사각형을 차례대로 그려 보세요.',
      starterCode:
        'import minituttle as t\ndef draw_square(size):\n    for _ in range(4):\n        t.forward(____)\n        t.right(90)\n\nfor s in [40, 70, 100]:\n    draw_square(s)\nprint("네모 도장 3개!")',
      missions: [
        { id: 'm1', label: 't.forward(size)로 매개변수 사용하기' },
        { id: 'm2', label: '네모 도장 3개! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.forward\\s*\\(\\s*size\\s*\\)',
          message: 't.forward(size)로 전달받은 크기를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '네모 도장 3개!',
          trim: true,
        },
      ],
      hints: [
        '함수 매개변수 이름이 size예요.',
        '4번째 줄 빈칸에 size를 넣어 주세요.',
        '실행해서 겹겹이 커지는 3개 사각형을 확인해요!',
      ],
      solution:
        'import minituttle as t\ndef draw_square(size):\n    for _ in range(4):\n        t.forward(size)\n        t.right(90)\n\nfor s in [40, 70, 100]:\n    draw_square(s)\nprint("네모 도장 3개!")',
    },
  },
  {
    id: 'd226',
    day: 226,
    chapter: 8,
    week: 33,
    type: 'learn',
    title: '만능 다각형 함수: draw_polygon',
    goal: '변 개수 sides와 길이 length를 받아 정삼각형부터 정팔각형까지 그리는 만능 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`def draw_polygon(sides, length):` 함수에 변 개수와 길이를 넘기면 어떤 정다각형이든 뚝딱 그려 줘요! 회전 각도는 언제나 `360 / sides`랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔮',
          body: '숫자만 돌리면 삼각형·사각형·오각형·팔각형으로 변신하는 만능 도형 마법봉이에요!',
        },
        {
          kind: 'tip',
          body: 'for n in range(3, 8): draw_polygon(n, 50) 한 줄로 다섯 가지 도형을 겹쳐 그릴 수 있어요!',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef draw_polygon(sides, length):\n    for _ in range(sides): t.forward(length); t.left(360 / sides)\ndraw_polygon(3, 70)\ndraw_polygon(6, 70)',
      expectedOutput: '',
      notes: [
        { line: 3, text: 'sides번 반복하며 360 / sides도씩 회전해요.' },
      ],
    },
    practice: {
      instruction:
        'draw_polygon(sides, length) 함수를 완성해 정삼각형(3), 정사각형(4), 정오각형(5)을 모두 그려 보세요.',
      starterCode:
        'import minituttle as t\ndef draw_polygon(sides, length):\n    for _ in range(____):\n        t.forward(length)\n        t.left(360 / ____)\n\nfor n in [3, 4, 5]:\n    draw_polygon(n, 60)\nprint("다각형 3종 완성!")',
      missions: [
        { id: 'm1', label: 'sides 매개변수로 반복 횟수와 각도 계산하기' },
        { id: 'm2', label: '출발점으로 돌아와 다각형 3종 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*sides\\s*\\)[\\s\\S]*360\\s*/\\s*sides',
          message: 'range(sides)와 360 / sides를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'pyAssert',
          code: 'assert abs(t.xcor()) < 0.5 and abs(t.ycor()) < 0.5',
        },
      ],
      hints: [
        '변의 개수 매개변수 이름은 sides예요.',
        '두 빈칸 모두 sides를 넣어 주세요.',
        '실행해서 삼·사·오각형이 한 점에 모이는 그림을 확인해요!',
      ],
      solution:
        'import minituttle as t\ndef draw_polygon(sides, length):\n    for _ in range(sides):\n        t.forward(length)\n        t.left(360 / sides)\n\nfor n in [3, 4, 5]:\n    draw_polygon(n, 60)\nprint("다각형 3종 완성!")',
    },
  },
  {
    id: 'd227',
    day: 227,
    chapter: 8,
    week: 33,
    type: 'learn',
    title: '원하는 위치에 콕! 원 도장 함수',
    goal: '좌표 (x, y), 반지름 r, 색 c를 받아 색칠 원을 찍는 stamp_dot 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '매번 `penup`, `goto`, `pendown`, `begin_fill`, `end_fill`을 길게 쓰기 귀찮다면 함수 하나로 묶어 두세요! `stamp_dot(x, y, r, c)` 한 줄이면 도화지 어디든 예쁜 동그라미를 콕 찍을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔴',
          body: '위치와 색깔만 알려 주면 스티커를 척척 붙여 주는 자동 스티커 도장기예요!',
        },
        {
          kind: 'tip',
          body: '신호등, 꽃잎, 풍선 다발처럼 동그라미가 많이 나오는 그림에서 최고로 편리해요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef stamp_dot(x, y, r, c):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(c); t.begin_fill(); t.circle(r); t.end_fill()\nstamp_dot(-50, 0, 20, "빨강")\nstamp_dot(50, 0, 20, "초록")',
      expectedOutput: '',
      notes: [
        { line: 3, text: '이동부터 색칠 원 그리기까지 함수 하나로 끝내요.' },
      ],
    },
    practice: {
      instruction:
        'stamp_dot 함수를 호출해 (-60, 0) 빨강, (0, 0) 노랑, (60, 0) 초록 신호등 불빛 3개를 찍어 보세요.',
      starterCode:
        'import minituttle as t\ndef stamp_dot(x, y, r, c):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color(c); t.begin_fill(); t.circle(r); t.end_fill()\n\nstamp_dot(-60, 0, 22, "빨강")\nstamp_dot(0, 0, 22, "노랑")\nstamp_dot(____, 0, 22, ____)\nprint("신호등 완성!")',
      missions: [
        { id: 'm1', label: '(60, 0)에 초록 불빛 찍기' },
        { id: 'm2', label: '신호등 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert abs(t.xcor() - 60.0) < 0.5 and abs(t.ycor()) < 0.5',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '신호등 완성!',
          trim: true,
        },
      ],
      hints: [
        '세 번째 불빛 위치는 x좌표 60이에요.',
        '세 번째 불빛 색상은 "초록"이에요.',
        '두 빈칸에 60과 "초록"을 넣고 실행해 보세요!',
      ],
      solution:
        'import minituttle as t\ndef stamp_dot(x, y, r, c):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color(c); t.begin_fill(); t.circle(r); t.end_fill()\n\nstamp_dot(-60, 0, 22, "빨강")\nstamp_dot(0, 0, 22, "노랑")\nstamp_dot(60, 0, 22, "초록")\nprint("신호등 완성!")',
    },
  },
  {
    id: 'd228',
    day: 228,
    chapter: 8,
    week: 33,
    type: 'learn',
    title: '빙글빙글 회전 무늬: 꽃잎 패턴',
    goal: '도형을 하나 그릴 때마다 일정 각도씩 회전해 대칭 꽃무늬 패턴을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '사각형이나 원을 한 번 그리고 거북이를 살짝 돌린 뒤 다시 그리면 놀라운 **회전 꽃무늬**가 나타나요! 12장을 돌리며 그리려면 `360 / 12 = 30도`씩 회전하면 완벽한 원형 대칭이 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🌸',
          body: '도장을 한 번 찍고 종이를 30도씩 빙글 돌리며 12번 찍어 만화경 꽃을 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: '반복 횟수 k와 회전 각도 360 / k의 곱이 360도가 되면 깔끔하게 한 바퀴가 맞물려요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.color("보라")\nfor _ in range(12):\n    t.circle(45)\n    t.right(30)',
      expectedOutput: '',
      notes: [
        { line: 4, text: '원 하나를 그리고 30도씩 12번 돌려 꽃을 만들어요.' },
      ],
    },
    practice: {
      instruction:
        '사각형을 8번 돌리며 그려 팔각 바람개비 꽃무늬를 완성해 보세요. (회전 각도 360 / 8 = 45도)',
      starterCode:
        'import minituttle as t\ndef square(s):\n    for _ in range(4): t.forward(s); t.right(90)\n\nt.color("하늘")\nfor _ in range(8):\n    square(65)\n    t.right(____)\nprint("바람개비 완성!")',
      missions: [
        { id: 'm1', label: '45도(또는 360/8)씩 8번 회전하기' },
        { id: 'm2', label: '바람개비 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'right\\s*\\(\\s*(45|360\\s*/\\s*8)\\s*\\)',
          message: '8번 돌려 360도를 채우려면 45도씩 회전해야 해요!',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '바람개비 완성!',
          trim: true,
        },
      ],
      hints: [
        '360도를 8로 나누면 45도예요.',
        '8번째 줄 빈칸에 45를 넣어 주세요.',
        '실행해서 반짝이는 바람개비 무늬를 확인해요!',
      ],
      solution:
        'import minituttle as t\ndef square(s):\n    for _ in range(4): t.forward(s); t.right(90)\n\nt.color("하늘")\nfor _ in range(8):\n    square(65)\n    t.right(45)\nprint("바람개비 완성!")',
    },
  },
  {
    id: 'd229',
    day: 229,
    chapter: 8,
    week: 33,
    type: 'learn',
    title: '점점 커지는 달팽이 소용돌이',
    goal: '반복 변수 i를 이동 거리에 연결해 점점 커지는 기하학 소용돌이를 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`for i in range(30):` 안에서 앞으로 가는 거리를 `i * 4`처럼 점점 늘려 주면 달팽이 껍질 같은 **소용돌이**가 그려져요! 각도를 90도 대신 `91도`나 `89도`로 살짝 비틀면 더 신비로운 착시 아트가 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🐚',
          body: '가운데에서 출발해 한 걸음씩 보폭을 넓히며 빙글빙글 바깥으로 퍼져 나가는 달팽이 길이에요!',
        },
        {
          kind: 'tip',
          body: 'colors[i % len(colors)]를 쓰면 소용돌이가 돌 때마다 색이 알록달록 바뀌어요!',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.color("민트")\nfor i in range(1, 26):\n    t.forward(i * 4)\n    t.right(91)',
      expectedOutput: '',
      notes: [
        { line: 4, text: 'i가 1씩 커질수록 선 길이도 4씩 길어져요.' },
        { line: 5, text: '91도로 살짝 비틀면 멋지게 휘어지는 소용돌이가 돼요.' },
      ],
    },
    practice: {
      instruction:
        '4가지 색을 번갈아 바꾸며 24번 도는 알록달록 사각 소용돌이를 완성해 보세요.',
      starterCode:
        'import minituttle as t\ncolors = ["빨강", "노랑", "초록", "파랑"]\nfor i in range(24):\n    t.color(colors[i % 4])\n    t.forward(____)\n    t.right(90)\nprint("소용돌이 완성!")',
      missions: [
        { id: 'm1', label: '반복 변수 i를 이용해 선 길이 점점 늘리기' },
        { id: 'm2', label: '소용돌이 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.forward\\s*\\([^)]*i[^)]*\\)',
          message: 't.forward(i * 5)처럼 i를 넣어 선이 점점 길어지게 해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '소용돌이 완성!',
          trim: true,
        },
      ],
      hints: [
        '반복 변수 i에 숫자를 곱해 점점 길어지게 만들어요.',
        '5번째 줄 빈칸에 i * 5 또는 10 + i * 4를 넣어 보세요.',
        '실행해서 4색 달팽이 소용돌이를 감상해요!',
      ],
      solution:
        'import minituttle as t\ncolors = ["빨강", "노랑", "초록", "파랑"]\nfor i in range(24):\n    t.color(colors[i % 4])\n    t.forward(i * 5)\n    t.right(90)\nprint("소용돌이 완성!")',
    },
  },
  {
    id: 'd230',
    day: 230,
    chapter: 8,
    week: 33,
    type: 'review',
    title: '33주차 복습: 무지개 오각형 꽃',
    goal: '도형 함수와 회전 반복, 색상 리스트를 조합해 무지개 오각형 꽃을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '33주차에 배운 도형 함수와 회전 무늬를 복습해요! 오각형을 그리는 함수를 만들고 6가지 색으로 60도씩 돌리며 화려한 **무지개 오각형 꽃**을 피워 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌺',
          body: '오각형 꽃잎 도장 6개를 무지개 잉크로 번갈아 찍어 커다란 꽃 한 송이를 완성하는 거예요!',
        },
        {
          kind: 'tip',
          body: '6장을 빙 둘러 찍으려면 매번 360 / 6 = 60도씩 돌아야 해요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef penta(s):\n    for _ in range(5): t.forward(s); t.left(72)\nfor c in ["빨강", "주황", "노랑", "초록", "파랑", "보라"]:\n    t.color(c); penta(50); t.right(60)',
      expectedOutput: '',
      notes: [
        { line: 5, text: '오각형을 그리고 60도 돌려 다음 색으로 넘어가요.' },
      ],
    },
    practice: {
      instruction:
        '색상 리스트 6개를 돌며 육각형 꽃잎을 60도씩 돌려 그리는 무지개 육각형 꽃을 완성해 보세요.',
      starterCode:
        'import minituttle as t\ndef hexa(s):\n    for _ in range(6): t.forward(s); t.left(60)\n\nfor c in ["빨강", "주황", "노랑", "초록", "파랑", "보라"]:\n    t.color(c)\n    hexa(45)\n    t.right(____)\nprint("무지개 꽃 완성!")',
      missions: [
        { id: 'm1', label: '60도씩 6번 회전해 꽃 완성하기' },
        { id: 'm2', label: '무지개 꽃 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.right\\s*\\(\\s*(60|360\\s*/\\s*6)\\s*\\)',
          message: '6장 꽃잎을 한 바퀴 채우려면 60도씩 회전해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '무지개 꽃 완성!',
          trim: true,
        },
      ],
      hints: [
        '색이 6개이므로 한 바퀴 360도를 6으로 나눠요.',
        '8번째 줄 빈칸에 60을 넣어 주세요.',
        '실행해서 화려한 무지개 육각형 꽃을 확인해요!',
      ],
      solution:
        'import minituttle as t\ndef hexa(s):\n    for _ in range(6): t.forward(s); t.left(60)\n\nfor c in ["빨강", "주황", "노랑", "초록", "파랑", "보라"]:\n    t.color(c)\n    hexa(45)\n    t.right(60)\nprint("무지개 꽃 완성!")',
    },
  },
  {
    id: 'd231',
    day: 231,
    chapter: 8,
    week: 33,
    type: 'project',
    title: '놀이: 만화경 꽃무늬 패턴 아트',
    goal: '다각형 함수와 회전 각도, 색 리스트를 조합해 나만의 만화경 패턴 작품을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '33주차 놀이 데이예요! 도형 변 개수, 꽃잎 개수, 크기를 바꿀 때마다 완전히 새로운 예술 작품이 탄생하는 **만화경 꽃무늬 패턴 아트**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '💠',
          body: '숫자 몇 개만 바꾸면 수십 가지 보석 무늬를 그려 주는 디지털 만화경이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 도형 변 개수(sides), 꽃잎 수(petals), 크기 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'sides = 5\npetals = 12\nsize = 55\nimport minituttle as t\ncolors = ["분홍", "주황", "노랑", "민트", "하늘", "보라"]\nt.pensize(2)\ndef poly(n, length):\n    for _ in range(n): t.forward(length); t.left(360 / n)\nfor i in range(petals):\n    t.color(colors[i % len(colors)])\n    poly(sides, size)\n    t.right(360 / petals)\nprint(f"💠 {sides}각형 × {petals}장 만화경 완성!")',
      expectedOutput: '💠 5각형 × 12장 만화경 완성!',
      notes: [
        { line: 7, text: '만능 다각형 함수로 꽃잎 한 장을 그려요.' },
        { line: 12, text: '360 / petals도씩 돌려 완벽한 대칭을 만들어요.' },
      ],
    },
    practice: {
      instruction:
        '변 개수(sides), 꽃잎 수(petals), 크기(size)를 바꿔 나만의 만화경 아트를 완성해 보세요.',
      starterCode:
        'sides = 5\npetals = 12\nsize = 55\nimport minituttle as t\ncolors = ["분홍", "주황", "노랑", "민트", "하늘", "보라"]\nt.pensize(2)\ndef poly(n, length):\n    for _ in range(n): t.forward(length); t.left(360 / n)\nfor i in range(petals):\n    t.color(colors[i % len(colors)])\n    poly(sides, size)\n    t.right(360 / petals)\nprint(f"💠 {sides}각형 × {petals}장 만화경 완성!")',
      missions: [
        { id: 'm1', label: '만화경 패턴 코드 오류 없이 실행하기' },
        { id: 'm2', label: '변 개수·꽃잎 수·크기 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 sides를 3, 4, 6으로 바꾸면 꽃잎 모양이 완전히 달라져요!',
        '2번째 줄 petals를 18이나 24로 바꾸면 촘촘한 보석 무늬가 돼요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'sides = 6\npetals = 18\nsize = 50\nimport minituttle as t\ncolors = ["분홍", "주황", "노랑", "민트", "하늘", "보라"]\nt.pensize(2)\ndef poly(n, length):\n    for _ in range(n): t.forward(length); t.left(360 / n)\nfor i in range(petals):\n    t.color(colors[i % len(colors)])\n    poly(sides, size)\n    t.right(360 / petals)\nprint(f"💠 {sides}각형 × {petals}장 만화경 완성!")',
    },
    project: {
      level: 'extend',
      baseCode:
        'sides = 5\npetals = 12\nsize = 55\nimport minituttle as t\ncolors = ["분홍", "주황", "노랑", "민트", "하늘", "보라"]\nt.pensize(2)\ndef poly(n, length):\n    for _ in range(n): t.forward(length); t.left(360 / n)\nfor i in range(petals):\n    t.color(colors[i % len(colors)])\n    poly(sides, size)\n    t.right(360 / petals)\nprint(f"💠 {sides}각형 × {petals}장 만화경 완성!")',
      remixSlots: [
        {
          line: 1,
          label: '도형 변 개수',
          options: ['3', '4', '6'],
        },
        {
          line: 2,
          label: '꽃잎 수',
          options: ['8', '18', '24'],
        },
        {
          line: 3,
          label: '도형 크기',
          options: ['40', '50', '65'],
        },
      ],
      showcase: {
        kind: 'canvas',
        title: '만화경 꽃무늬 아트',
      },
    },
  },
];
