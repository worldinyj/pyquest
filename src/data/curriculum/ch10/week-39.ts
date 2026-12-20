import type { Lesson } from '@/lib/schema';

export const week39Lessons: Lesson[] = [
  {
    id: 'd267',
    day: 267,
    chapter: 10,
    week: 39,
    type: 'learn',
    title: '수학 도구함 열기: import math',
    goal: 'math 모듈을 불러와 제곱근(sqrt)과 원주율(pi)을 계산에 활용할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에는 미리 만들어 둔 유용한 도구함인 **모듈**이 아주 많아요! `import math`로 수학 도구함을 열면 제곱근 `sqrt()`와 원주율 `pi`를 바로 꺼내 쓸 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧰',
          body: '직접 망치를 만들지 않고 공구함(math)에서 필요한 도구를 쏙 꺼내 쓰는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'math.sqrt(25)는 제곱해서 25가 되는 수인 5.0을 돌려줘요.',
        },
      ],
    },
    example: {
      code: 'import math\nprint(math.sqrt(36))\nprint(round(math.pi, 2))',
      expectedOutput: '6.0\n3.14',
      notes: [
        { line: 2, text: '36의 제곱근 6.0을 구해요.' },
        { line: 3, text: '원주율 pi를 소수 둘째 자리로 반올림해요.' },
      ],
    },
    practice: {
      instruction:
        'math 모듈을 불러와 81의 제곱근(9.0)과 반지름 10인 원의 둘레(round(2 * math.pi * 10, 1))를 출력해 보세요.',
      starterCode:
        'import ____\nprint(math.sqrt(81))\nprint(round(2 * math.pi * 10, 1))',
      missions: [
        { id: 'm1', label: 'import math로 수학 모듈 불러오기' },
        { id: 'm2', label: '9.0과 62.8 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'import\\s+math',
          message: 'import math 로 수학 모듈을 불러와 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '9.0\n62.8',
          trim: true,
        },
      ],
      hints: [
        '수학 모듈 이름은 math예요.',
        '1번째 줄 빈칸에 math를 넣어 주세요.',
        '실행해서 9.0과 62.8이 나오는지 확인해요.',
      ],
      solution:
        'import math\nprint(math.sqrt(81))\nprint(round(2 * math.pi * 10, 1))',
    },
  },
  {
    id: 'd268',
    day: 268,
    chapter: 10,
    week: 39,
    type: 'learn',
    title: '올림·내림·최대공약수: ceil, floor, gcd',
    goal: 'math 모듈의 ceil(), floor(), gcd()로 실생활 올림·내림과 최대공약수를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`ceil()`은 소수를 무조건 위로 올림하고, `floor()`는 아래로 내림해요! `gcd(a, b)`는 두 수의 **최대공약수**를 단 한 줄로 구해 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🚌',
          body: '25명이 4인승 택시를 탈 때 6.25대 → 7대가 필요할 때 쓰는 "무조건 올림"이 바로 ceil()이에요!',
        },
        {
          kind: 'tip',
          body: 'ceil은 천장(위로 올림), floor는 바닥(아래로 내림)이라는 영어 뜻으로 외우면 쉬워요.',
        },
      ],
    },
    example: {
      code: 'import math\nprint(math.ceil(25 / 4))\nprint(math.floor(3.9))\nprint(math.gcd(12, 18))',
      expectedOutput: '7\n3\n6',
      notes: [
        { line: 2, text: '6.25를 올림해 7을 돌려줘요.' },
        { line: 4, text: '12와 18의 최대공약수 6을 구해요.' },
      ],
    },
    practice: {
      instruction:
        '사탕 29개를 6개씩 포장할 때 필요한 상자 수(올림)와 24, 36의 최대공약수를 출력해 보세요.',
      starterCode:
        'import math\nboxes = math.____(29 / 6)\ncommon = math.____(24, 36)\nprint(boxes, common)',
      missions: [
        { id: 'm1', label: 'math.ceil과 math.gcd 사용하기' },
        { id: 'm2', label: '5 12 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'math\\.ceil[\\s\\S]*math\\.gcd',
          message: 'math.ceil과 math.gcd를 차례대로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '5 12',
          trim: true,
        },
      ],
      hints: [
        '올림 함수는 ceil, 최대공약수 함수는 gcd예요.',
        '2번째 줄에 ceil, 3번째 줄에 gcd를 넣어 주세요.',
        '실행해서 5 12가 나오는지 확인해요.',
      ],
      solution:
        'import math\nboxes = math.ceil(29 / 6)\ncommon = math.gcd(24, 36)\nprint(boxes, common)',
    },
  },
  {
    id: 'd269',
    day: 269,
    chapter: 10,
    week: 39,
    type: 'learn',
    title: '주사위 굴리기: random과 randint',
    goal: 'random 모듈의 randint(a, b)로 범위 안의 무작위 정수를 뽑고 seed()의 역할을 이해할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임의 두근거리는 주사위나 뽑기는 `import random` 모듈로 만들어요! `randint(1, 6)`은 1부터 6까지 양쪽 끝을 포함해 무작위 정수를 뽑아 주고, `seed(번호)`를 정하면 매번 같은 순서로 테스트할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎲',
          body: '주사위를 데구르르 굴려 1~6 중 아무 눈이나 나오게 해 주는 행운 상자예요!',
        },
        {
          kind: 'tip',
          body: 'range(1, 6)은 5까지지만, random.randint(1, 6)은 6까지 모두 포함돼요!',
        },
      ],
    },
    example: {
      code: 'import random\nrandom.seed(7)\nd1 = random.randint(1, 6)\nd2 = random.randint(1, 6)\nprint(d1, d2)',
      expectedOutput: '3 2',
      notes: [
        { line: 2, text: 'seed(7)을 고정하면 연습할 때 항상 같은 결과가 나와요.' },
        { line: 3, text: '1 이상 6 이하 정수 주사위를 굴려요.' },
      ],
    },
    practice: {
      instruction:
        'random.seed(42)를 고정한 뒤 주사위(1~6)를 두 번 굴려 두 눈을 출력해 보세요.',
      starterCode:
        'import random\nrandom.seed(42)\na = random.____(1, 6)\nb = random.____(1, 6)\nprint(a, b)',
      missions: [
        { id: 'm1', label: 'random.randint(1, 6) 두 번 호출하기' },
        { id: 'm2', label: '6 1 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'random\\.randint\\s*\\(\\s*1\\s*,\\s*6\\s*\\)',
          message: 'random.randint(1, 6)으로 주사위를 굴려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '6 1',
          trim: true,
        },
      ],
      hints: [
        '범위 안에서 정수를 뽑는 함수는 randint예요.',
        '두 빈칸에 모두 randint를 넣어 주세요.',
        '실행해서 6 1이 나오는지 확인해요!',
      ],
      solution:
        'import random\nrandom.seed(42)\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint(a, b)',
    },
  },
  {
    id: 'd270',
    day: 270,
    chapter: 10,
    week: 39,
    type: 'learn',
    title: '제비뽑기와 카드 섞기: choice와 shuffle',
    goal: 'choice()로 리스트에서 하나를 뽑고 shuffle()로 리스트 순서를 무작위로 섞을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`choice(리스트)`는 리스트 항목 중 무작위로 하나를 쏙 뽑아 줘요! `shuffle(리스트)`는 카드 덱을 섞듯이 리스트 안의 순서를 제자리에서 뒤섞어 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🃏',
          body: '제비뽑기 통에서 종이 하나를 뽑는 게 choice(), 트럼프 카드 한 벌을 촤르륵 섞는 게 shuffle()이에요!',
        },
        {
          kind: 'tip',
          body: 'shuffle(cards)은 새 리스트를 돌려주지 않고 원래 cards 리스트를 직접 섞어요.',
        },
      ],
    },
    example: {
      code: 'import random\nrandom.seed(1)\nfruits = ["사과", "포도", "딸기"]\nprint(random.choice(fruits))',
      expectedOutput: '사과',
      notes: [
        { line: 4, text: 'fruits 리스트에서 항목 1개를 뽑아요.' },
      ],
    },
    practice: {
      instruction:
        'random.seed(5)로 고정한 뒤 cards 리스트를 shuffle()로 섞어 출력해 보세요.',
      starterCode:
        'import random\nrandom.seed(5)\ncards = ["A", "B", "C", "D"]\nrandom.____(cards)\nprint(cards)',
      missions: [
        { id: 'm1', label: 'random.shuffle(cards)로 카드 섞기' },
        { id: 'm2', label: "['A', 'B', 'D', 'C'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'random\\.shuffle\\s*\\(\\s*cards\\s*\\)',
          message: 'random.shuffle(cards)로 카드를 섞어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['A', 'B', 'D', 'C']",
          trim: true,
        },
      ],
      hints: [
        '리스트 순서를 섞는 함수는 shuffle이에요.',
        '4번째 줄 빈칸에 shuffle을 넣어 주세요.',
        '실행해서 섞인 카드 목록을 확인해요!',
      ],
      solution:
        'import random\nrandom.seed(5)\ncards = ["A", "B", "C", "D"]\nrandom.shuffle(cards)\nprint(cards)',
    },
  },
  {
    id: 'd271',
    day: 271,
    chapter: 10,
    week: 39,
    type: 'learn',
    title: '필요한 도구만 쏙! from ... import ...',
    goal: 'from 모듈 import 함수 문법으로 모듈 이름 없이 함수를 짧고 깔끔하게 부를 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`from random import randint, seed`처럼 쓰면 앞에 `random`을 매번 붙이지 않고 바로 `randint(1, 10)`처럼 부를 수 있어요! 자주 쓰는 함수 몇 개만 꺼내 쓸 때 코드가 아주 깔끔해진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '✏️',
          body: '필통을 매번 열지 않고 자주 쓰는 연필과 지우개만 책상 위에 꺼내 두고 바로 쓰는 거예요!',
        },
        {
          kind: 'tip',
          body: 'from math import sqrt, pi 처럼 쉼표로 여러 개를 한꺼번에 꺼내 올 수 있어요.',
        },
      ],
    },
    example: {
      code: 'from random import seed, randint\nseed(10)\nprint(randint(1, 10))',
      expectedOutput: '10',
      notes: [
        { line: 1, text: 'seed와 randint만 콕 집어 불러왔어요.' },
      ],
    },
    practice: {
      instruction:
        'from math import sqrt, ceil 을 사용해 sqrt(49)와 ceil(4.2)를 출력해 보세요.',
      starterCode:
        'from math import ____, ____\nprint(sqrt(49), ceil(4.2))',
      missions: [
        { id: 'm1', label: 'from math import sqrt, ceil 작성하기' },
        { id: 'm2', label: '7.0 5 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'from\\s+math\\s+import\\s+.*sqrt.*ceil|from\\s+math\\s+import\\s+.*ceil.*sqrt',
          message: 'from math import sqrt, ceil 로 두 함수를 불러와 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '7.0 5',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에서 sqrt와 ceil을 바로 쓰고 있어요.',
        '1번째 줄 빈칸에 sqrt, ceil을 넣어 주세요.',
        '실행해서 7.0 5가 나오는지 확인해요.',
      ],
      solution: 'from math import sqrt, ceil\nprint(sqrt(49), ceil(4.2))',
    },
  },
  {
    id: 'd272',
    day: 272,
    chapter: 10,
    week: 39,
    type: 'review',
    title: '39주차 복습: 중복 없는 행운 번호 뽑기',
    goal: 'random 모듈의 sample()로 중복 없이 행운 번호 3개를 뽑고 정렬해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '39주차에 배운 `random` 모듈을 복습해요! `sample(범위, 개수)`는 같은 숫자가 두 번 나오지 않게 **중복 없이** 원하는 개수만큼 쏙 뽑아 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎱',
          body: '추첨기에서 공을 하나씩 꺼내되 이미 뽑은 공은 다시 넣지 않는 로또 번호 뽑기예요!',
        },
        {
          kind: 'tip',
          body: 'sorted(random.sample(range(1, 21), 3))처럼 정렬하면 번호가 보기 좋게 나와요.',
        },
      ],
    },
    example: {
      code: 'import random\nrandom.seed(3)\nlucky = sorted(random.sample(range(1, 11), 3))\nprint(lucky)',
      expectedOutput: '[3, 4, 9]',
      notes: [
        { line: 3, text: '1~10 중에서 중복 없이 3개를 뽑아 오름차순 정렬해요.' },
      ],
    },
    practice: {
      instruction:
        'random.seed(9)로 고정한 뒤 1부터 20 사이에서 중복 없이 3개 번호를 뽑아 정렬해 출력해 보세요.',
      starterCode:
        'import random\nrandom.seed(9)\nnums = sorted(random.____(range(1, 21), 3))\nprint(nums)',
      missions: [
        { id: 'm1', label: 'random.sample()로 중복 없이 뽑기' },
        { id: 'm2', label: '[9, 12, 15] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'random\\.sample\\s*\\(',
          message: 'random.sample()을 사용해 중복 없이 뽑아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[9, 12, 15]',
          trim: true,
        },
      ],
      hints: [
        '중복 없이 여러 개를 뽑는 함수는 sample이에요.',
        '3번째 줄 빈칸에 sample을 넣어 주세요.',
        '실행해서 [9, 12, 15]가 나오는지 확인해요!',
      ],
      solution:
        'import random\nrandom.seed(9)\nnums = sorted(random.sample(range(1, 21), 3))\nprint(nums)',
    },
  },
  {
    id: 'd273',
    day: 273,
    chapter: 10,
    week: 39,
    type: 'project',
    title: '놀이: 보물 상자 뽑기 시뮬레이터',
    goal: 'random 모듈의 seed와 choice를 활용해 보물 상자 N회 뽑기 시뮬레이터를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '39주차 놀이 데이예요! 행운 번호(시드)와 상자 개수를 정하면 전설 아이템이 나올지 두근두근 열어 보는 **보물 상자 뽑기 시뮬레이터**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎁',
          body: '게임 속 랜덤 보물 상자를 여러 번 열어 어떤 아이템이 나왔는지 기록해 주는 뽑기 기계예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 행운 시드 번호나 열 상자 개수 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'lucky_seed = 7\nbox_count = 3\nimport random\nrandom.seed(lucky_seed)\nloots = ["별빛 검", "무지개 물약", "황금 열쇠", "전설 왕관"]\nfound = [random.choice(loots) for _ in range(box_count)]\nprint(f"🎁 보물 상자 {box_count}개 개봉 결과 (행운번호 {lucky_seed})")\nfor i, item in enumerate(found, 1):\n    print(f"  {i}번 상자: ✨ {item}")',
      expectedOutput:
        '🎁 보물 상자 3개 개봉 결과 (행운번호 7)\n  1번 상자: ✨ 황금 열쇠\n  2번 상자: ✨ 무지개 물약\n  3번 상자: ✨ 전설 왕관',
      notes: [
        { line: 6, text: 'box_count번 반복해 무작위 보물을 뽑아요.' },
      ],
    },
    practice: {
      instruction:
        '행운 번호(lucky_seed)나 상자 개수(box_count)를 바꿔 보물 상자를 열어 보세요.',
      starterCode:
        'lucky_seed = 7\nbox_count = 3\nimport random\nrandom.seed(lucky_seed)\nloots = ["별빛 검", "무지개 물약", "황금 열쇠", "전설 왕관"]\nfound = [random.choice(loots) for _ in range(box_count)]\nprint(f"🎁 보물 상자 {box_count}개 개봉 결과 (행운번호 {lucky_seed})")\nfor i, item in enumerate(found, 1):\n    print(f"  {i}번 상자: ✨ {item}")',
      missions: [
        { id: 'm1', label: '보물 상자 뽑기 오류 없이 실행하기' },
        { id: 'm2', label: '행운 번호나 상자 개수를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 lucky_seed를 12나 99로 바꾸면 다른 보물이 나와요!',
        '2번째 줄 box_count를 5로 바꾸면 5개 상자를 한꺼번에 열어요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'lucky_seed = 12\nbox_count = 5\nimport random\nrandom.seed(lucky_seed)\nloots = ["별빛 검", "무지개 물약", "황금 열쇠", "전설 왕관"]\nfound = [random.choice(loots) for _ in range(box_count)]\nprint(f"🎁 보물 상자 {box_count}개 개봉 결과 (행운번호 {lucky_seed})")\nfor i, item in enumerate(found, 1):\n    print(f"  {i}번 상자: ✨ {item}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'lucky_seed = 7\nbox_count = 3\nimport random\nrandom.seed(lucky_seed)\nloots = ["별빛 검", "무지개 물약", "황금 열쇠", "전설 왕관"]\nfound = [random.choice(loots) for _ in range(box_count)]\nprint(f"🎁 보물 상자 {box_count}개 개봉 결과 (행운번호 {lucky_seed})")\nfor i, item in enumerate(found, 1):\n    print(f"  {i}번 상자: ✨ {item}")',
      remixSlots: [
        {
          line: 1,
          label: '행운 번호',
          options: ['12', '42', '99'],
        },
        {
          line: 2,
          label: '열어 볼 상자 수',
          options: ['2', '5', '6'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '보물 상자 뽑기',
      },
    },
  },
];
