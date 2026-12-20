import type { Lesson } from '@/lib/schema';

export const week49Lessons: Lesson[] = [
  {
    id: 'd337',
    day: 337,
    chapter: 12,
    week: 49,
    type: 'learn',
    title: '프로젝트 3 ①: 터틀 브러시 클래스 설계',
    goal: '색상과 선 굵기를 기억하고 도형을 그려 주는 Brush 클래스를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '세 번째 종합 프로젝트는 **제너레이티브 아트(코드 예술)**예요! 11장에서 배운 클래스를 미니 터틀에 적용해 색과 굵기를 기억하는 나만의 `Brush` 클래스를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🖌️',
          body: '파란 붓, 분홍 붓 객체를 각각 만들어 두고 원할 때마다 번갈아 도화지에 그림을 그리는 거예요!',
        },
        {
          kind: 'tip',
          body: '브러시 메서드 안에서 t.color(self.color)와 t.pensize(self.width)를 먼저 설정하면 편해요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nclass Brush:\n    def __init__(self, color, w=3): self.color = color; self.w = w\n    def ring(self, r): t.color(self.color); t.pensize(self.w); t.circle(r)\nBrush("파랑", 4).ring(40)',
      expectedOutput: '',
      notes: [
        { line: 4, text: '자기 색상과 굵기로 동그라미를 그리는 메서드예요.' },
      ],
    },
    practice: {
      instruction:
        'Brush 클래스에 정다각형을 그리는 poly(self, n, size) 메서드를 완성해 육각형을 그려 보세요.',
      starterCode:
        'import minituttle as t\nclass Brush:\n    def __init__(self, color):\n        self.color = color\n    def poly(self, n, size):\n        t.color(self.color)\n        for _ in range(n):\n            t.forward(size)\n            t.left(360 / ____)\n\nBrush("보라").poly(6, 55)\nprint("브러시 육각형 완성!")',
      missions: [
        { id: 'm1', label: '360 / n 각도로 다각형 그리기' },
        { id: 'm2', label: '브러시 육각형 완성! 출력하기' },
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
          expected: '브러시 육각형 완성!',
          trim: true,
        },
      ],
      hints: [
        '변 개수 매개변수 이름은 n이에요.',
        '9번째 줄 빈칸에 n을 넣어 주세요.',
        '실행해서 보라색 육각형을 확인해요!',
      ],
      solution:
        'import minituttle as t\nclass Brush:\n    def __init__(self, color):\n        self.color = color\n    def poly(self, n, size):\n        t.color(self.color)\n        for _ in range(n):\n            t.forward(size)\n            t.left(360 / n)\n\nBrush("보라").poly(6, 55)\nprint("브러시 육각형 완성!")',
    },
  },
  {
    id: 'd338',
    day: 338,
    chapter: 12,
    week: 49,
    type: 'learn',
    title: '프로젝트 3 ②: 수학 좌표로 별자리 연결하기',
    goal: '좌표 튜플 리스트의 점들을 선으로 이어 밤하늘 별자리 그림을 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '별자리 좌표 목록 `stars = [(-90, 20), (-40, 40), (20, 15)]`에서 첫 별로 이동한 뒤 펜을 내리고 나머지 별들을 차례대로 `goto(x, y)`로 이으면 반짝이는 별자리가 탄생해요!',
        },
        {
          kind: 'analogy',
          emoji: '✨',
          body: '어린이 점 잇기 책처럼 1번 별부터 5번 별까지 선을 쓱 이어 북두칠성을 완성하는 거예요!',
        },
        {
          kind: 'tip',
          body: '첫 번째 좌표 stars[0]로 갈 때만 penup()을 쓰고, 그다음부터는 pendown()으로 이어 그려요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\npts = [(-80, 10), (-30, 30), (20, 15), (70, 45)]\nt.color("노랑"); t.penup(); t.goto(pts[0]); t.pendown()\nfor p in pts[1:]: t.goto(p)\nprint(t.xcor(), t.ycor())',
      expectedOutput: '70.0 45.0',
      notes: [
        { line: 4, text: '두 번째 별부터 차례대로 선을 연결해요.' },
      ],
    },
    practice: {
      instruction:
        'W 모양 카시오페이아 별자리 좌표 5개를 차례대로 이어 그리고 마지막 좌표 (80.0, 40.0)을 출력해 보세요.',
      starterCode:
        'import minituttle as t\nstars = [(-80, 40), (-40, -10), (0, 25), (40, -15), (80, 40)]\nt.color("하늘"); t.pensize(3)\nt.penup(); t.goto(stars[0]); t.pendown()\nfor pos in stars[____]:\n    t.goto(pos)\nprint(t.xcor(), t.ycor())',
      missions: [
        { id: 'm1', label: 'stars[1:] 나머지 별 모두 연결하기' },
        { id: 'm2', label: '80.0 40.0 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert t.xcor() == 80.0 and t.ycor() == 40.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '80.0 40.0',
          trim: true,
        },
      ],
      hints: [
        '0번 별에는 이미 도착했으니 1번 별부터 끝까지 돌아야 해요.',
        '5번째 줄 빈칸에 1: 을 넣어 주세요.',
        '실행해서 W 모양 카시오페이아 별자리를 확인해요!',
      ],
      solution:
        'import minituttle as t\nstars = [(-80, 40), (-40, -10), (0, 25), (40, -15), (80, 40)]\nt.color("하늘"); t.pensize(3)\nt.penup(); t.goto(stars[0]); t.pendown()\nfor pos in stars[1:]:\n    t.goto(pos)\nprint(t.xcor(), t.ycor())',
    },
  },
  {
    id: 'd339',
    day: 339,
    chapter: 12,
    week: 49,
    type: 'learn',
    title: '프로젝트 3 ③: 회전하며 커지는 착시 터널',
    goal: '반복할 때마다 크기를 늘리고 각도를 조금씩 돌려 신비로운 착시 터널 아트를 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '같은 도형을 그릴 때마다 크기를 `20 + i * 8`처럼 키우고 매번 `15도`씩 비틀어 주면 빨려 들어가는 듯한 **3D 착시 터널**이 나타나요! 수학과 반복문이 만나 멋진 현대미술을 만든답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🌀',
          body: '네모 액자를 살짝씩 돌리며 점점 크게 겹쳐 놓아 우주 워프 터널을 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: 'for i in range(12): 안에서 size와 angle을 조절하면 수백 가지 패턴이 생겨요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nfor i in range(10):\n    t.color("파랑" if i % 2 == 0 else "민트")\n    for _ in range(4): t.forward(20 + i * 8); t.right(90)\n    t.right(15)',
      expectedOutput: '',
      notes: [
        { line: 5, text: '매 사각형마다 15도씩 회전해 터널 착시를 만들어요.' },
      ],
    },
    practice: {
      instruction:
        '삼각형을 12번 그리며 크기를 25 + i * 6으로 늘리고 매번 15도씩 회전하는 착시 터널을 완성해 보세요.',
      starterCode:
        'import minituttle as t\ncolors = ["분홍", "보라", "하늘"]\nfor i in range(12):\n    t.color(colors[i % 3])\n    for _ in range(3):\n        t.forward(25 + i * 6)\n        t.left(120)\n    t.right(____)\nprint("착시 터널 완성!")',
      missions: [
        { id: 'm1', label: '매 반복 15도씩 회전하기' },
        { id: 'm2', label: '착시 터널 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 't\\.right\\s*\\(\\s*15\\s*\\)',
          message: 't.right(15)로 매번 15도씩 회전해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '착시 터널 완성!',
          trim: true,
        },
      ],
      hints: [
        '삼각형을 하나 그릴 때마다 오른쪽으로 15도씩 돌려요.',
        '8번째 줄 빈칸에 15를 넣어 주세요.',
        '실행해서 회오리치는 삼각 터널을 감상해요!',
      ],
      solution:
        'import minituttle as t\ncolors = ["분홍", "보라", "하늘"]\nfor i in range(12):\n    t.color(colors[i % 3])\n    for _ in range(3):\n        t.forward(25 + i * 6)\n        t.left(120)\n    t.right(15)\nprint("착시 터널 완성!")',
    },
  },
  {
    id: 'd340',
    day: 340,
    chapter: 12,
    week: 49,
    type: 'learn',
    title: '프로젝트 3 ④: random 시드로 우주 행성 배치',
    goal: 'random.seed()와 randint()로 위치·크기·색이 다양한 우주 행성들을 재현 가능하게 그릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`random` 모듈과 미니 터틀을 합치면 실행할 때마다 새로운 우주 풍경을 그려 주는 **제너레이티브 아트**가 돼요! `seed(번호)`를 쓰면 마음에 드는 우주 번호를 기억해 언제든 똑같이 다시 그릴 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🪐',
          body: '마인크래프트 맵 시드 번호처럼 숫자 하나로 나만의 우주 은하 그림을 저장하고 불러오는 거예요!',
        },
        {
          kind: 'tip',
          body: '좌표 x, y는 randint(-90, 90) 범위로 잡으면 캔버스 안에 예쁘게 배치돼요.',
        },
      ],
    },
    example: {
      code: 'import random, minituttle as t\nrandom.seed(5)\nfor _ in range(5):\n    t.penup(); t.goto(random.randint(-80, 80), random.randint(-70, 70)); t.pendown()\n    t.color(random.choice(["노랑", "하늘", "분홍"])); t.begin_fill(); t.circle(random.randint(8, 20)); t.end_fill()',
      expectedOutput: '',
      notes: [
        { line: 4, text: '무작위 좌표로 이동해 행성 원을 찍어요.' },
      ],
    },
    practice: {
      instruction:
        'random.seed(7)을 고정하고 행성 6개를 무작위 좌표와 색으로 그려 "우주 행성 6개!"를 출력해 보세요.',
      starterCode:
        'import random, minituttle as t\nrandom.seed(7)\npalette = ["노랑", "하늘", "민트", "분홍", "보라"]\nfor _ in range(____):\n    t.penup(); t.goto(random.randint(-80, 80), random.randint(-60, 60)); t.pendown()\n    t.color(random.choice(palette)); t.begin_fill(); t.circle(random.randint(10, 22)); t.end_fill()\nprint("우주 행성 6개!")',
      missions: [
        { id: 'm1', label: '6개 행성 반복 그리기' },
        { id: 'm2', label: '우주 행성 6개! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*6\\s*\\)',
          message: 'range(6)으로 행성 6개를 그려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '우주 행성 6개!',
          trim: true,
        },
      ],
      hints: [
        '행성을 6개 그려야 해요.',
        '4번째 줄 빈칸에 6을 넣어 주세요.',
        '실행해서 알록달록 우주 행성들을 감상해요!',
      ],
      solution:
        'import random, minituttle as t\nrandom.seed(7)\npalette = ["노랑", "하늘", "민트", "분홍", "보라"]\nfor _ in range(6):\n    t.penup(); t.goto(random.randint(-80, 80), random.randint(-60, 60)); t.pendown()\n    t.color(random.choice(palette)); t.begin_fill(); t.circle(random.randint(10, 22)); t.end_fill()\nprint("우주 행성 6개!")',
    },
  },
  {
    id: 'd341',
    day: 341,
    chapter: 12,
    week: 49,
    type: 'learn',
    title: '프로젝트 3 ⑤: 겹겹이 꽃 만다라 그리기',
    goal: '큰 꽃 층과 작은 꽃 층을 겹쳐 그려 깊이감 있는 다층 만다라 아트를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '바깥쪽에 큰 원 12개를 돌리고 안쪽에 작은 원 12개를 다른 색으로 겹쳐 그리면 정교한 **만다라 꽃무늬**가 탄생해요! `draw_layer(r, count, color)` 함수로 층을 쌓아 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🪷',
          body: '연꽃의 바깥 큰 꽃잎 층 위에 안쪽 작은 꽃잎 층을 포개어 화려한 꽃을 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: '층마다 반지름과 색만 다르게 호출하면 몇 겹이든 쉽게 쌓을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef layer(r, n, c):\n    t.color(c)\n    for _ in range(n): t.circle(r); t.right(360 / n)\nlayer(55, 12, "하늘"); layer(30, 12, "분홍")',
      expectedOutput: '',
      notes: [
        { line: 5, text: '바깥 하늘색 층 위에 안쪽 분홍색 층을 겹쳤어요.' },
      ],
    },
    practice: {
      instruction:
        'draw_layer 함수를 3번 호출해 바깥(55, 파랑), 중간(38, 민트), 안쪽(22, 노랑) 3단 만다라를 그려 보세요.',
      starterCode:
        'import minituttle as t\ndef draw_layer(r, n, c):\n    t.color(c)\n    for _ in range(n):\n        t.circle(r)\n        t.right(360 / n)\n\ndraw_layer(55, 12, "파랑")\ndraw_layer(38, 12, "민트")\ndraw_layer(____, 12, "노랑")\nprint("3단 만다라 완성!")',
      missions: [
        { id: 'm1', label: '안쪽 노랑 층 반지름 22로 그리기' },
        { id: 'm2', label: '3단 만다라 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'draw_layer\\s*\\(\\s*22\\s*,\\s*12\\s*,\\s*["\']노랑["\']\\s*\\)',
          message: 'draw_layer(22, 12, "노랑")으로 안쪽 층을 그려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3단 만다라 완성!',
          trim: true,
        },
      ],
      hints: [
        '안쪽 노란 층의 반지름은 22예요.',
        '10번째 줄 빈칸에 22를 넣어 주세요.',
        '실행해서 3겹 만다라 꽃을 감상해요!',
      ],
      solution:
        'import minituttle as t\ndef draw_layer(r, n, c):\n    t.color(c)\n    for _ in range(n):\n        t.circle(r)\n        t.right(360 / n)\n\ndraw_layer(55, 12, "파랑")\ndraw_layer(38, 12, "민트")\ndraw_layer(22, 12, "노랑")\nprint("3단 만다라 완성!")',
    },
  },
  {
    id: 'd342',
    day: 342,
    chapter: 12,
    week: 49,
    type: 'review',
    title: '49주차 복습: 액자 속 반짝이 별 포스터',
    goal: '사각형 액자 테두리 함수와 중앙 별 함수를 조합해 미니 포스터를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '49주차에 배운 제너레이티브 아트 기법을 복습해요! 캔버스 바깥쪽에 멋진 사각형 액자를 두르고 한가운데에 노란 별을 배치하는 미니 포스터를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🖼️',
          body: '전시회에 걸 그림에 액자 틀을 씌우고 가운데에 주인공 별을 딱 그려 넣는 거예요!',
        },
        {
          kind: 'tip',
          body: '액자 틀을 그린 뒤 home()으로 돌아오면 중앙 정렬이 아주 쉬워져요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\nt.penup(); t.goto(-90, 90); t.pendown(); t.color("파랑")\nfor _ in range(4): t.forward(180); t.right(90)\nt.penup(); t.goto(-35, 10); t.pendown(); t.color("노랑")\nfor _ in range(5): t.forward(70); t.right(144)',
      expectedOutput: '',
      notes: [
        { line: 3, text: '180×180 크기 사각형 액자를 먼저 그려요.' },
      ],
    },
    practice: {
      instruction:
        '보라색 액자 안에 노란 별을 색칠해 넣고 "포스터 완성!"을 출력해 보세요.',
      starterCode:
        'import minituttle as t\nt.penup(); t.goto(-90, 90); t.pendown()\nt.color("보라"); t.pensize(4)\nfor _ in range(4): t.forward(180); t.right(90)\nt.penup(); t.goto(-40, 15); t.pendown()\nt.color("노랑"); t.begin_fill()\nfor _ in range(5): t.forward(80); t.right(____)\nt.end_fill()\nprint("포스터 완성!")',
      missions: [
        { id: 'm1', label: '144도 회전으로 오각별 완성하기' },
        { id: 'm2', label: '포스터 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'right\\s*\\(\\s*144\\s*\\)',
          message: '오각별은 right(144)로 회전해야 완성돼요!',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '포스터 완성!',
          trim: true,
        },
      ],
      hints: [
        '오각별의 회전 각도는 144도예요.',
        '7번째 줄 빈칸에 144를 넣어 주세요.',
        '실행해서 보라 액자 속 황금별 포스터를 감상해요!',
      ],
      solution:
        'import minituttle as t\nt.penup(); t.goto(-90, 90); t.pendown()\nt.color("보라"); t.pensize(4)\nfor _ in range(4): t.forward(180); t.right(90)\nt.penup(); t.goto(-40, 15); t.pendown()\nt.color("노랑"); t.begin_fill()\nfor _ in range(5): t.forward(80); t.right(144)\nt.end_fill()\nprint("포스터 완성!")',
    },
  },
  {
    id: 'd343',
    day: 343,
    chapter: 12,
    week: 49,
    type: 'project',
    title: '프로젝트 3: 제너레이티브 우주 만다라 아트',
    goal: 'random 시드 별 배경과 다층 만다라 클래스를 결합해 우주 만다라 예술 작품을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '49주차 종합 프로젝트 3이에요! 반짝이는 무작위 별 배경 위에 2겹 꽃 만다라를 올리는 **제너레이티브 우주 만다라 아트**를 내 취향의 색과 시드 번호로 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌌',
          body: '코딩 화가가 되어 우주 은하수와 만다라 문양을 동시에 그려 내는 디지털 갤러리 작품이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 우주 시드 번호, 바깥 꽃 색, 안쪽 꽃 색 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'galaxy_seed = 7\nouter_color = "하늘"\ninner_color = "분홍"\nimport random, minituttle as t\nrandom.seed(galaxy_seed)\nfor _ in range(8):\n    t.penup(); t.goto(random.randint(-110, 110), random.randint(-90, 90)); t.pendown()\n    t.color("노랑"); t.begin_fill(); t.circle(4); t.end_fill()\nt.penup(); t.home(); t.pendown(); t.pensize(2)\nfor r, col in [(55, outer_color), (32, inner_color)]:\n    t.color(col)\n    for _ in range(12): t.circle(r); t.right(30)\nprint(f"🌌 시드 #{galaxy_seed} 우주 만다라({outer_color}/{inner_color}) 완성!")',
      expectedOutput: '🌌 시드 #7 우주 만다라(하늘/분홍) 완성!',
      notes: [
        { line: 6, text: '시드 번호로 재현 가능한 별 배경을 먼저 찍어요.' },
        { line: 10, text: '중앙에 2겹 만다라 꽃을 올려 작품을 마무리해요.' },
      ],
    },
    practice: {
      instruction:
        '시드 번호와 바깥·안쪽 만다라 색을 바꿔 나만의 우주 만다라 작품을 그려 보세요.',
      starterCode:
        'galaxy_seed = 7\nouter_color = "하늘"\ninner_color = "분홍"\nimport random, minituttle as t\nrandom.seed(galaxy_seed)\nfor _ in range(8):\n    t.penup(); t.goto(random.randint(-110, 110), random.randint(-90, 90)); t.pendown()\n    t.color("노랑"); t.begin_fill(); t.circle(4); t.end_fill()\nt.penup(); t.home(); t.pendown(); t.pensize(2)\nfor r, col in [(55, outer_color), (32, inner_color)]:\n    t.color(col)\n    for _ in range(12): t.circle(r); t.right(30)\nprint(f"🌌 시드 #{galaxy_seed} 우주 만다라({outer_color}/{inner_color}) 완성!")',
      missions: [
        { id: 'm1', label: '우주 만다라 아트 오류 없이 실행하기' },
        { id: 'm2', label: '시드 번호나 색깔을 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 galaxy_seed를 15나 42로 바꾸면 별 위치가 바뀌어요.',
        '2~3번째 줄 색을 "보라", "민트", "노랑" 등으로 조합해 보세요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'galaxy_seed = 42\nouter_color = "보라"\ninner_color = "민트"\nimport random, minituttle as t\nrandom.seed(galaxy_seed)\nfor _ in range(8):\n    t.penup(); t.goto(random.randint(-110, 110), random.randint(-90, 90)); t.pendown()\n    t.color("노랑"); t.begin_fill(); t.circle(4); t.end_fill()\nt.penup(); t.home(); t.pendown(); t.pensize(2)\nfor r, col in [(55, outer_color), (32, inner_color)]:\n    t.color(col)\n    for _ in range(12): t.circle(r); t.right(30)\nprint(f"🌌 시드 #{galaxy_seed} 우주 만다라({outer_color}/{inner_color}) 완성!")',
    },
    project: {
      level: 'extend',
      baseCode:
        'galaxy_seed = 7\nouter_color = "하늘"\ninner_color = "분홍"\nimport random, minituttle as t\nrandom.seed(galaxy_seed)\nfor _ in range(8):\n    t.penup(); t.goto(random.randint(-110, 110), random.randint(-90, 90)); t.pendown()\n    t.color("노랑"); t.begin_fill(); t.circle(4); t.end_fill()\nt.penup(); t.home(); t.pendown(); t.pensize(2)\nfor r, col in [(55, outer_color), (32, inner_color)]:\n    t.color(col)\n    for _ in range(12): t.circle(r); t.right(30)\nprint(f"🌌 시드 #{galaxy_seed} 우주 만다라({outer_color}/{inner_color}) 완성!")',
      remixSlots: [
        {
          line: 1,
          label: '우주 시드 번호',
          options: ['15', '42', '99'],
        },
        {
          line: 2,
          label: '바깥 만다라 색',
          options: ['보라', '파랑', '초록'],
        },
        {
          line: 3,
          label: '안쪽 만다라 색',
          options: ['민트', '노랑', '주황'],
        },
      ],
      showcase: {
        kind: 'canvas',
        title: '우주 만다라 아트',
      },
    },
  },
];
