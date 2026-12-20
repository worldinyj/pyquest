import type { Lesson } from '@/lib/schema';

export const week32Lessons: Lesson[] = [
  {
    id: 'd218',
    day: 218,
    chapter: 8,
    week: 32,
    type: 'learn',
    title: '정다각형의 비밀: 360 / n 공식',
    goal: '360 / n 회전 공식을 사용해 정오각형과 정육각형을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '정다각형을 그릴 때는 변의 개수 `n`번 반복하고, 매번 `360 / n`도씩 회전하면 돼요! 정오각형은 `72도`, 정육각형은 `60도`씩 돌면 정확히 제자리로 돌아온답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔷',
          body: '피자 한 판(360도)을 변의 개수만큼 똑같이 나누어 회전하는 마법 수학 공식이에요!',
        },
        {
          kind: 'tip',
          body: 'n만 바꾸면 삼각형(3)부터 십각형(10)까지 어떤 정다각형도 바로 그릴 수 있어요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nn = 5\nfor _ in range(n):\n    t.forward(65)\n    t.left(360 / n)',
      expectedOutput: '',
      notes: [
        { line: 5, text: '360 / 5 = 72도씩 5번 돌아 정오각형을 그려요.' },
      ],
    },
    practice: {
      instruction:
        '변수 n을 6으로 두고 360 / n 공식으로 한 변이 60인 정육각형을 그려 보세요.',
      starterCode:
        'import minituttle as t\nn = 6\nt.color("민트")\nfor _ in range(n):\n    t.forward(60)\n    t.left(____)\nprint("정육각형 완성!")',
      missions: [
        { id: 'm1', label: '360 / n 각도로 회전하기' },
        { id: 'm2', label: '출발점으로 돌아와 정육각형 닫기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '360\\s*/\\s*n|60',
          message: '360 / n (또는 60)도씩 회전해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'pyAssert',
          code: 'assert abs(t.xcor()) < 0.5 and abs(t.ycor()) < 0.5',
        },
      ],
      hints: [
        '정n각형의 회전 각도는 360 / n이에요.',
        '6번째 줄 빈칸에 360 / n 을 넣어 주세요.',
        '실행해서 깔끔한 벌집 모양 정육각형을 확인해요!',
      ],
      solution:
        'import minituttle as t\nn = 6\nt.color("민트")\nfor _ in range(n):\n    t.forward(60)\n    t.left(360 / n)\nprint("정육각형 완성!")',
    },
  },
  {
    id: 'd219',
    day: 219,
    chapter: 8,
    week: 32,
    type: 'learn',
    title: '동그라미와 반원: circle()',
    goal: 'circle(반지름)으로 원을 그리고, 두 번째 값에 180을 넣어 반원을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`circle(반지름)` 한 줄이면 거북이가 매끈한 동그라미를 빙글 그려 줘요! `circle(50, 180)`처럼 두 번째 숫자로 각도를 넣으면 예쁜 반원이나 호도 그릴 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⭕',
          body: '컴퍼스 바늘을 꽂고 360도 한 바퀴 돌리면 원, 180도 반 바퀴만 돌리면 웃는 입 모양 반원이 돼요!',
        },
        {
          kind: 'tip',
          body: '반지름이 양수면 왼쪽(위쪽)으로, 음수면 오른쪽(아래쪽)으로 원을 그려요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.color("분홍")\nt.circle(45)\nt.color("파랑")\nt.circle(25, 180)',
      expectedOutput: '',
      notes: [
        { line: 3, text: '반지름 45짜리 완전한 원을 그려요.' },
        { line: 5, text: '반지름 25짜리 반원(180도)만 그려요.' },
      ],
    },
    practice: {
      instruction:
        '반지름 50인 원과 반지름 30인 원을 차례대로 그리고 "동그라미 2개!"를 출력해 보세요.',
      starterCode:
        'import minituttle as t\nt.color("하늘")\nt.circle(50)\nt.color("파랑")\nt.____(30)\nprint("동그라미 2개!")',
      missions: [
        { id: 'm1', label: 't.circle(30)으로 작은 원 그리기' },
        { id: 'm2', label: '동그라미 2개! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.circle\\s*\\(\\s*30\\s*\\)',
          message: 't.circle(30)으로 반지름 30짜리 원을 그려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '동그라미 2개!',
          trim: true,
        },
      ],
      hints: [
        '원을 그리는 명령은 circle이에요.',
        '5번째 줄 빈칸에 circle을 넣어 주세요.',
        '실행해서 겹쳐진 두 동그라미를 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.color("하늘")\nt.circle(50)\nt.color("파랑")\nt.circle(30)\nprint("동그라미 2개!")',
    },
  },
  {
    id: 'd220',
    day: 220,
    chapter: 8,
    week: 32,
    type: 'learn',
    title: '펜 들고 순간이동: penup, goto, pendown',
    goal: 'penup()으로 펜을 들고 goto(x, y)로 이동한 뒤 pendown()으로 새 위치에서 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '떨어진 곳에 새 그림을 그리려면 `penup()`으로 펜을 종이에서 떼고 `goto(x, y)`로 이동해요! 도착한 뒤에는 꼭 `pendown()`으로 펜을 다시 내려야 선이 그려진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '✈️',
          body: '색연필을 살짝 들고(penup) 다른 자리로 날아간(goto) 다음 다시 종이에 대고(pendown) 그리는 거예요!',
        },
        {
          kind: 'tip',
          body: 'goto(x, y)에서 x는 좌우(오른쪽이 +), y는 상하(위쪽이 +) 좌표예요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.circle(25)\nt.penup(); t.goto(80, 0); t.pendown()\nt.circle(25)\nprint(t.xcor(), t.isdown())',
      expectedOutput: '80.0 True',
      notes: [
        { line: 3, text: '펜을 들고 (80, 0)으로 이동한 뒤 다시 펜을 내려요.' },
      ],
    },
    practice: {
      instruction:
        '펜을 들고 (-60, 40)으로 이동한 뒤 펜을 내려 반지름 30인 원을 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.____()\nt.goto(-60, 40)\nt.____()\nt.circle(30)\nprint(t.xcor(), t.ycor(), t.isdown())',
      missions: [
        { id: 'm1', label: 'penup()과 pendown() 순서대로 쓰기' },
        { id: 'm2', label: '-60.0 40.0 True 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.penup\\s*\\(\\s*\\)[\\s\\S]*t\\.goto\\s*\\(\\s*-60\\s*,\\s*40\\s*\\)[\\s\\S]*t\\.pendown\\s*\\(\\s*\\)',
          message: 'penup() → goto(-60, 40) → pendown() 순서로 써 주세요.',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '-60.0 40.0 True',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄은 펜을 드는 penup이에요.',
        '4번째 줄은 펜을 내리는 pendown이에요.',
        '두 빈칸을 채우고 실행해 보세요!',
      ],
      solution:
        'import minituttle as t\nt.penup()\nt.goto(-60, 40)\nt.pendown()\nt.circle(30)\nprint(t.xcor(), t.ycor(), t.isdown())',
    },
  },
  {
    id: 'd221',
    day: 221,
    chapter: 8,
    week: 32,
    type: 'learn',
    title: '도형 안쪽 쓱싹 색칠하기: begin_fill과 end_fill',
    goal: 'begin_fill()과 end_fill()로 도형 안쪽을 원하는 색으로 가득 채울 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '도형을 그리기 전에 `begin_fill()`, 다 그린 직후에 `end_fill()`을 쓰면 안쪽이 예쁘게 색칠돼요! `color("파랑", "하늘")`처럼 두 색을 넣으면 테두리와 안쪽 색을 다르게 칠할 수도 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🪣',
          body: '그림판에서 도형 테두리를 그린 뒤 페인트 통으로 안쪽을 톡 채워 넣는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'begin_fill()을 열어 두었으면 꼭 end_fill()로 닫아 줘야 색이 나타나요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.color("빨강", "분홍")\nt.begin_fill()\nt.circle(45)\nt.end_fill()',
      expectedOutput: '',
      notes: [
        { line: 2, text: '테두리는 빨강, 채우기 색은 분홍으로 정했어요.' },
        { line: 5, text: 'end_fill() 순간 원 안쪽이 분홍색으로 채워져요.' },
      ],
    },
    practice: {
      instruction:
        '테두리와 안쪽이 노란색인 한 변 80짜리 색칠 정사각형을 완성해 보세요.',
      starterCode:
        'import minituttle as t\nt.color("주황", "노랑")\nt.____()\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nt.____()\nprint("색칠 완료!")',
      missions: [
        { id: 'm1', label: 'begin_fill()과 end_fill()로 색칠 감싸기' },
        { id: 'm2', label: '색칠 완료! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.begin_fill\\s*\\(\\s*\\)[\\s\\S]*t\\.end_fill\\s*\\(\\s*\\)',
          message: '도형 앞에는 begin_fill(), 뒤에는 end_fill()을 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '색칠 완료!',
          trim: true,
        },
      ],
      hints: [
        '3번째 줄 빈칸에는 색칠 시작 begin_fill을 넣어요.',
        '7번째 줄 빈칸에는 색칠 끝 end_fill을 넣어요.',
        '실행해서 노랗게 채워진 사각형을 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.color("주황", "노랑")\nt.begin_fill()\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nt.end_fill()\nprint("색칠 완료!")',
    },
  },
  {
    id: 'd222',
    day: 222,
    chapter: 8,
    week: 32,
    type: 'learn',
    title: '반짝이는 별 그리기: 144도의 마법',
    goal: '5번 반복과 144도 회전, 색 채우기로 황금빛 오각별을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오각별은 두 바퀴(`720도`)를 5번에 나누어 도는 도형이라 매번 **144도**씩 회전하면 돼요! `begin_fill()`과 함께 쓰면 밤하늘에 빛나는 황금별이 완성된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⭐',
          body: '별 꼭짓점 5개를 한 붓 그리기로 쓱쓱 이어 그리는 반짝이 마법이에요!',
        },
        {
          kind: 'tip',
          body: '144 * 5 = 720도(딱 두 바퀴)라서 거북이가 정확히 출발점으로 돌아와요!',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.color("노랑")\nt.begin_fill()\nfor _ in range(5): t.forward(90); t.right(144)\nt.end_fill()',
      expectedOutput: '',
      notes: [
        { line: 4, text: '144도씩 5번 돌면 뾰족한 오각별이 완성돼요.' },
      ],
    },
    practice: {
      instruction:
        '한 변이 100인 노란 별을 5번 반복과 144도 회전으로 완성해 보세요.',
      starterCode:
        'import minituttle as t\nt.color("주황", "노랑")\nt.begin_fill()\nfor _ in range(____):\n    t.forward(100)\n    t.right(____)\nt.end_fill()\nprint("반짝 별 완성!")',
      missions: [
        { id: 'm1', label: '5번 반복과 144도 회전 완성하기' },
        { id: 'm2', label: '출발점으로 돌아와 반짝 별 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*5\\s*\\)[\\s\\S]*right\\s*\\(\\s*144\\s*\\)',
          message: 'range(5)와 right(144)로 별을 그려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'pyAssert',
          code: 'assert abs(t.xcor()) < 0.5 and abs(t.ycor()) < 0.5',
        },
      ],
      hints: [
        '별의 꼭짓점은 5개예요.',
        '오각별 회전 각도는 144도예요.',
        '두 빈칸에 5와 144를 넣고 실행해 보세요!',
      ],
      solution:
        'import minituttle as t\nt.color("주황", "노랑")\nt.begin_fill()\nfor _ in range(5):\n    t.forward(100)\n    t.right(144)\nt.end_fill()\nprint("반짝 별 완성!")',
    },
  },
  {
    id: 'd223',
    day: 223,
    chapter: 8,
    week: 32,
    type: 'review',
    title: '32주차 복습: 나란히 선 도형 친구들',
    goal: 'penup/goto/pendown과 색 채우기를 조합해 원과 사각형을 겹치지 않게 나란히 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '32주차에 배운 `circle()`, `penup()`/`goto()`/`pendown()`, 색 채우기를 한 번에 복습해요! 왼쪽에는 초록 원, 오른쪽에는 파란 사각형을 나란히 그려 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🖼️',
          body: '도화지 왼쪽에 동그라미 스티커, 오른쪽에 네모 스티커를 깔끔하게 붙이는 미술 시간이에요!',
        },
        {
          kind: 'tip',
          body: '도형 사이를 이동할 때 penup()을 빠뜨리면 두 도형 사이에 원치 않는 줄이 생겨요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.penup(); t.goto(-50, 0); t.pendown()\nt.color("초록"); t.begin_fill(); t.circle(30); t.end_fill()\nt.penup(); t.goto(40, 0); t.pendown()\nt.color("파랑"); t.circle(30)',
      expectedOutput: '',
      notes: [
        { line: 4, text: '펜을 들고 오른쪽(40, 0)으로 이동해요.' },
      ],
    },
    practice: {
      instruction:
        '(-60, 0)에 분홍 원을 그린 뒤, 펜을 들고 (40, 0)으로 이동해 하늘색 원을 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.penup()\nt.goto(-60, 0)\nt.pendown()\nt.color("분홍")\nt.begin_fill()\nt.circle(30)\nt.end_fill()\nt.penup()\nt.goto(____, 0)\nt.pendown()\nt.color("하늘")\nt.begin_fill()\nt.circle(30)\nt.end_fill()\nprint("도형 친구 완성!")',
      missions: [
        { id: 'm1', label: '두 번째 원 위치 x=40으로 이동하기' },
        { id: 'm2', label: '도형 친구 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert abs(t.xcor() - 40.0) < 0.5 and abs(t.ycor()) < 0.5',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '도형 친구 완성!',
          trim: true,
        },
      ],
      hints: [
        '두 번째 원은 오른쪽 좌표 (40, 0)에 그려야 해요.',
        '10번째 줄 빈칸에 40을 넣어 주세요.',
        '실행해서 나란한 두 색칠 동그라미를 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.penup()\nt.goto(-60, 0)\nt.pendown()\nt.color("분홍")\nt.begin_fill()\nt.circle(30)\nt.end_fill()\nt.penup()\nt.goto(40, 0)\nt.pendown()\nt.color("하늘")\nt.begin_fill()\nt.circle(30)\nt.end_fill()\nprint("도형 친구 완성!")',
    },
  },
  {
    id: 'd224',
    day: 224,
    chapter: 8,
    week: 32,
    type: 'project',
    title: '놀이: 귀여운 겨울 눈사람',
    goal: '원 2개와 색 채우기, 좌표 이동을 조합해 귀여운 눈사람 캐릭터를 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '32주차 놀이 데이예요! 큰 눈덩이 위에 작은 눈덩이를 올리고 빨간 목도리와 모자까지 씌워 주는 **겨울 눈사람**을 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '☃️',
          body: '도화지에 동그라미 두 개를 쌓고 색연필로 목도리와 단추를 꾸며 주는 겨울 그림 놀이예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 목도리 색이나 눈사람 크기 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'scarf_color = "빨강"\nbody_r = 45\nimport minituttle as t\nt.penup(); t.goto(0, -90); t.pendown()\nt.color("하늘", "하양"); t.begin_fill(); t.circle(body_r); t.end_fill()\nt.penup(); t.goto(0, -90 + body_r * 2); t.pendown()\nt.begin_fill(); t.circle(body_r * 0.65); t.end_fill()\nt.penup(); t.goto(-28, -90 + body_r * 2); t.pendown()\nt.color(scarf_color); t.pensize(8); t.forward(56)\nprint(f"☃️ {scarf_color} 목도리 눈사람 완성!")',
      expectedOutput: '☃️ 빨강 목도리 눈사람 완성!',
      notes: [
        { line: 5, text: '아래 큰 몸통 동그라미를 먼저 그려요.' },
        { line: 7, text: '몸통 바로 위에 작은 머리 동그라미를 올려요.' },
      ],
    },
    practice: {
      instruction:
        '목도리 색이나 눈사람 크기를 내 취향대로 바꿔 귀여운 눈사람을 완성해 보세요.',
      starterCode:
        'scarf_color = "빨강"\nbody_r = 45\nimport minituttle as t\nt.penup(); t.goto(0, -90); t.pendown()\nt.color("하늘", "하양"); t.begin_fill(); t.circle(body_r); t.end_fill()\nt.penup(); t.goto(0, -90 + body_r * 2); t.pendown()\nt.begin_fill(); t.circle(body_r * 0.65); t.end_fill()\nt.penup(); t.goto(-28, -90 + body_r * 2); t.pendown()\nt.color(scarf_color); t.pensize(8); t.forward(56)\nprint(f"☃️ {scarf_color} 목도리 눈사람 완성!")',
      missions: [
        { id: 'm1', label: '눈사람 코드 오류 없이 실행하기' },
        { id: 'm2', label: '목도리 색이나 눈사람 크기를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 scarf_color를 "분홍", "초록", "보라" 등으로 바꿔 보세요.',
        '2번째 줄 body_r을 55로 바꾸면 통통한 큰 눈사람이 돼요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'scarf_color = "초록"\nbody_r = 52\nimport minituttle as t\nt.penup(); t.goto(0, -90); t.pendown()\nt.color("하늘", "하양"); t.begin_fill(); t.circle(body_r); t.end_fill()\nt.penup(); t.goto(0, -90 + body_r * 2); t.pendown()\nt.begin_fill(); t.circle(body_r * 0.65); t.end_fill()\nt.penup(); t.goto(-28, -90 + body_r * 2); t.pendown()\nt.color(scarf_color); t.pensize(8); t.forward(56)\nprint(f"☃️ {scarf_color} 목도리 눈사람 완성!")',
    },
    project: {
      level: 'remix',
      baseCode:
        'scarf_color = "빨강"\nbody_r = 45\nimport minituttle as t\nt.penup(); t.goto(0, -90); t.pendown()\nt.color("하늘", "하양"); t.begin_fill(); t.circle(body_r); t.end_fill()\nt.penup(); t.goto(0, -90 + body_r * 2); t.pendown()\nt.begin_fill(); t.circle(body_r * 0.65); t.end_fill()\nt.penup(); t.goto(-28, -90 + body_r * 2); t.pendown()\nt.color(scarf_color); t.pensize(8); t.forward(56)\nprint(f"☃️ {scarf_color} 목도리 눈사람 완성!")',
      remixSlots: [
        {
          line: 1,
          label: '목도리 색',
          options: ['초록', '분홍', '보라'],
        },
        {
          line: 2,
          label: '몸통 반지름',
          options: ['38', '52', '58'],
        },
      ],
      showcase: {
        kind: 'canvas',
        title: '겨울 눈사람',
      },
    },
  },
];
