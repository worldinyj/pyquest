import type { Lesson } from '@/lib/schema';

/**
 * Chapter 2 · Week 5 (Day 29~35)
 * 개념 계획: 변수란 → 변수 이름 짓기 → 변수 바꾸기 → 변수로 계산 → 변수 출력 조합 / 복습 / 이름 인사 봇
 */
export const ch2Week05Lessons: Lesson[] = [
  {
    id: 'd029',
    day: 29,
    chapter: 2,
    week: 5,
    type: 'learn',
    title: '변수는 이름표 붙은 상자',
    goal: '변수에 값을 저장하고 print()로 꺼내 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수는 값을 담아 두는 저장 공간이에요. `이름 = 값`처럼 쓰면 오른쪽 값을 왼쪽 이름표 상자에 쏙 넣어 두고, 필요할 때마다 이름으로 꺼내 쓸 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '🐿️',
          body: '다람쥐가 도토리를 이름표 붙은 상자에 챙겨 두었다가 필요할 때 꺼내는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '변수를 출력할 때는 따옴표 없이 `print(name)`처럼 써야 상자 안의 값이 나와요.',
        },
      ],
    },
    example: {
      code: 'hero = "파이"\nprint(hero)',
      expectedOutput: '파이',
      notes: [
        { line: 1, text: 'hero 상자에 "파이"를 저장했어요.' },
        { line: 2, text: '따옴표 없이 hero를 쓰면 상자 속 파이 가 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'pet 변수에 "다람쥐"를 저장한 뒤, print()로 pet 변수의 값을 출력해 보세요.',
      starterCode: 'pet = "____"\nprint(____)',
      missions: [
        { id: 'm1', label: 'pet 변수에 "다람쥐" 저장하기' },
        { id: 'm2', label: '화면에 다람쥐 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert pet == "다람쥐"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '다람쥐',
          trim: true,
        },
      ],
      hints: [
        '첫 줄 빈칸에는 다람쥐를 넣어 주세요.',
        '둘째 줄 print() 안에는 따옴표 없이 변수 이름 pet을 넣어요.',
        'pet = "다람쥐" 와 print(pet) 으로 완성해 보세요.',
      ],
      solution: 'pet = "다람쥐"\nprint(pet)',
    },
    reward: {
      badgeId: 'first-var',
    },
  },
  {
    id: 'd030',
    day: 30,
    chapter: 2,
    week: 5,
    type: 'learn',
    title: '멋진 변수 이름 짓기',
    goal: '파이썬 규칙에 맞게 읽기 쉬운 변수 이름을 지을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수 이름은 영문·숫자·밑줄(`_`)을 쓸 수 있지만, 숫자로 시작하거나 띄어쓰기를 넣으면 안 돼요. 두 단어를 이을 때는 `my_score`처럼 밑줄(`_`)을 써요.',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '필통에 `a`라고 적기보다 `my_pencil`처럼 내용물이 한눈에 보이게 적는 이름표예요!',
        },
        {
          kind: 'tip',
          body: '1st_place처럼 숫자로 시작하거나 my score처럼 띄어쓰면 SyntaxError가 나요.',
        },
      ],
    },
    example: {
      code: 'my_level = 3\nfav_food = "피자"\nprint(my_level, fav_food)',
      expectedOutput: '3 피자',
      notes: [
        { line: 1, text: '두 단어를 밑줄(_)로 이어 읽기 쉽게 지었어요.' },
        { line: 2, text: '어떤 값이 들었는지 이름만 보고도 알 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '규칙에 맞지 않는 변수 이름을 my_score로 고쳐서 95를 출력해 보세요.',
      starterCode: '1my score = 95\nprint(1my score)',
      missions: [
        { id: 'm1', label: 'my_score 변수에 95 저장하기' },
        { id: 'm2', label: '화면에 95 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert my_score == 95',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '95',
          trim: true,
        },
      ],
      hints: [
        '변수 이름 맨 앞의 숫자 1과 중간 띄어쓰기를 없애야 해요.',
        '두 줄 모두 변수 이름을 my_score로 똑같이 바꿔 주세요.',
        'my_score = 95 와 print(my_score) 로 고쳐 보세요.',
      ],
      solution: 'my_score = 95\nprint(my_score)',
    },
  },
  {
    id: 'd031',
    day: 31,
    chapter: 2,
    week: 5,
    type: 'learn',
    title: '변수 안의 값 바꾸기',
    goal: '이미 만든 변수에 새 값을 넣어 내용을 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수는 이름처럼 안의 값이 바뀔 수 있어요! 같은 변수 이름에 `=`로 새 값을 넣으면 이전 값은 사라지고 새 값으로 바뀌어요.',
        },
        {
          kind: 'analogy',
          emoji: '🔄',
          body: '화이트보드에 적힌 점수를 지우고 새로 올라간 점수를 다시 적는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '위에서 아래로 실행되므로 print()를 값 바꾸기 전에 쓰면 옛날 값이, 후에 쓰면 새 값이 나와요.',
        },
      ],
    },
    example: {
      code: 'coins = 10\nprint(coins)\ncoins = 50\nprint(coins)',
      expectedOutput: '10\n50',
      notes: [
        { line: 1, text: '처음에는 coins 상자에 10을 넣었어요.' },
        { line: 3, text: '같은 coins 상자를 50으로 바꿨어요.' },
      ],
    },
    practice: {
      instruction:
        'level 변수를 처음에 1로 출력한 뒤, 값을 2로 바꿔 한 번 더 출력해 보세요.',
      starterCode: 'level = 1\nprint(level)\nlevel = ____\nprint(level)',
      missions: [
        { id: 'm1', label: 'level 변수 값을 2로 바꾸기' },
        { id: 'm2', label: '첫 줄 1, 둘째 줄 2 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert level == 2',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1\n2',
          trim: true,
        },
      ],
      hints: [
        '3번째 줄의 빈칸에 바꿀 새 숫자를 넣어 보세요.',
        'level = 2 처럼 따옴표 없이 숫자 2를 적어요.',
        'level = 2 로 고친 뒤 실행해 보세요.',
      ],
      solution: 'level = 1\nprint(level)\nlevel = 2\nprint(level)',
    },
  },
  {
    id: 'd032',
    day: 32,
    chapter: 2,
    week: 5,
    type: 'learn',
    title: '변수끼리 계산하기',
    goal: '숫자가 담긴 변수들을 계산해 새 변수에 저장할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '숫자가 들어 있는 변수끼리 `+`, `-`, `*`, `/`로 계산할 수 있어요. 계산한 결과를 또 다른 변수에 저장해 두면 코드가 훨씬 읽기 쉬워져요.',
        },
        {
          kind: 'analogy',
          emoji: '🧺',
          body: '사과 바구니(`apple`)와 배 바구니(`pear`)를 합쳐 큰 과일 바구니(`total`)에 담는 거예요!',
        },
        {
          kind: 'tip',
          body: '변수 이름을 한 글자라도 틀리면 NameError가 나니 철자를 꼭 확인해 주세요.',
        },
      ],
    },
    example: {
      code: 'apple = 4\npear = 3\ntotal = apple + pear\nprint(total)',
      expectedOutput: '7',
      notes: [
        { line: 3, text: 'apple과 pear 상자 안의 숫자를 더해 total에 담아요.' },
        { line: 4, text: '합계 7이 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'price = 500과 count = 4를 곱해 total 변수에 저장하고, total을 출력해 보세요.',
      starterCode: 'price = 500\ncount = 4\ntotal = ____\nprint(total)',
      missions: [
        { id: 'm1', label: 'price와 count를 곱해 total에 저장하기' },
        { id: 'm2', label: '화면에 2000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'price\\s*\\*\\s*count|count\\s*\\*\\s*price',
          message: '2000을 직접 쓰지 말고 price * count로 계산해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '2000',
          trim: true,
        },
      ],
      hints: [
        'total = 오른쪽에 두 변수의 곱셈식을 적어 보세요.',
        'price * count 처럼 변수 이름을 *로 연결하면 돼요.',
        'total = price * count 로 완성하고 실행해 보세요.',
      ],
      solution: 'price = 500\ncount = 4\ntotal = price * count\nprint(total)',
    },
  },
  {
    id: 'd033',
    day: 33,
    chapter: 2,
    week: 5,
    type: 'learn',
    title: '여러 변수를 한 문장으로 출력하기',
    goal: 'print() 안에서 글자와 여러 변수를 쉼표로 조합해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`print()` 안에 따옴표 글자와 변수를 쉼표(`,`)로 섞어 쓰면 멋진 소개 문장이 완성돼요. 변수 값만 바꾸면 문장 내용도 자동으로 바뀐답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📣',
          body: '안내 방송 대본의 빈칸에 이름과 숫자를 자동으로 채워 읽어 주는 방송국이에요!',
        },
        {
          kind: 'tip',
          body: '변수 이름에는 따옴표를 쓰지 않고, 안내 글자에만 따옴표를 써 주세요.',
        },
      ],
    },
    example: {
      code: 'name = "파이"\nstars = 12\nprint(name, "탐험가의 별:", stars, "개")',
      expectedOutput: '파이 탐험가의 별: 12 개',
      notes: [
        { line: 3, text: 'name, 글자, stars, 글자를 쉼표로 차례대로 연결했어요.' },
      ],
    },
    practice: {
      instruction:
        'city와 weather 변수를 사용해 화면에 서울 날씨는 맑음 이에요!가 나오게 만들어 보세요.',
      starterCode:
        'city = "서울"\nweather = "맑음"\nprint(____, "날씨는", ____, "이에요!")',
      missions: [
        { id: 'm1', label: 'city와 weather 변수 모두 사용하기' },
        { id: 'm2', label: '서울 날씨는 맑음 이에요! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\([^)]*city[^)]*weather[^)]*\\)',
          message: 'print() 안에 city와 weather 변수를 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '서울 날씨는 맑음 이에요!',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸에는 도시 변수, 두 번째 빈칸에는 날씨 변수를 넣어요.',
        '변수 이름 city와 weather에는 따옴표를 붙이지 마세요.',
        'print(city, "날씨는", weather, "이에요!") 로 완성해 보세요.',
      ],
      solution:
        'city = "서울"\nweather = "맑음"\nprint(city, "날씨는", weather, "이에요!")',
    },
  },
  {
    id: 'd034',
    day: 34,
    chapter: 2,
    week: 5,
    type: 'review',
    title: '5주차 복습: 변수 마을 입문 점검',
    goal: '변수 만들기, 값 바꾸기, 변수 계산과 출력을 한 번에 복습해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수 마을에서의 첫 주를 멋지게 마쳤어요! 변수에 값을 넣고, 값을 더해서 바꾸고, 문장으로 출력하는 흐름을 한 번에 연습해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌰',
          body: '오전에 주운 도토리와 오후에 주운 도토리를 합쳐 총 개수를 세어 보는 시간이에요!',
        },
        {
          kind: 'tip',
          body: 'acorn = acorn + 5 처럼 자기 자신에 숫자를 더해 값을 키울 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'coins = 20\ncoins = coins + 10\nprint("모은 코인:", coins)',
      expectedOutput: '모은 코인: 30',
      notes: [
        { line: 2, text: '원래 coins(20)에 10을 더해 30으로 바꿨어요.' },
      ],
    },
    practice: {
      instruction:
        'acorn을 10으로 시작한 뒤 5를 더해서 새 값으로 바꾸고, 도토리 개수: 15를 출력해 보세요.',
      starterCode: 'acorn = 10\nacorn = acorn + ____\nprint("도토리 개수:", ____)',
      missions: [
        { id: 'm1', label: 'acorn 값을 15로 업데이트하기' },
        { id: 'm2', label: '도토리 개수: 15 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert acorn == 15',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '도토리 개수: 15',
          trim: true,
        },
      ],
      hints: [
        '10에서 15가 되려면 5를 더하면 돼요.',
        '둘째 줄 빈칸에는 5, 셋째 줄 빈칸에는 변수 이름 acorn을 넣어 보세요.',
        'acorn = acorn + 5 와 print("도토리 개수:", acorn) 으로 완성해 보세요.',
      ],
      solution: 'acorn = 10\nacorn = acorn + 5\nprint("도토리 개수:", acorn)',
    },
  },
  {
    id: 'd035',
    day: 35,
    chapter: 2,
    week: 5,
    type: 'project',
    title: '이름 인사 봇',
    goal: '변수 값만 바꿔도 여러 줄의 인사말이 자동으로 바뀌는 인사 봇을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수의 진짜 힘은 한 곳만 바꿔도 코드 전체가 자동으로 바뀌는 거예요! `name`과 `greeting` 변수만 바꿔 나만의 친절한 인사 봇을 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🤖',
          body: '이름표만 갈아 끼우면 누구에게나 다정하게 인사해 주는 꼬마 로봇이에요!',
        },
        {
          kind: 'tip',
          body: '1~3번째 줄 변수 값 중 한 곳만 바꿔도 아래 print() 문장이 모두 자동으로 바뀌어요.',
        },
      ],
    },
    example: {
      code: 'name = "파이"\ngreeting = "반가워요"\nitem = "코딩 지팡이"\nprint("🤖 삐리릭!", name, "님", greeting + "!")\nprint("오늘의 행운 아이템은", item, "이에요! ✨")',
      expectedOutput:
        '🤖 삐리릭! 파이 님 반가워요!\n오늘의 행운 아이템은 코딩 지팡이 이에요! ✨',
      notes: [
        { line: 1, text: 'name 변수만 바꾸면 인사 받는 이름이 자동으로 바뀌어요.' },
        { line: 3, text: '오늘의 행운 아이템도 마음대로 골라 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 변수 값 중 한 곳 이상을 바꿔 나만의 이름 인사 봇을 실행하고 갤러리에 저장해 보세요!',
      starterCode:
        'name = "파이"\ngreeting = "반가워요"\nitem = "코딩 지팡이"\nprint("🤖 삐리릭!", name, "님", greeting + "!")\nprint("오늘의 행운 아이템은", item, "이에요! ✨")',
      missions: [
        { id: 'm1', label: '오류 없이 이름 인사 봇 실행하기' },
        { id: 'm2', label: '변수 값 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1, 2, 3번째 줄의 따옴표 안 글자를 원하는 말로 바꿔 보세요.',
        '에디터 아래 칩을 콕 누르면 손쉽게 바꿀 수 있어요.',
        '한 곳을 바꾼 뒤 ▶ 실행 → ✔ 제출을 눌러 완성해 보세요!',
      ],
      solution:
        'name = "하준"\ngreeting = "반가워요"\nitem = "코딩 지팡이"\nprint("🤖 삐리릭!", name, "님", greeting + "!")\nprint("오늘의 행운 아이템은", item, "이에요! ✨")',
    },
    project: {
      level: 'remix',
      baseCode:
        'name = "파이"\ngreeting = "반가워요"\nitem = "코딩 지팡이"\nprint("🤖 삐리릭!", name, "님", greeting + "!")\nprint("오늘의 행운 아이템은", item, "이에요! ✨")',
      remixSlots: [
        {
          line: 1,
          label: '이름',
          options: ['하준', '서연', '지호'],
        },
        {
          line: 2,
          label: '인사말',
          options: ['좋은 하루예요', '오늘도 화이팅', '환영해요'],
        },
        {
          line: 3,
          label: '행운 아이템',
          options: ['반짝이는 별', '네잎클로버', '황금 연필'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🤖 나만의 이름 인사 봇',
      },
    },
  },
];
