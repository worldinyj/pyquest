import type { Lesson } from '@/lib/schema';

export const week31Lessons: Lesson[] = [
  {
    id: 'd211',
    day: 211,
    chapter: 8,
    week: 31,
    type: 'learn',
    title: '미니 터틀 인사하기: 앞으로 걷기',
    goal: 'minituttle 모듈을 불러와 forward()로 거북이를 앞으로 이동시켜 선을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '거북이 화랑에 오신 걸 환영해요! `import minituttle as t`로 꼬마 거북이를 부른 뒤 `forward(거리)`를 실행하면 거북이가 앞으로 걸어가며 선을 그린답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🐢',
          body: '배에 사인펜을 단 귀여운 거북이 로봇에게 "앞으로 80걸음 걸어가!"라고 명령하는 거예요!',
        },
        {
          kind: 'tip',
          body: '거북이는 처음에 가운데(0, 0)에서 오른쪽(동쪽)을 바라보고 출발해요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.forward(80)\nprint(t.xcor())',
      expectedOutput: '80.0',
      notes: [
        { line: 1, text: '미니 터틀 모듈에 짧은 별명 t를 붙여요.' },
        { line: 2, text: '오른쪽으로 80만큼 직선을 그려요.' },
      ],
    },
    practice: {
      instruction:
        '거북이를 앞으로 100만큼 이동시켜 선을 그리고 현재 x좌표(100.0)를 출력해 보세요.',
      starterCode: 'import minituttle as t\nt.forward(____)\nprint(t.xcor())',
      missions: [
        { id: 'm1', label: 'forward(100)으로 100만큼 이동하기' },
        { id: 'm2', label: '거북이 x좌표 100.0 확인하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert t.xcor() == 100.0 and t.ycor() == 0.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '100.0',
          trim: true,
        },
      ],
      hints: [
        '앞으로 100만큼 가려면 괄호 안에 100을 넣어요.',
        '2번째 줄 빈칸에 100을 적어 주세요.',
        '실행해서 캔버스에 그려진 선과 100.0을 확인해요!',
      ],
      solution: 'import minituttle as t\nt.forward(100)\nprint(t.xcor())',
    },
  },
  {
    id: 'd212',
    day: 212,
    chapter: 8,
    week: 31,
    type: 'learn',
    title: '방향 틀기: right()와 left()',
    goal: 'right(각도)와 left(각도)로 거북이의 방향을 꺾어 ㄱ자 모양을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`right(90)`은 시계 방향(오른쪽)으로 90도 돌고, `left(90)`은 반시계 방향(왼쪽)으로 90도 돌아요! 앞으로 걷기와 방향 틀기를 번갈아 쓰면 어떤 꺾은선도 그릴 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧭',
          body: '미로를 걸어가는 탐험가에게 "직진! 오른쪽으로 90도 회전! 다시 직진!"이라고 안내하는 거예요!',
        },
        {
          kind: 'tip',
          body: '회전 명령은 제자리에서 고개만 돌리므로 그다음에 forward()를 써야 선이 그려져요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.forward(60)\nt.left(90)\nt.forward(60)\nprint(t.xcor(), t.ycor())',
      expectedOutput: '60.0 60.0',
      notes: [
        { line: 3, text: '왼쪽으로 90도 돌아 위쪽(북쪽)을 바라봐요.' },
        { line: 4, text: '위쪽으로 60만큼 올라가 (60, 60)에 도착해요.' },
      ],
    },
    practice: {
      instruction:
        '앞으로 80 간 뒤 오른쪽으로 90도 돌아 다시 80 내려가 ㄱ자 모양을 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.forward(80)\nt.____(90)\nt.forward(80)\nprint(t.xcor(), t.ycor())',
      missions: [
        { id: 'm1', label: '오른쪽으로 90도 회전하기' },
        { id: 'm2', label: '도착 좌표 80.0 -80.0 확인하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert t.xcor() == 80.0 and t.ycor() == -80.0 and t.heading() == 270.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '80.0 -80.0',
          trim: true,
        },
      ],
      hints: [
        '오른쪽으로 돌 때는 right(90)을 써요.',
        '3번째 줄 빈칸에 right를 적어 주세요.',
        '실행해서 ㄱ자 모양과 80.0 -80.0을 확인해요.',
      ],
      solution:
        'import minituttle as t\nt.forward(80)\nt.right(90)\nt.forward(80)\nprint(t.xcor(), t.ycor())',
    },
  },
  {
    id: 'd213',
    day: 213,
    chapter: 8,
    week: 31,
    type: 'learn',
    title: '굵은 선과 뒷걸음질: pensize와 backward',
    goal: 'pensize()로 선 굵기를 조절하고 backward()로 거북이를 뒤로 이동시킬 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`pensize(숫자)`를 쓰면 얇은 연필부터 굵은 매직펜까지 선 굵기를 바꿀 수 있어요! `backward(거리)`는 고개 방향은 그대로 둔 채 뒤로 뒷걸음질하며 선을 그린답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🖍️',
          body: '얇은 볼펜을 두꺼운 크레파스로 바꿔 긋고, 뒤로 쓱쓱 후진해 선을 연장하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'pensize()는 1부터 24까지 숫자를 넣을 수 있고, 선을 긋기 전에 미리 바꿔야 적용돼요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.pensize(8)\nt.forward(50)\nt.backward(100)\nprint(t.xcor())',
      expectedOutput: '-50.0',
      notes: [
        { line: 2, text: '선 굵기를 8로 두껍게 바꿔요.' },
        { line: 4, text: '50에서 뒤로 100만큼 가서 -50에 멈춰요.' },
      ],
    },
    practice: {
      instruction:
        '선 굵기를 6으로 바꾸고 앞으로 40 갔다가 뒤로 100 이동해 x좌표 -60.0에 도착해 보세요.',
      starterCode:
        'import minituttle as t\nt.pensize(6)\nt.forward(40)\nt.____(100)\nprint(t.xcor())',
      missions: [
        { id: 'm1', label: 'backward(100)으로 뒷걸음질하기' },
        { id: 'm2', label: '-60.0 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert t.xcor() == -60.0 and t.heading() == 0.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '-60.0',
          trim: true,
        },
      ],
      hints: [
        '뒤로 이동하는 명령은 backward예요.',
        '4번째 줄 빈칸에 backward를 적어 주세요.',
        '실행해서 굵은 선과 -60.0을 확인해 보세요.',
      ],
      solution:
        'import minituttle as t\nt.pensize(6)\nt.forward(40)\nt.backward(100)\nprint(t.xcor())',
    },
  },
  {
    id: 'd214',
    day: 214,
    chapter: 8,
    week: 31,
    type: 'learn',
    title: '알록달록 펜 색 바꾸기: color()',
    goal: 'color()에 한글 색 이름이나 색상 코드를 넣어 알록달록한 선을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '미니 터틀의 `color()`는 `"빨강"`, `"파랑"`, `"노랑"`, `"초록"` 같은 친숙한 한글 색 이름도 찰떡같이 알아들어요! `#2B7FFF` 같은 색상 코드도 쓸 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎨',
          body: '거북이에게 물감 팔레트를 건네주고 "이번엔 빨강, 다음엔 파랑으로 그려 줘!"라고 부탁하는 거예요!',
        },
        {
          kind: 'tip',
          body: '선마다 color()를 바꿔 주면 한 줄 안에서도 무지개처럼 색이 바뀌는 그림을 그릴 수 있어요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nfor c in ["빨강", "노랑", "파랑"]:\n    t.color(c)\n    t.forward(40)\nprint("3색 선 완성!")',
      expectedOutput: '3색 선 완성!',
      notes: [
        { line: 2, text: '색 이름 리스트를 돌며 색을 바꿔요.' },
      ],
    },
    practice: {
      instruction:
        '색을 "초록"으로 바꾸고 선 굵기 5로 앞으로 90만큼 그려 "초록 선 완성!"을 출력해 보세요.',
      starterCode:
        'import minituttle as t\nt.color(____)\nt.pensize(5)\nt.forward(90)\nprint("초록 선 완성!")',
      missions: [
        { id: 'm1', label: 't.color("초록")으로 색 바꾸기' },
        { id: 'm2', label: '앞으로 90 이동하고 초록 선 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.color\\s*\\(\\s*["\']초록["\']\\s*\\)',
          message: 't.color("초록")으로 초록색을 골라 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'pyAssert',
          code: 'assert t.xcor() == 90.0',
        },
      ],
      hints: [
        '색 이름은 따옴표로 감싼 문자열이에요.',
        '2번째 줄 빈칸에 "초록"을 넣어 주세요.',
        '실행해서 초록색 선을 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.color("초록")\nt.pensize(5)\nt.forward(90)\nprint("초록 선 완성!")',
    },
  },
  {
    id: 'd215',
    day: 215,
    chapter: 8,
    week: 31,
    type: 'learn',
    title: 'for 반복으로 정사각형 그리기',
    goal: 'for 반복문과 forward(80), right(90)을 조합해 4줄 만에 정사각형을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '정사각형은 "앞으로 가고 90도 돌기"를 **4번 반복**하면 완성돼요! 8줄을 일일이 쓰는 대신 `for _ in range(4):`를 쓰면 깔끔하고 멋지게 그려진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🟦',
          body: '네모 운동장 트랙의 네 모퉁이를 똑같이 4번 돌아 출발점으로 돌아오는 달리기예요!',
        },
        {
          kind: 'tip',
          body: '90도씩 4번 돌면 360도가 되어 거북이가 정확히 출발점(0, 0)과 처음 방향으로 돌아와요!',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nprint(round(t.xcor()), round(t.ycor()))',
      expectedOutput: '0 0',
      notes: [
        { line: 2, text: '4번 반복해 네 변을 모두 그려요.' },
      ],
    },
    practice: {
      instruction:
        'for 반복문으로 한 변이 100인 파란색 정사각형을 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.color("파랑")\nfor _ in range(____):\n    t.forward(100)\n    t.right(____)\nprint("정사각형 완성!")',
      missions: [
        { id: 'm1', label: 'range(4)와 right(90) 완성하기' },
        { id: 'm2', label: '출발점 (0, 0)으로 돌아오기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*4\\s*\\)[\\s\\S]*right\\s*\\(\\s*90\\s*\\)',
          message: '4번 반복하고 매번 90도 돌아야 정사각형이 돼요!',
        },
        {
          missionId: 'm2',
          type: 'pyAssert',
          code: 'assert abs(t.xcor()) < 0.1 and abs(t.ycor()) < 0.1',
        },
      ],
      hints: [
        '정사각형은 변이 4개이므로 range(4)예요.',
        '각 모퉁이 회전 각도는 90도예요.',
        '두 빈칸에 4와 90을 넣고 실행해 보세요.',
      ],
      solution:
        'import minituttle as t\nt.color("파랑")\nfor _ in range(4):\n    t.forward(100)\n    t.right(90)\nprint("정사각형 완성!")',
    },
  },
  {
    id: 'd216',
    day: 216,
    chapter: 8,
    week: 31,
    type: 'review',
    title: '31주차 복습: 정삼각형 그리기',
    goal: '3번 반복과 120도 회전으로 정삼각형을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '31주차에 배운 이동, 회전, 색상, 반복문을 복습해요! 정삼각형은 변이 3개이고 한 바퀴 360도를 3으로 나눈 **120도**씩 회전하면 딱 닫힌 삼각형이 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔺',
          body: '거북이가 60도가 아니라 바깥쪽 각도 120도를 돌아야 뾰족한 삼각형이 완성돼요!',
        },
        {
          kind: 'tip',
          body: '정삼각형 회전 각도 = 360 / 3 = 120도! 꼭 기억해 두세요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.color("주황")\nfor _ in range(3):\n    t.forward(90)\n    t.left(120)',
      expectedOutput: '',
      notes: [
        { line: 5, text: '왼쪽으로 120도씩 3번 돌아 정삼각형을 그려요.' },
      ],
    },
    practice: {
      instruction:
        '색 리스트 ["빨강", "초록", "파랑"]을 이용해 변마다 색이 다른 한 변 100짜리 정삼각형을 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.pensize(4)\nfor c in ["빨강", "초록", "파랑"]:\n    t.color(c)\n    t.forward(100)\n    t.left(____)\nprint("알록달록 삼각형!")',
      missions: [
        { id: 'm1', label: '120도 회전해 정삼각형 닫기' },
        { id: 'm2', label: '알록달록 삼각형! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert abs(t.xcor()) < 0.5 and abs(t.ycor()) < 0.5',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '알록달록 삼각형!',
          trim: true,
        },
      ],
      hints: [
        '정삼각형은 360을 3으로 나눈 각도만큼 돌아야 해요.',
        '6번째 줄 빈칸에 120을 넣어 주세요.',
        '실행해서 3색 정삼각형을 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.pensize(4)\nfor c in ["빨강", "초록", "파랑"]:\n    t.color(c)\n    t.forward(100)\n    t.left(120)\nprint("알록달록 삼각형!")',
    },
  },
  {
    id: 'd217',
    day: 217,
    chapter: 8,
    week: 31,
    type: 'project',
    title: '놀이: 나만의 무지개 계단',
    goal: '반복문과 색깔 리스트, 90도 회전으로 알록달록한 무지개 계단을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '31주차 놀이 데이예요! 7가지 무지개 색으로 한 칸씩 올라가는 **무지개 계단**을 거북이 화랑에 그려 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌈',
          body: '하늘나라로 올라가는 알록달록한 무지개 계단을 거북이가 성큼성큼 그려 주는 거예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 계단 크기나 선 굵기 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'step_size = 24\npen_w = 5\nimport minituttle as t\ncolors = ["빨강", "주황", "노랑", "초록", "하늘", "파랑", "보라"]\nt.penup()\nt.goto(-90, -80)\nt.pendown()\nt.pensize(pen_w)\nfor c in colors:\n    t.color(c)\n    t.forward(step_size)\n    t.left(90)\n    t.forward(step_size)\n    t.right(90)\nprint("🌈 무지개 계단 완성!")',
      expectedOutput: '🌈 무지개 계단 완성!',
      notes: [
        { line: 11, text: '오른쪽으로 한 칸, 위로 한 칸씩 계단을 올려 그려요.' },
      ],
    },
    practice: {
      instruction:
        '계단 크기(step_size)나 선 굵기(pen_w)를 바꿔 나만의 무지개 계단을 그려 보세요.',
      starterCode:
        'step_size = 24\npen_w = 5\nimport minituttle as t\ncolors = ["빨강", "주황", "노랑", "초록", "하늘", "파랑", "보라"]\nt.penup()\nt.goto(-90, -80)\nt.pendown()\nt.pensize(pen_w)\nfor c in colors:\n    t.color(c)\n    t.forward(step_size)\n    t.left(90)\n    t.forward(step_size)\n    t.right(90)\nprint("🌈 무지개 계단 완성!")',
      missions: [
        { id: 'm1', label: '무지개 계단 오류 없이 실행하기' },
        { id: 'm2', label: '계단 크기나 선 굵기를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 step_size를 18이나 28로 바꿔 보세요.',
        '2번째 줄 pen_w를 8로 바꾸면 두툼한 계단이 돼요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'step_size = 28\npen_w = 8\nimport minituttle as t\ncolors = ["빨강", "주황", "노랑", "초록", "하늘", "파랑", "보라"]\nt.penup()\nt.goto(-90, -80)\nt.pendown()\nt.pensize(pen_w)\nfor c in colors:\n    t.color(c)\n    t.forward(step_size)\n    t.left(90)\n    t.forward(step_size)\n    t.right(90)\nprint("🌈 무지개 계단 완성!")',
    },
    project: {
      level: 'remix',
      baseCode:
        'step_size = 24\npen_w = 5\nimport minituttle as t\ncolors = ["빨강", "주황", "노랑", "초록", "하늘", "파랑", "보라"]\nt.penup()\nt.goto(-90, -80)\nt.pendown()\nt.pensize(pen_w)\nfor c in colors:\n    t.color(c)\n    t.forward(step_size)\n    t.left(90)\n    t.forward(step_size)\n    t.right(90)\nprint("🌈 무지개 계단 완성!")',
      remixSlots: [
        {
          line: 1,
          label: '계단 한 칸 크기',
          options: ['18', '28', '32'],
        },
        {
          line: 2,
          label: '선 굵기',
          options: ['3', '8', '12'],
        },
      ],
      showcase: {
        kind: 'canvas',
        title: '무지개 계단',
      },
    },
  },
];
