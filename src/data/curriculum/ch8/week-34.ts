import type { Lesson } from '@/lib/schema';

export const week34Lessons: Lesson[] = [
  {
    id: 'd232',
    day: 232,
    chapter: 8,
    week: 34,
    type: 'learn',
    title: '도형 합체: 함수로 아늑한 집 그리기',
    goal: '사각형 벽과 삼각형 지붕을 조합하는 draw_house(x, y, size) 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '사각형 벽 위에 정삼각형 지붕을 올리면 아늑한 집 한 채가 뚝딱 완성돼요! 이것을 `draw_house(x, y, size)` 함수로 만들면 마을 전체에 집을 여러 채 세울 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏠',
          body: '네모 블록 위에 세모 블록을 얹어 집을 조립하고, 원하는 터에 뚝딱 지어 주는 건축가 로봇이에요!',
        },
        {
          kind: 'tip',
          body: '벽을 아래쪽으로(right(90)) 그리고 같은 자리에서 지붕을 위쪽으로(left(120)) 그리면 딱 맞아요!',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef house(s):\n    t.color("노랑"); t.begin_fill()\n    for _ in range(4): t.forward(s); t.right(90)\n    t.end_fill(); t.color("빨강"); t.begin_fill(); [t.forward(s) or t.left(120) for _ in range(3)]; t.end_fill()',
      expectedOutput: '',
      notes: [
        { line: 4, text: '아래로 정사각형 벽을 그려요.' },
        { line: 5, text: '위로 정삼각형 지붕을 올려 집을 완성해요.' },
      ],
    },
    practice: {
      instruction:
        '벽(노랑) 위에 지붕(빨강)을 올려 한 변이 80인 집을 완성해 보세요.',
      starterCode:
        'import minituttle as t\nt.color("노랑")\nt.begin_fill()\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nt.end_fill()\nt.color("빨강")\nt.begin_fill()\nfor _ in range(3):\n    t.forward(80)\n    t.left(____)\nt.end_fill()\nprint("우리 집 완성!")',
      missions: [
        { id: 'm1', label: '120도 회전으로 삼각형 지붕 올리기' },
        { id: 'm2', label: '우리 집 완성! 출력하기' },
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
          expected: '우리 집 완성!',
          trim: true,
        },
      ],
      hints: [
        '정삼각형 지붕의 회전 각도는 120도예요.',
        '12번째 줄 빈칸에 120을 넣어 주세요.',
        '실행해서 빨간 지붕 노란 집을 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.color("노랑")\nt.begin_fill()\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nt.end_fill()\nt.color("빨강")\nt.begin_fill()\nfor _ in range(3):\n    t.forward(80)\n    t.left(120)\nt.end_fill()\nprint("우리 집 완성!")',
    },
  },
  {
    id: 'd233',
    day: 233,
    chapter: 8,
    week: 34,
    type: 'learn',
    title: '좌표 리스트로 별이 빛나는 밤하늘',
    goal: '좌표 튜플 리스트를 순회하며 draw_star(x, y, size) 함수로 별 여러 개를 찍을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '6장에서 배운 **좌표 튜플 리스트** `[(x1, y1), (x2, y2)]`를 `for x, y in spots:`로 돌면 밤하늘 곳곳에 별을 콕콕 찍을 수 있어요! 데이터와 그림 함수가 만나 멋진 장면을 만든답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🌌',
          body: '별자리 지도에 적힌 좌표 목록을 보며 도화지 하늘에 황금별 스티커를 차례대로 붙이는 거예요!',
        },
        {
          kind: 'tip',
          body: '좌표마다 크기까지 튜플 (x, y, size)로 넣으면 큰 별과 작은 별이 어우러져요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef star(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown(); t.color("노랑"); t.begin_fill()\n    for _ in range(5): t.forward(s); t.right(144)\n    t.end_fill()',
      expectedOutput: '',
      notes: [
        { line: 2, text: '위치와 크기를 받아 별 하나를 찍는 함수예요.' },
      ],
    },
    practice: {
      instruction:
        '좌표 리스트 spots의 세 위치 (-80, 60), (0, 80), (70, 50)에 모두 크기 30짜리 노란 별을 찍어 보세요.',
      starterCode:
        'import minituttle as t\ndef draw_star(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color("노랑"); t.begin_fill()\n    for _ in range(5): t.forward(s); t.right(144)\n    t.end_fill()\n\nspots = [(-80, 60), (0, 80), (70, 50)]\nfor x, y in ____:\n    draw_star(x, y, 30)\nprint("별 3개 반짝!")',
      missions: [
        { id: 'm1', label: 'spots 리스트를 순회해 별 3개 그리기' },
        { id: 'm2', label: '마지막 별 좌표 (70, 50)과 메시지 확인하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert abs(t.xcor() - 70.0) < 0.5 and abs(t.ycor() - 50.0) < 0.5',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별 3개 반짝!',
          trim: true,
        },
      ],
      hints: [
        '좌표들이 담긴 리스트 이름은 spots예요.',
        '9번째 줄 빈칸에 spots를 넣어 주세요.',
        '실행해서 세 개의 반짝이는 별을 확인해요!',
      ],
      solution:
        'import minituttle as t\ndef draw_star(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color("노랑"); t.begin_fill()\n    for _ in range(5): t.forward(s); t.right(144)\n    t.end_fill()\n\nspots = [(-80, 60), (0, 80), (70, 50)]\nfor x, y in spots:\n    draw_star(x, y, 30)\nprint("별 3개 반짝!")',
    },
  },
  {
    id: 'd234',
    day: 234,
    chapter: 8,
    week: 34,
    type: 'learn',
    title: '반원 이어 그리기: 무지개 아치',
    goal: 'circle(반지름, 180)과 색상·반지름 반복으로 겹겹이 쌓인 무지개 아치를 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '거북이를 위쪽(90도)으로 바라보게 한 뒤 `circle(반지름, 180)`을 그리면 예쁜 다리 모양 반원 아치가 돼요! 반지름을 조금씩 줄이며 무지개 색으로 반복하면 멋진 **무지개 아치**가 완성된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🌈',
          body: '큰 빨간 다리 안쪽에 주황·노랑·초록·파랑 다리를 차곡차곡 겹쳐 놓는 거예요!',
        },
        {
          kind: 'tip',
          body: '매 아치를 시작하기 전에 home()으로 방향을 초기화하고 left(90)을 쓰면 각도가 꼬이지 않아요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.pensize(8)\nfor i, c in enumerate(["빨강", "노랑", "파랑"]):\n    r = 70 - i * 12; t.penup(); t.home(); t.goto(r, -20); t.left(90); t.pendown(); t.color(c); t.circle(r, 180)',
      expectedOutput: '',
      notes: [
        { line: 4, text: '오른쪽 끝 (r, -20)에서 위를 보고 반원(180도)을 그려요.' },
      ],
    },
    practice: {
      instruction:
        'circle(r, 180)을 사용해 4가지 색의 무지개 아치를 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.pensize(7)\ncolors = ["빨강", "주황", "초록", "파랑"]\nfor i, c in enumerate(colors):\n    r = 80 - i * 10\n    t.penup(); t.home(); t.goto(r, -30); t.left(90); t.pendown()\n    t.color(c)\n    t.circle(r, ____)\nprint("무지개 아치 완성!")',
      missions: [
        { id: 'm1', label: '반원 각도 180으로 무지개 아치 그리기' },
        { id: 'm2', label: '무지개 아치 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.circle\\s*\\(\\s*r\\s*,\\s*180\\s*\\)',
          message: 't.circle(r, 180)으로 반원 아치를 그려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '무지개 아치 완성!',
          trim: true,
        },
      ],
      hints: [
        '반원은 360도의 절반인 180도예요.',
        '8번째 줄 빈칸에 180을 넣어 주세요.',
        '실행해서 4겹 무지개 아치를 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.pensize(7)\ncolors = ["빨강", "주황", "초록", "파랑"]\nfor i, c in enumerate(colors):\n    r = 80 - i * 10\n    t.penup(); t.home(); t.goto(r, -30); t.left(90); t.pendown()\n    t.color(c)\n    t.circle(r, 180)\nprint("무지개 아치 완성!")',
    },
  },
  {
    id: 'd235',
    day: 235,
    chapter: 8,
    week: 34,
    type: 'learn',
    title: '거북이 위치와 집으로 돌아가기: home()',
    goal: 'home()으로 거북이를 원점(0, 0)과 0도 방향으로 되돌리고 xcor(), ycor(), heading()을 확인할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 도형을 그리다 거북이가 어디로 갔는지 헷갈릴 때는 `home()`을 부르세요! `home()`은 거북이를 가운데 `(0, 0)`으로 데려오고 방향도 처음 동쪽(`0.0`도)으로 깔끔하게 맞춰 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧭',
          body: '산책하던 거북이에게 "집으로 집합!"을 외치면 가운데 출발선으로 딱 돌아와 정렬하는 거예요!',
        },
        {
          kind: 'tip',
          body: '선을 긋지 않고 집으로 돌아오려면 penup()을 먼저 부른 뒤 home()을 실행하세요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.goto(60, 50); t.left(45)\nt.penup(); t.home()\nprint(t.xcor(), t.ycor(), t.heading())',
      expectedOutput: '0.0 0.0 0.0',
      notes: [
        { line: 3, text: '펜을 들고 home()을 호출해 원점과 0도로 복귀해요.' },
      ],
    },
    practice: {
      instruction:
        '삼각형을 그린 뒤 펜을 들고 home()으로 원점(0.0, 0.0)과 0.0도 방향으로 깔끔하게 돌아와 보세요.',
      starterCode:
        'import minituttle as t\nt.goto(50, 40)\nt.left(75)\nt.penup()\nt.____()\nprint(t.xcor(), t.ycor(), t.heading())',
      missions: [
        { id: 'm1', label: 't.home()으로 원점 복귀하기' },
        { id: 'm2', label: '0.0 0.0 0.0 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert t.xcor() == 0.0 and t.ycor() == 0.0 and t.heading() == 0.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '0.0 0.0 0.0',
          trim: true,
        },
      ],
      hints: [
        '원점과 초기 방향으로 돌아가는 명령은 home이에요.',
        '5번째 줄 빈칸에 home을 넣어 주세요.',
        '실행해서 0.0 0.0 0.0을 확인해 보세요.',
      ],
      solution:
        'import minituttle as t\nt.goto(50, 40)\nt.left(75)\nt.penup()\nt.home()\nprint(t.xcor(), t.ycor(), t.heading())',
    },
  },
  {
    id: 'd236',
    day: 236,
    chapter: 8,
    week: 34,
    type: 'learn',
    title: '터틀 그림 디버깅: 빠진 pendown과 각도 고치기',
    goal: '펜이 들려 있어 선이 안 그려지거나 각도가 틀어진 터틀 버그를 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '터틀 그림이 화면에 안 보일 때 가장 흔한 실수는 `penup()` 뒤에 `pendown()`을 깜빡한 거예요! 또 정다각형이 안 닫히면 회전 각도가 `360 / 변개수`인지 확인하면 바로 해결된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔍',
          body: '펜 뚜껑을 안 열고 허공에 그림을 그린 실수를 찾아 뚜껑을 딱 열어 주는 디버깅 탐정이에요!',
        },
        {
          kind: 'tip',
          body: 't.isdown()을 출력해 보면 지금 펜이 종이에 닿아 있는지(True) 바로 확인할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.penup(); t.goto(-40, 0); t.pendown()\nfor _ in range(4): t.forward(80); t.right(90)\nprint(t.isdown())',
      expectedOutput: 'True',
      notes: [
        { line: 2, text: 'goto() 뒤에 꼭 pendown()을 붙여야 선이 그려져요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 pendown()이 빠져 있어서 펜이 들린 채로 움직여요. goto 뒤에 t.pendown()을 추가해 사각형을 정상적으로 그려 보세요.',
      starterCode:
        'import minituttle as t\nt.penup()\nt.goto(-40, 40)\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nprint(t.isdown())',
      missions: [
        { id: 'm1', label: 't.pendown() 추가해 펜 내리기' },
        { id: 'm2', label: 'True 출력 확인하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert t.isdown() is True',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True',
          trim: true,
        },
      ],
      hints: [
        '3번째 줄 t.goto(-40, 40) 다음에 펜을 내려야 해요.',
        't.pendown() 한 줄을 추가해 주세요.',
        '실행해서 사각형이 그려지고 True가 나오는지 확인해요!',
      ],
      solution:
        'import minituttle as t\nt.penup()\nt.goto(-40, 40)\nt.pendown()\nfor _ in range(4):\n    t.forward(80)\n    t.right(90)\nprint(t.isdown())',
    },
  },
  {
    id: 'd237',
    day: 237,
    chapter: 8,
    week: 34,
    type: 'review',
    title: '챕터 8 총복습: 태양과 꽃이 있는 미니 정원',
    goal: '좌표 이동, 색 채우기, 원과 회전 꽃잎 함수를 조합해 작은 정원 그림을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '거북이 화랑(챕터 8)에서 배운 모든 도형과 함수 기술을 복습해요! 오른쪽 위 하늘에는 노란 태양을, 아래쪽에는 6잎 분홍 꽃을 그려 작은 정원을 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌻',
          body: '하늘의 해님 도장과 꽃잎 도장을 한 도화지에 조화롭게 배치하는 화가 시간이에요!',
        },
        {
          kind: 'tip',
          body: 'draw_sun()과 draw_flower()처럼 장면 요소를 함수로 나누면 그림을 수정하기 아주 쉬워요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef dot(x, y, r, c):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(c); t.begin_fill(); t.circle(r); t.end_fill()\ndot(70, 60, 22, "노랑")\ndot(0, -40, 18, "분홍")',
      expectedOutput: '',
      notes: [
        { line: 4, text: '오른쪽 위 하늘에 태양을 찍어요.' },
        { line: 5, text: '아래 중앙에 꽃 중심을 찍어요.' },
      ],
    },
    practice: {
      instruction:
        '태양을 그린 뒤, 아래 (0, -30) 위치에 6장 분홍 꽃잎을 60도씩 돌려 미니 정원을 완성해 보세요.',
      starterCode:
        'import minituttle as t\ndef dot(x, y, r, c):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color(c); t.begin_fill(); t.circle(r); t.end_fill()\n\ndot(70, 65, 22, "노랑")\nt.penup(); t.goto(0, -30); t.pendown()\nt.color("분홍")\nfor _ in range(6):\n    t.circle(20)\n    t.right(____)\nprint("미니 정원 완성!")',
      missions: [
        { id: 'm1', label: '60도 회전으로 6장 꽃잎 완성하기' },
        { id: 'm2', label: '미니 정원 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.right\\s*\\(\\s*(60|360\\s*/\\s*6)\\s*\\)',
          message: '6장 꽃잎은 60도씩 돌려야 둥글게 모여요!',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '미니 정원 완성!',
          trim: true,
        },
      ],
      hints: [
        '꽃잎이 6장이므로 360 / 6 = 60도씩 회전해요.',
        '11번째 줄 빈칸에 60을 넣어 주세요.',
        '실행해서 해와 꽃이 어우러진 미니 정원을 감상해요!',
      ],
      solution:
        'import minituttle as t\ndef dot(x, y, r, c):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color(c); t.begin_fill(); t.circle(r); t.end_fill()\n\ndot(70, 65, 22, "노랑")\nt.penup(); t.goto(0, -30); t.pendown()\nt.color("분홍")\nfor _ in range(6):\n    t.circle(20)\n    t.right(60)\nprint("미니 정원 완성!")',
    },
  },
  {
    id: 'd238',
    day: 238,
    chapter: 8,
    week: 34,
    type: 'project',
    title: '챕터 8 보스: 나만의 꿈의 마을 풍경화',
    goal: '집·나무·태양·별 함수를 모두 조합해 나만의 꿈의 마을 풍경화를 캔버스에 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '거북이 화랑의 **챕터 8 보스 프로젝트**예요! 지붕과 벽 함수, 초록 나무 함수, 반짝이는 해님 함수를 모두 합쳐 나만의 **꿈의 마을 풍경화**를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏡',
          body: '내가 만든 도형 도장 함수들을 총출동시켜 한 폭의 멋진 동화책 삽화를 완성하는 화가 데뷔작이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 지붕 색, 집 크기, 해님 색 중 한 곳만 바꿔 실행해도 보스 클리어 + 챕터 8 배지를 받아요!',
        },
      ],
    },
    example: {
      code: 'roof_color = "빨강"\nwall_color = "노랑"\nsun_color = "주황"\nimport minituttle as t\ndef draw_house(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(wall_color); t.begin_fill()\n    for _ in range(4): t.forward(s); t.right(90)\n    t.end_fill(); t.color(roof_color); t.begin_fill()\n    for _ in range(3): t.forward(s); t.left(120)\n    t.end_fill()\ndef draw_tree(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color("갈색"); t.pensize(8); t.left(90); t.forward(35); t.right(90)\n    t.pensize(2); t.color("초록"); t.begin_fill(); t.circle(22); t.end_fill()\ndef draw_sun(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(sun_color); t.begin_fill(); t.circle(24); t.end_fill()\ndraw_house(-90, 0, 70)\ndraw_house(10, -10, 55)\ndraw_tree(95, -65)\ndraw_sun(-95, 70)\nprint(f"🏡 {roof_color} 지붕 꿈의 마을 완성!")',
      expectedOutput: '🏡 빨강 지붕 꿈의 마을 완성!',
      notes: [
        { line: 5, text: '집, 나무, 태양을 각각 독립된 함수로 설계했어요.' },
        { line: 16, text: '좌표와 크기를 바꿔 마을에 집 두 채와 나무, 해를 배치해요.' },
      ],
    },
    practice: {
      instruction:
        '지붕 색, 벽 색, 해님 색을 내 취향대로 바꿔 꿈의 마을 풍경화를 완성해 보세요!',
      starterCode:
        'roof_color = "빨강"\nwall_color = "노랑"\nsun_color = "주황"\nimport minituttle as t\ndef draw_house(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(wall_color); t.begin_fill()\n    for _ in range(4): t.forward(s); t.right(90)\n    t.end_fill(); t.color(roof_color); t.begin_fill()\n    for _ in range(3): t.forward(s); t.left(120)\n    t.end_fill()\ndef draw_tree(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color("갈색"); t.pensize(8); t.left(90); t.forward(35); t.right(90)\n    t.pensize(2); t.color("초록"); t.begin_fill(); t.circle(22); t.end_fill()\ndef draw_sun(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(sun_color); t.begin_fill(); t.circle(24); t.end_fill()\ndraw_house(-90, 0, 70)\ndraw_house(10, -10, 55)\ndraw_tree(95, -65)\ndraw_sun(-95, 70)\nprint(f"🏡 {roof_color} 지붕 꿈의 마을 완성!")',
      missions: [
        { id: 'm1', label: '꿈의 마을 풍경화 오류 없이 실행하기' },
        { id: 'm2', label: '지붕 색·벽 색·해님 색 중 1곳 이상 나만의 색으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 roof_color를 "파랑", "보라", "분홍" 등으로 바꿔 보세요.',
        '2번째 줄 wall_color를 "하늘"이나 "민트"로 바꿔도 예뻐요.',
        '한 곳 이상 바꾸고 실행하면 챕터 8 보스 클리어예요!',
      ],
      solution:
        'roof_color = "보라"\nwall_color = "민트"\nsun_color = "노랑"\nimport minituttle as t\ndef draw_house(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(wall_color); t.begin_fill()\n    for _ in range(4): t.forward(s); t.right(90)\n    t.end_fill(); t.color(roof_color); t.begin_fill()\n    for _ in range(3): t.forward(s); t.left(120)\n    t.end_fill()\ndef draw_tree(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color("갈색"); t.pensize(8); t.left(90); t.forward(35); t.right(90)\n    t.pensize(2); t.color("초록"); t.begin_fill(); t.circle(22); t.end_fill()\ndef draw_sun(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(sun_color); t.begin_fill(); t.circle(24); t.end_fill()\ndraw_house(-90, 0, 70)\ndraw_house(10, -10, 55)\ndraw_tree(95, -65)\ndraw_sun(-95, 70)\nprint(f"🏡 {roof_color} 지붕 꿈의 마을 완성!")',
    },
    project: {
      level: 'create',
      isBoss: true,
      baseCode:
        'roof_color = "빨강"\nwall_color = "노랑"\nsun_color = "주황"\nimport minituttle as t\ndef draw_house(x, y, s):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(wall_color); t.begin_fill()\n    for _ in range(4): t.forward(s); t.right(90)\n    t.end_fill(); t.color(roof_color); t.begin_fill()\n    for _ in range(3): t.forward(s); t.left(120)\n    t.end_fill()\ndef draw_tree(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color("갈색"); t.pensize(8); t.left(90); t.forward(35); t.right(90)\n    t.pensize(2); t.color("초록"); t.begin_fill(); t.circle(22); t.end_fill()\ndef draw_sun(x, y):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(sun_color); t.begin_fill(); t.circle(24); t.end_fill()\ndraw_house(-90, 0, 70)\ndraw_house(10, -10, 55)\ndraw_tree(95, -65)\ndraw_sun(-95, 70)\nprint(f"🏡 {roof_color} 지붕 꿈의 마을 완성!")',
      remixSlots: [
        {
          line: 1,
          label: '지붕 색',
          options: ['파랑', '보라', '분홍'],
        },
        {
          line: 2,
          label: '벽 색',
          options: ['하늘', '민트', '하양'],
        },
        {
          line: 3,
          label: '해님 색',
          options: ['노랑', '빨강', '분홍'],
        },
      ],
      showcase: {
        kind: 'canvas',
        title: '꿈의 마을 풍경화',
      },
    },
    reward: {
      badgeId: 'chapter-8',
      chestTier: 'chapter',
    },
  },
];
