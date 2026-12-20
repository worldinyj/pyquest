import type { Lesson } from '@/lib/schema';

/**
 * Chapter 5 · Week 21 (Day 141~147)
 * 개념 계획: 2차원 리스트 → 2차원 보드 출력 → 리스트 컴프리헨션 → copy() 복사 주의 → IndexError 탐정 / Ch5 총복습 / Ch5 보스: 할 일 매니저
 */
export const ch5Week21Lessons: Lesson[] = [
  {
    id: 'd141',
    day: 141,
    chapter: 5,
    week: 21,
    type: 'learn',
    title: '리스트 안의 리스트: 2차원 표',
    goal: 'grid[행][열]로 2차원 리스트(표)에서 원하는 칸의 값을 꺼낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트 안에 또 리스트를 넣으면 바둑판이나 좌석표 같은 **2차원 표**를 만들 수 있어요. `grid[행][열]`처럼 대괄호를 두 번 써서 줄 번호와 칸 번호로 값을 꺼낸답니다.',
        },
        {
          kind: 'analogy',
          emoji: '♟️',
          body: '체스판이나 아파트의 "1층 2호"처럼 행과 열 주소로 정확한 방을 찾는 거예요!',
        },
        {
          kind: 'tip',
          body: '행 번호와 열 번호도 모두 0부터 시작해요. 맨 왼쪽 위 칸은 grid[0][0]이에요.',
        },
      ],
    },
    example: {
      code: 'grid = [[1, 2], [3, 4]]\nprint(grid[0][1])\nprint(grid[1][0])',
      expectedOutput: '2\n3',
      notes: [
        { line: 2, text: '0번 줄의 1번 칸인 2가 나와요.' },
        { line: 3, text: '1번 줄의 0번 칸인 3이 나와요.' },
      ],
    },
    practice: {
      instruction:
        'board에서 보물("💎")이 들어 있는 1번 줄 2번 칸을 인덱싱으로 꺼내 출력해 보세요.',
      starterCode:
        'board = [["🌲", "🌲", "🌲"], ["🌲", "🌲", "💎"]]\nprint(board[____][____])',
      missions: [
        { id: 'm1', label: 'board[1][2]로 보물 위치 꺼내기' },
        { id: 'm2', label: '💎 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'board\\[\\s*1\\s*\\]\\[\\s*2\\s*\\]',
          message: 'board[1][2] 로 1번 줄 2번 칸을 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '💎',
          trim: true,
        },
      ],
      hints: [
        '보물은 두 번째 줄이므로 행 번호는 1이에요.',
        '그 줄의 세 번째 칸이므로 열 번호는 2예요.',
        'board[1][2] 로 채워 실행해 보세요.',
      ],
      solution:
        'board = [["🌲", "🌲", "🌲"], ["🌲", "🌲", "💎"]]\nprint(board[1][2])',
    },
  },
  {
    id: 'd142',
    day: 142,
    chapter: 5,
    week: 21,
    type: 'learn',
    title: '2차원 보드판 한 줄씩 출력하기',
    goal: 'for row in board:와 join()으로 2차원 게임 맵을 보기 좋게 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '2차원 리스트를 `for row in board:`로 돌면 한 줄(리스트)씩 차례대로 꺼낼 수 있어요. 각 줄을 `" ".join(row)`로 이어 출력하면 멋진 게임 맵이 화면에 펼쳐져요!',
        },
        {
          kind: 'analogy',
          emoji: '🗺️',
          body: '격자 보드판의 첫째 줄, 둘째 줄을 차례대로 펼쳐 보물 지도를 보여 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'join()은 문자열 리스트를 하나로 예쁘게 이어 주는 단짝 친구예요.',
        },
      ],
    },
    example: {
      code: 'board = [["O", "X"], ["X", "O"]]\nfor row in board:\n    print(" ".join(row))',
      expectedOutput: 'O X\nX O',
      notes: [
        { line: 3, text: '각 줄의 글자들을 띄어쓰기로 이어 출력해요.' },
      ],
    },
    practice: {
      instruction:
        'game_map의 각 줄을 " ".join(row)로 이어 2줄 게임 맵을 출력해 보세요.',
      starterCode:
        'game_map = [["A", "B", "C"], ["D", "E", "F"]]\nfor row in ____:\n    print(____)',
      missions: [
        { id: 'm1', label: 'for row in game_map과 " ".join(row) 사용하기' },
        { id: 'm2', label: 'A B C 와 D E F 두 줄 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+row\\s+in\\s+game_map\\s*:[\\s\\S]*\\.join\\s*\\(\\s*row\\s*\\)',
          message: 'for row in game_map: 과 " ".join(row) 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'A B C\nD E F',
          trim: true,
        },
      ],
      hints: [
        'for row in 뒤에는 game_map을 써요.',
        'print 안에는 " ".join(row)를 넣어 주세요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'game_map = [["A", "B", "C"], ["D", "E", "F"]]\nfor row in game_map:\n    print(" ".join(row))',
    },
  },
  {
    id: 'd143',
    day: 143,
    chapter: 5,
    week: 21,
    type: 'learn',
    title: '한 줄 마법: 리스트 컴프리헨션',
    goal: '[식 for 변수 in 범위] 문법으로 리스트를 한 줄 만에 깔끔하게 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에는 `for` 문과 `append()` 3줄을 대괄호 안의 **한 줄**로 줄여 쓰는 **리스트 컴프리헨션** 마법이 있어요! `[x * 2 for x in range(1, 5)]`처럼 쓰면 `[2, 4, 6, 8]`이 한 번에 완성돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🪄',
          body: '여러 줄짜리 레시피를 한 줄 주문으로 압축한 파이썬 대표 마법 주문이에요!',
        },
        {
          kind: 'tip',
          body: '대괄호 안에서 [만들 값 for 꺼낼 변수 in 반복 대상] 순서로 읽으면 쉬워요.',
        },
      ],
    },
    example: {
      code: 'squares = [n * n for n in range(1, 5)]\nprint(squares)',
      expectedOutput: '[1, 4, 9, 16]',
      notes: [
        { line: 1, text: '1~4를 각각 제곱한 새 리스트를 한 줄로 만들었어요.' },
      ],
    },
    practice: {
      instruction:
        '리스트 컴프리헨션으로 1부터 5까지 숫자에 10을 곱한 리스트 [10, 20, 30, 40, 50]을 tens에 담아 출력해 보세요.',
      starterCode: 'tens = [____ for n in range(1, 6)]\nprint(tens)',
      missions: [
        { id: 'm1', label: '리스트 컴프리헨션으로 n * 10 만들기' },
        { id: 'm2', label: '[10, 20, 30, 40, 50] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\[\\s*(?:n\\s*\\*\\s*10|10\\s*\\*\\s*n)\\s+for\\s+n\\s+in\\s+range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)\\s*\\]',
          message: '[n * 10 for n in range(1, 6)] 형태로 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[10, 20, 30, 40, 50]',
          trim: true,
        },
      ],
      hints: [
        '각 숫자 n에 10을 곱한 식은 n * 10이에요.',
        '빈칸에 n * 10을 넣어 주세요.',
        'tens = [n * 10 for n in range(1, 6)] 로 완성해 보세요.',
      ],
      solution: 'tens = [n * 10 for n in range(1, 6)]\nprint(tens)',
    },
  },
  {
    id: 'd144',
    day: 144,
    chapter: 5,
    week: 21,
    type: 'learn',
    title: '리스트 안전하게 복사하기: copy()',
    goal: 'copy()로 원본 리스트를 건드리지 않고 독립된 복사본 리스트를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트를 `b = a`로 대입하면 같은 리스트를 함께 가리켜서 `b`를 고칠 때 `a`도 같이 바뀌어 버려요! 원본을 안전하게 지키려면 반드시 `b = a.copy()`를 써야 해요.',
        },
        {
          kind: 'analogy',
          emoji: '📄',
          body: '공책 한 권을 둘이 같이 쓰면 낙서가 같이 생기지만, 복사기로 한 부 복사(copy)하면 내 것만 따로 꾸밀 수 있어요!',
        },
        {
          kind: 'tip',
          body: 'a[:] 슬라이싱으로도 copy()처럼 새 복사본 리스트를 만들 수 있어요.',
        },
      ],
    },
    example: {
      code: 'a = [1, 2]\nb = a.copy()\nb.append(3)\nprint(a, b)',
      expectedOutput: '[1, 2] [1, 2, 3]',
      notes: [
        { line: 2, text: 'copy()로 복사해서 b에 3을 넣어도 a는 그대로예요.' },
      ],
    },
    practice: {
      instruction:
        'orig 리스트를 copy()로 복사해 backup에 담은 뒤, backup에 "별"을 추가해도 orig는 그대로 유지되게 완성해 보세요.',
      starterCode:
        'orig = ["해", "달"]\nbackup = ____\nbackup.append("별")\nprint(orig, backup)',
      missions: [
        { id: 'm1', label: 'orig.copy()로 복사본 만들기' },
        { id: 'm2', label: "['해', '달'] ['해', '달', '별'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'orig\\.copy\\s*\\(\\s*\\)',
          message: 'orig.copy() 를 사용해 안전하게 복사해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['해', '달'] ['해', '달', '별']",
          trim: true,
        },
      ],
      hints: [
        '원본이 바뀌지 않게 하려면 orig.copy()를 써요.',
        '2번째 줄 빈칸에 orig.copy()를 넣어 주세요.',
        '실행해서 orig와 backup이 서로 다른지 확인해 보세요.',
      ],
      solution:
        'orig = ["해", "달"]\nbackup = orig.copy()\nbackup.append("별")\nprint(orig, backup)',
    },
  },
  {
    id: 'd145',
    day: 145,
    chapter: 5,
    week: 21,
    type: 'learn',
    title: '리스트 오류 탐정: IndexError 잡기',
    goal: '리스트 범위를 벗어난 인덱스 오류(IndexError)의 원인을 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '항목이 3개인 리스트의 번호는 `0, 1, 2`뿐이에요. 없는 번호인 `items[3]`을 꺼내려고 하면 `IndexError`가 발생하니, 마지막 항목은 `len(items) - 1`이나 `[-1]`로 꺼내요!',
        },
        {
          kind: 'analogy',
          emoji: '🔎',
          body: '3층짜리 건물에서 4층 버튼을 눌렀을 때 울리는 안내 벨이 바로 IndexError예요!',
        },
        {
          kind: 'tip',
          body: '길이가 N인 리스트의 마지막 인덱스 번호는 항상 N - 1 (또는 -1)이에요.',
        },
      ],
    },
    example: {
      code: 'gems = ["루비", "사파이어", "에메랄드"]\nprint(gems[-1])',
      expectedOutput: '에메랄드',
      notes: [
        { line: 2, text: '3개짜리 리스트의 마지막은 3번이 아니라 2번(또는 -1번)이에요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 IndexError가 나요. 마지막 과일인 "포도"가 출력되도록 인덱스를 고쳐 보세요.',
      starterCode: 'fruits = ["사과", "배", "포도"]\nprint(fruits[3])',
      missions: [
        { id: 'm1', label: '올바른 인덱스(2 또는 -1)로 고치기' },
        { id: 'm2', label: '포도 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'fruits\\[\\s*(?:2|-1)\\s*\\]',
          message: 'fruits[2] 또는 fruits[-1] 로 마지막 칸을 가리켜 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '포도',
          trim: true,
        },
      ],
      hints: [
        '사과는 0번, 배는 1번, 포도는 2번 칸이에요.',
        'fruits[3]을 fruits[2] 또는 fruits[-1]로 바꿔 주세요.',
        '수정 후 실행해 보세요.',
      ],
      solution: 'fruits = ["사과", "배", "포도"]\nprint(fruits[-1])',
    },
  },
  {
    id: 'd146',
    day: 146,
    chapter: 5,
    week: 21,
    type: 'review',
    title: '챕터 5 총복습 퀴즈',
    goal: '리스트 추가, 필터링, 정렬, 합계를 종합해 챕터 5 최종 퀴즈를 풀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트 시장의 보스 프로젝트 바로 전 관문이에요! 리스트에서 10 이상인 숫자만 골라 오름차순으로 정렬한 뒤 합계까지 함께 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛍️',
          body: '리스트 시장에서 배운 모든 장바구니 기술을 한 번에 뽐내는 총복습이에요!',
        },
        {
          kind: 'tip',
          body: '리스트 컴프리헨션 [n for n in nums if n >= 10]이나 for+append 둘 다 좋아요.',
        },
      ],
    },
    example: {
      code: 'big = [n for n in [5, 18, 12] if n >= 10]\nbig.sort()\nprint(big, sum(big))',
      expectedOutput: '[12, 18] 30',
      notes: [
        { line: 1, text: '10 이상만 골라 정렬하고 합계를 출력해요.' },
      ],
    },
    practice: {
      instruction:
        'nums = [4, 25, 9, 15, 20]에서 10 이상인 수만 big 리스트에 담아 오름차순 정렬한 뒤 big과 sum(big)을 출력해 보세요.',
      starterCode:
        'nums = [4, 25, 9, 15, 20]\nbig = []\nfor n in nums:\n    if ____:\n        big.append(n)\n____\nprint(big, sum(big))',
      missions: [
        { id: 'm1', label: '10 이상 필터링과 big.sort() 작성하기' },
        { id: 'm2', label: '[15, 20, 25] 60 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert big == [15, 20, 25]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[15, 20, 25] 60',
          trim: true,
        },
      ],
      hints: [
        '4번째 줄 조건은 n >= 10이에요.',
        '6번째 줄에는 오름차순 정렬인 big.sort()를 적어 주세요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'nums = [4, 25, 9, 15, 20]\nbig = []\nfor n in nums:\n    if n >= 10:\n        big.append(n)\nbig.sort()\nprint(big, sum(big))',
    },
  },
  {
    id: 'd147',
    day: 147,
    chapter: 5,
    week: 21,
    type: 'project',
    title: 'Ch5 보스: 나만의 할 일(To-Do) 매니저',
    goal: '리스트 추가·완료 삭제·enumerate() 번호 출력으로 나만의 할 일 관리 앱을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '와! 리스트 시장의 마지막 **보스 프로젝트**예요! 오늘 해야 할 일을 추가하고, 끝낸 일은 완료 목록으로 옮겨 번호표와 함께 보여 주는 **나만의 할 일 매니저**를 완성해 👑 챕터 5 보물상자를 열어 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '👑',
          body: '내 책상 위에서 하루 계획을 척척 챙겨 주는 똑똑한 코딩 플래너 앱이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 주인 이름이나 새 할 일 중 한 곳만 바꿔 실행해도 성공이에요!',
        },
      ],
    },
    example: {
      code: 'owner = "파이"\nnew_task = "파이썬 10분 탐험"\ntodos = ["수학 숙제", "방 정리"]\ntodos.append(new_task)\ndone = todos.pop(0)\nprint(f"📝 {owner}의 오늘 할 일 매니저")\nprint(f"✅ 완료한 일: {done}")\nprint(f"📌 남은 할 일 ({len(todos)}개):")\nfor num, task in enumerate(todos, 1):\n    print(f"  {num}. {task}")',
      expectedOutput:
        '📝 파이의 오늘 할 일 매니저\n✅ 완료한 일: 수학 숙제\n📌 남은 할 일 (2개):\n  1. 방 정리\n  2. 파이썬 10분 탐험',
      notes: [
        { line: 1, text: '할 일 매니저의 주인 이름을 바꿔 보세요.' },
        { line: 2, text: '오늘 꼭 해내고 싶은 새 할 일을 적어 보세요.' },
        { line: 9, text: 'enumerate()로 남은 할 일에 1번부터 번호를 붙여요!' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 주인 이름(owner)이나 새 할 일(new_task) 중 한 곳 이상을 바꿔 나만의 할 일 매니저를 완성하고 갤러리에 저장해 보세요!',
      starterCode:
        'owner = "파이"\nnew_task = "파이썬 10분 탐험"\ntodos = ["수학 숙제", "방 정리"]\ntodos.append(new_task)\ndone = todos.pop(0)\nprint(f"📝 {owner}의 오늘 할 일 매니저")\nprint(f"✅ 완료한 일: {done}")\nprint(f"📌 남은 할 일 ({len(todos)}개):")\nfor num, task in enumerate(todos, 1):\n    print(f"  {num}. {task}")',
      missions: [
        { id: 'm1', label: '오류 없이 할 일 매니저 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 owner나 2번째 줄 new_task를 내 오늘 계획으로 바꿔 보세요.',
        '에디터 아래 추천 칩을 누르면 바로 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 누르면 👑 챕터 5 보물상자가 열려요!',
      ],
      solution:
        'owner = "서연"\nnew_task = "강아지 산책하기"\ntodos = ["수학 숙제", "방 정리"]\ntodos.append(new_task)\ndone = todos.pop(0)\nprint(f"📝 {owner}의 오늘 할 일 매니저")\nprint(f"✅ 완료한 일: {done}")\nprint(f"📌 남은 할 일 ({len(todos)}개):")\nfor num, task in enumerate(todos, 1):\n    print(f"  {num}. {task}")',
    },
    project: {
      level: 'extend',
      isBoss: true,
      baseCode:
        'owner = "파이"\nnew_task = "파이썬 10분 탐험"\ntodos = ["수학 숙제", "방 정리"]\ntodos.append(new_task)\ndone = todos.pop(0)\nprint(f"📝 {owner}의 오늘 할 일 매니저")\nprint(f"✅ 완료한 일: {done}")\nprint(f"📌 남은 할 일 ({len(todos)}개):")\nfor num, task in enumerate(todos, 1):\n    print(f"  {num}. {task}")',
      remixSlots: [
        {
          line: 1,
          label: '매니저 주인',
          options: ['서연', '도윤', '별빛탐험가'],
        },
        {
          line: 2,
          label: '오늘 추가할 할 일',
          options: ['강아지 산책하기', '동화책 20쪽 읽기', '줄넘기 50번 하기'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👑 Ch5 보스: 나만의 할 일(To-Do) 매니저',
      },
    },
    reward: {
      badgeId: 'chapter-5',
      chestTier: 'chapter',
    },
  },
];
