import type { Lesson } from '@/lib/schema';

/**
 * Chapter 6 · Week 22 (Day 148~154)
 * 개념 계획: 첫 튜플 → 인덱싱/len/in → 언패킹 → 변수 값 맞바꾸기 → count/index / 복습 / 보물 지도 좌표 기록기
 */
export const ch6Week22Lessons: Lesson[] = [
  {
    id: 'd148',
    day: 148,
    chapter: 6,
    week: 22,
    type: 'learn',
    title: '바뀌지 않는 묶음: 첫 튜플(tuple)',
    goal: '소괄호(( ))로 값이 바뀌지 않는 튜플을 만들고 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '튜플은 리스트와 비슷하지만 한 번 만들면 안의 값을 바꿀 수 없는 안전한 묶음이에요. 대괄호 대신 소괄호 `( )`로 감싸며, 좌표 `(x, y)`나 생일처럼 바뀌면 안 되는 값에 써요.',
        },
        {
          kind: 'analogy',
          emoji: '🔒',
          body: '실수로 내용이 바뀌지 않도록 투명한 자물쇠 상자에 넣어 보관하는 보물 좌표예요!',
        },
        {
          kind: 'tip',
          body: '값이 하나뿐인 튜플을 만들 때는 (5,)처럼 꼭 뒤에 쉼표를 붙여야 튜플이 돼요.',
        },
      ],
    },
    example: {
      code: 'pos = (3, 5)\nprint(pos)\nprint(type(pos).__name__)',
      expectedOutput: '(3, 5)\ntuple',
      notes: [
        { line: 1, text: '소괄호 ( )로 x=3, y=5 좌표를 튜플로 묶었어요.' },
      ],
    },
    practice: {
      instruction:
        'start_pos 튜플에 (10, 20)을 저장하고 print(start_pos)로 출력해 보세요.',
      starterCode: 'start_pos = ____\nprint(start_pos)',
      missions: [
        { id: 'm1', label: 'start_pos에 튜플 (10, 20) 저장하기' },
        { id: 'm2', label: '(10, 20) 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert isinstance(start_pos, tuple) and start_pos == (10, 20)',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '(10, 20)',
          trim: true,
        },
      ],
      hints: [
        '튜플은 대괄호가 아니라 소괄호 ( )를 써요.',
        'start_pos = (10, 20) 이라고 적어 주세요.',
        '빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'start_pos = (10, 20)\nprint(start_pos)',
    },
  },
  {
    id: 'd149',
    day: 149,
    chapter: 6,
    week: 22,
    type: 'learn',
    title: '튜플 꺼내 보기: 인덱싱과 길이',
    goal: '리스트처럼 [0], [-1], len(), in을 사용해 튜플의 값을 확인할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '튜플은 값을 바꿀 수 없을 뿐, 값을 꺼내 읽는 방법은 리스트와 똑같아요! `t[0]`, `t[-1]`, `len(t)`, `in`을 그대로 사용할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🪟',
          body: '유리 진열장 속 보물은 손으로 바꿀 순 없지만 몇 번째 칸에 무엇이 있는지 환하게 볼 수 있어요!',
        },
        {
          kind: 'tip',
          body: '튜플에서 값을 꺼낼 때도 인덱싱 기호는 소괄호가 아니라 대괄호 [ ]를 써요.',
        },
      ],
    },
    example: {
      code: 'rgb = (255, 184, 0)\nprint(rgb[0], rgb[-1], len(rgb))',
      expectedOutput: '255 0 3',
      notes: [
        { line: 2, text: '0번 값 255, 마지막 값 0, 길이 3을 출력해요.' },
      ],
    },
    practice: {
      instruction:
        'seasons 튜플의 1번 칸("여름")과 길이(4)를 출력해 보세요.',
      starterCode:
        'seasons = ("봄", "여름", "가을", "겨울")\nprint(seasons[____], ____)',
      missions: [
        { id: 'm1', label: '인덱싱과 len(seasons) 사용하기' },
        { id: 'm2', label: '여름 4 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'seasons\\[\\s*1\\s*\\][\\s\\S]*len\\s*\\(\\s*seasons\\s*\\)',
          message: 'seasons[1] 과 len(seasons) 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '여름 4',
          trim: true,
        },
      ],
      hints: [
        '"여름"은 두 번째 칸이므로 인덱스 1이에요.',
        '튜플의 길이는 len(seasons)로 구해요.',
        'print(seasons[1], len(seasons)) 로 완성해 보세요.',
      ],
      solution:
        'seasons = ("봄", "여름", "가을", "겨울")\nprint(seasons[1], len(seasons))',
    },
  },
  {
    id: 'd150',
    day: 150,
    chapter: 6,
    week: 22,
    type: 'learn',
    title: '선물 풀기: 튜플 언패킹',
    goal: 'x, y = pos처럼 튜플의 여러 값을 한 줄에 여러 변수로 나누어 담을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '튜플에 들어 있는 값을 한 번에 여러 변수에 풀어 담는 걸 **언패킹(unpacking)**이라고 해요. `x, y = (3, 7)`처럼 변수 개수와 튜플 길이를 맞추면 순서대로 쏙 들어간답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🎁',
          body: '선물 꾸러미를 한 번에 풀어서 친구 두 명 손에 하나씩 척척 나눠 주는 거예요!',
        },
        {
          kind: 'tip',
          body: '왼쪽 변수 개수와 오른쪽 튜플 값의 개수가 다르면 ValueError가 나니 개수를 꼭 맞춰요.',
        },
      ],
    },
    example: {
      code: 'hero = ("파이", 10)\nname, level = hero\nprint(f"{name} Lv.{level}")',
      expectedOutput: '파이 Lv.10',
      notes: [
        { line: 2, text: '"파이"는 name에, 10은 level에 한 번에 담겨요.' },
      ],
    },
    practice: {
      instruction:
        'point = (15, 25)를 x, y 변수로 언패킹한 뒤 x + y(40)를 출력해 보세요.',
      starterCode: 'point = (15, 25)\n____ = point\nprint(x + y)',
      missions: [
        { id: 'm1', label: 'x, y = point 언패킹 작성하기' },
        { id: 'm2', label: '40 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert x == 15 and y == 25',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '40',
          trim: true,
        },
      ],
      hints: [
        '왼쪽에 두 변수 이름을 쉼표로 나란히 적어요.',
        'x, y = point 라고 써 주세요.',
        '2번째 줄 빈칸에 x, y 를 넣고 실행해 보세요.',
      ],
      solution: 'point = (15, 25)\nx, y = point\nprint(x + y)',
    },
  },
  {
    id: 'd151',
    day: 151,
    chapter: 6,
    week: 22,
    type: 'learn',
    title: '한 줄로 자리 바꾸기: a, b = b, a',
    goal: '튜플 언패킹을 활용해 두 변수의 값을 임시 변수 없이 한 줄로 맞바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서는 `a, b = b, a` 단 한 줄로 두 상자의 내용물을 깔끔하게 맞바꿀 수 있어요! 오른쪽 `b, a`가 튜플로 묶였다가 왼쪽 `a, b`로 풀리는 원리랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔀',
          body: '양손에 든 사과와 오렌지를 공중에 살짝 띄워 한 번에 휙 바꾸는 저글링 기술이에요!',
        },
        {
          kind: 'tip',
          body: 'a = b 다음에 b = a를 쓰면 원래 a 값이 사라지지만, a, b = b, a는 안전하게 맞바뀌어요.',
        },
      ],
    },
    example: {
      code: 'left = "사과"\nright = "포도"\nleft, right = right, left\nprint(left, right)',
      expectedOutput: '포도 사과',
      notes: [
        { line: 3, text: '두 변수의 값이 한 번에 서로 바뀌었어요!' },
      ],
    },
    practice: {
      instruction:
        'a = 10, b = 99의 값을 한 줄 언패킹으로 맞바꿔 99 10이 출력되게 만들어 보세요.',
      starterCode: 'a = 10\nb = 99\n____\nprint(a, b)',
      missions: [
        { id: 'm1', label: 'a, b = b, a 로 값 맞바꾸기' },
        { id: 'm2', label: '99 10 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'a\\s*,\\s*b\\s*=\\s*b\\s*,\\s*a',
          message: 'a, b = b, a 형태로 한 줄에 맞바꿔 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '99 10',
          trim: true,
        },
      ],
      hints: [
        '왼쪽에 a, b를 쓰고 오른쪽에 b, a를 써요.',
        '3번째 줄 빈칸에 a, b = b, a 를 넣어 주세요.',
        '실행해서 99 10이 나오는지 확인해 보세요.',
      ],
      solution: 'a = 10\nb = 99\na, b = b, a\nprint(a, b)',
    },
  },
  {
    id: 'd152',
    day: 152,
    chapter: 6,
    week: 22,
    type: 'learn',
    title: '튜플에서 세고 찾기: count와 index',
    goal: '튜플의 count()로 개수 세고 index()로 처음 나타나는 위치를 찾을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`count(값)`은 튜플 안에 그 값이 몇 번 나오는지 세어 주고, `index(값)`은 그 값이 처음 등장하는 인덱스 번호를 알려 줘요. 리스트에서도 똑같이 쓸 수 있어요!',
        },
        {
          kind: 'analogy',
          emoji: '🎯',
          body: '메달 기록표에서 금메달이 몇 개인지 세고(count), 첫 금메달이 몇 번째인지 찾는(index) 거예요!',
        },
        {
          kind: 'tip',
          body: 'index()로 없는 값을 찾으면 오류가 나므로 미리 in으로 확인하면 더욱 안전해요.',
        },
      ],
    },
    example: {
      code: 'medals = ("은", "금", "동", "금")\nprint(medals.count("금"), medals.index("금"))',
      expectedOutput: '2 1',
      notes: [
        { line: 2, text: '"금"은 2번 나오고, 처음 위치는 1번 칸이에요.' },
      ],
    },
    practice: {
      instruction:
        'dice 튜플에서 숫자 6이 몇 번 나왔는지와 처음 나온 위치를 출력해 보세요.',
      starterCode: 'dice = (2, 6, 4, 6, 1, 6)\nprint(____, ____)',
      missions: [
        { id: 'm1', label: 'dice.count(6)과 dice.index(6) 사용하기' },
        { id: 'm2', label: '3 1 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'dice\\.count\\s*\\(\\s*6\\s*\\)[\\s\\S]*dice\\.index\\s*\\(\\s*6\\s*\\)',
          message: 'dice.count(6) 과 dice.index(6) 을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3 1',
          trim: true,
        },
      ],
      hints: [
        '6의 개수는 dice.count(6)이에요.',
        '6이 처음 나온 위치는 dice.index(6)이에요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'dice = (2, 6, 4, 6, 1, 6)\nprint(dice.count(6), dice.index(6))',
    },
  },
  {
    id: 'd153',
    day: 153,
    chapter: 6,
    week: 22,
    type: 'review',
    title: '22주차 복습: 튜플 리스트 언패킹',
    goal: '리스트 안에 담긴 튜플들을 for 문에서 언패킹해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '22주차 튜플 핵심을 복습해요! `[("사과", 3), ("배", 5)]`처럼 튜플이 들어 있는 리스트는 `for name, cnt in items:`로 바로 언패킹하며 꺼낼 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '📦',
          body: '(이름, 개수) 짝꿍 상자들을 한 번에 하나씩 열어 이름과 개수를 부르는 거예요!',
        },
        {
          kind: 'tip',
          body: 'for a, b in pairs: 문법은 좌표 목록이나 상품 목록을 다룰 때 정말 자주 쓰여요.',
        },
      ],
    },
    example: {
      code: 'items = [("별", 3), ("달", 2)]\nfor name, cnt in items:\n    print(f"{name}: {cnt}개")',
      expectedOutput: '별: 3개\n달: 2개',
      notes: [
        { line: 2, text: '각 튜플이 name과 cnt로 자동 언패킹돼요.' },
      ],
    },
    practice: {
      instruction:
        'coords 리스트의 각 (x, y) 튜플을 언패킹해 "위치 (1, 2)"와 "위치 (4, 6)"을 출력해 보세요.',
      starterCode:
        'coords = [(1, 2), (4, 6)]\nfor ____ in coords:\n    print(f"위치 ({x}, {y})")',
      missions: [
        { id: 'm1', label: 'for x, y in coords: 언패킹 작성하기' },
        { id: 'm2', label: '위치 (1, 2)와 위치 (4, 6) 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+x\\s*,\\s*y\\s+in\\s+coords\\s*:',
          message: 'for x, y in coords: 로 좌표를 언패킹해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '위치 (1, 2)\n위치 (4, 6)',
          trim: true,
        },
      ],
      hints: [
        '각 튜플에 값이 2개이므로 변수 2개(x, y)를 쉼표로 적어요.',
        '2번째 줄 빈칸에 x, y 를 넣어 주세요.',
        '채운 뒤 실행해 보세요.',
      ],
      solution:
        'coords = [(1, 2), (4, 6)]\nfor x, y in coords:\n    print(f"위치 ({x}, {y})")',
    },
  },
  {
    id: 'd154',
    day: 154,
    chapter: 6,
    week: 22,
    type: 'project',
    title: '놀이: 보물 지도 좌표 기록기',
    goal: '튜플 좌표 목록을 언패킹해 보물 위치 안내 지도를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '22주차 놀이 데이예요! 바뀌지 않는 `(가로, 세로)` 튜플 좌표로 보물섬의 비밀 장소들을 정리해 주는 **보물 지도 좌표 기록기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🗺️',
          body: '해적 선장이 비밀 보물 위치를 좌표 튜플로 꼼꼼히 기록해 둔 항해 일지예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 탐험대 이름이나 보물 좌표 중 한 곳만 바꿔 실행해도 미션 통과예요.',
        },
      ],
    },
    example: {
      code: 'team = "파이 해적단"\nsecret = ("황금 동굴", 7, 9)\nspots = [("출발 항구", 0, 0), ("폭포 다리", 3, 4), secret]\nprint(f"🗺️ {team} 보물 좌표 기록 ({len(spots)}곳)")\nfor place, x, y in spots:\n    print(f"📍 {place}: 가로 {x}, 세로 {y}")',
      expectedOutput:
        '🗺️ 파이 해적단 보물 좌표 기록 (3곳)\n📍 출발 항구: 가로 0, 세로 0\n📍 폭포 다리: 가로 3, 세로 4\n📍 황금 동굴: 가로 7, 세로 9',
      notes: [
        { line: 1, text: '우리 탐험대의 멋진 이름을 지어 보세요.' },
        { line: 2, text: '마지막 보물 장소의 이름을 바꿔 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 탐험대 이름(team)이나 비밀 보물 장소(secret) 중 한 곳 이상을 바꿔 나만의 보물 지도 기록기를 실행해 보세요!',
      starterCode:
        'team = "파이 해적단"\nsecret = ("황금 동굴", 7, 9)\nspots = [("출발 항구", 0, 0), ("폭포 다리", 3, 4), secret]\nprint(f"🗺️ {team} 보물 좌표 기록 ({len(spots)}곳)")\nfor place, x, y in spots:\n    print(f"📍 {place}: 가로 {x}, 세로 {y}")',
      missions: [
        { id: 'm1', label: '오류 없이 보물 지도 기록기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 team이나 2번째 줄 비밀 장소 이름을 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 새 탐험대 지도가 완성돼요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'team = "별빛 우주탐사대"\nsecret = ("별빛 신전", 7, 9)\nspots = [("출발 항구", 0, 0), ("폭포 다리", 3, 4), secret]\nprint(f"🗺️ {team} 보물 좌표 기록 ({len(spots)}곳)")\nfor place, x, y in spots:\n    print(f"📍 {place}: 가로 {x}, 세로 {y}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'team = "파이 해적단"\nsecret = ("황금 동굴", 7, 9)\nspots = [("출발 항구", 0, 0), ("폭포 다리", 3, 4), secret]\nprint(f"🗺️ {team} 보물 좌표 기록 ({len(spots)}곳)")\nfor place, x, y in spots:\n    print(f"📍 {place}: 가로 {x}, 세로 {y}")',
      remixSlots: [
        {
          line: 1,
          label: '탐험대 이름',
          options: ['별빛 우주탐사대', '무지개 모험단', '번개 탐정단'],
        },
        {
          line: 2,
          label: '비밀 장소 이름',
          options: ['별빛 신전', '무지개 봉우리', '수정 호수'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🗺️ 보물 지도 좌표 기록기',
      },
    },
  },
];
