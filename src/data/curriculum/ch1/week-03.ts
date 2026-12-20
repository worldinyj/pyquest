import type { Lesson } from '@/lib/schema';

/**
 * Chapter 1 · Week 3 (Day 15~21)
 * 개념 계획: 숫자 출력 → 덧셈·뺄셈 → 곱셈·나눗셈 → 계산 순서 → print로 계산 결과 말하기 / 복습 / 간식 영수증
 */
export const ch1Week03Lessons: Lesson[] = [
  {
    id: 'd015',
    day: 15,
    chapter: 1,
    week: 3,
    type: 'learn',
    title: '숫자 그대로 출력하기',
    goal: '따옴표 없이 숫자를 print()로 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서 숫자는 따옴표 없이 그대로 `print()` 안에 넣을 수 있어요. 따옴표 없는 숫자는 나중에 계산할 때 쓸 수 있는 진짜 숫자예요.',
        },
        {
          kind: 'analogy',
          emoji: '🔢',
          body: '따옴표 없는 `100`은 계산할 수 있는 진짜 동전이고, `"100"`은 종이에 적은 그림 숫자예요!',
        },
        {
          kind: 'tip',
          body: '숫자 사이에 쉼표(,)를 넣으면 천 단위가 아니라 서로 다른 두 숫자로 인식돼요. 1000은 붙여서 써 주세요.',
        },
      ],
    },
    example: {
      code: 'print(7)\nprint(365)',
      expectedOutput: '7\n365',
      notes: [
        { line: 1, text: '따옴표 없이 숫자 7을 출력해요.' },
        { line: 2, text: '큰 숫자도 쉼표 없이 붙여서 적어요.' },
      ],
    },
    practice: {
      instruction:
        '따옴표 없이 숫자 100과 2026을 두 줄로 차례대로 출력해 보세요.',
      starterCode: 'print(____)\nprint(____)',
      missions: [
        { id: 'm1', label: '따옴표 없이 숫자 출력하기' },
        { id: 'm2', label: '첫 줄 100, 둘째 줄 2026 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\(\\s*100\\s*\\)',
          message: '따옴표 없이 print(100)처럼 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '100\n2026',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸에는 100, 두 번째 빈칸에는 2026을 넣어 보세요.',
        '숫자 앞뒤에 따옴표(" ")를 붙이지 마세요.',
        'print(100) 과 print(2026) 으로 적어 보세요.',
      ],
      solution: 'print(100)\nprint(2026)',
    },
  },
  {
    id: 'd016',
    day: 16,
    chapter: 1,
    week: 3,
    type: 'learn',
    title: '파이썬으로 더하고 빼기',
    goal: '+와 - 기호로 덧셈과 뺄셈 결과를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`print()` 안에 숫자 덧셈(`+`)이나 뺄셈(`-`)을 적으면 파이썬이 계산 결과를 바로 알려 줘요. 식에 따옴표를 붙이면 계산하지 않고 글자 그대로 나오니 주의하세요.',
        },
        {
          kind: 'analogy',
          emoji: '🧮',
          body: '파이썬은 눈 깜짝할 사이에 답을 구해 주는 초고속 계산기예요!',
        },
        {
          kind: 'tip',
          body: 'print("3 + 5")는 글자 3 + 5가 나오고, print(3 + 5)는 계산 결과 8이 나와요.',
        },
      ],
    },
    example: {
      code: 'print(12 + 8)\nprint(50 - 15)',
      expectedOutput: '20\n35',
      notes: [
        { line: 1, text: '12 더하기 8의 결과인 20이 출력돼요.' },
        { line: 2, text: '50 빼기 15의 결과인 35가 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        '첫 줄에 25 + 15의 결과를, 둘째 줄에 100 - 37의 결과를 파이썬으로 계산해 출력해 보세요.',
      starterCode: 'print(____)\nprint(____)',
      missions: [
        { id: 'm1', label: '+와 - 연산자 사용하기' },
        { id: 'm2', label: '계산 결과 40과 63 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '25\\s*\\+\\s*15[\\s\\S]*100\\s*-\\s*37',
          message: '답을 직접 쓰지 말고 25 + 15와 100 - 37 식으로 계산해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '40\n63',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 print() 안에 25 + 15를 넣어 보세요.',
        '두 번째 print() 안에 100 - 37을 따옴표 없이 넣어 주세요.',
        'print(25 + 15) 와 print(100 - 37) 을 실행해 보세요.',
      ],
      solution: 'print(25 + 15)\nprint(100 - 37)',
    },
  },
  {
    id: 'd017',
    day: 17,
    chapter: 1,
    week: 3,
    type: 'learn',
    title: '곱셈과 나눗셈 해 보기',
    goal: '*, /, // 기호로 곱셈과 나눗셈을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서 곱셈은 `*`, 나눗셈은 `/` 기호를 써요. 소수점 없이 몫만 깔끔하게 구하고 싶을 때는 슬래시를 두 번 써서 `//`를 사용해요.',
        },
        {
          kind: 'analogy',
          emoji: '🍕',
          body: '피자 7조각을 2명이 똑같이 나누면 `7 // 2`는 한 사람당 먹는 3조각(몫)을 알려 줘요!',
        },
        {
          kind: 'tip',
          body: '0으로 나누면 ZeroDivisionError 오류가 나니 나누는 수는 0이 아니어야 해요.',
        },
      ],
    },
    example: {
      code: 'print(6 * 7)\nprint(10 / 2)\nprint(7 // 2)',
      expectedOutput: '42\n5.0\n3',
      notes: [
        { line: 1, text: '6 곱하기 7은 42예요.' },
        { line: 2, text: '/ 나눗셈은 항상 소수점이 붙은 5.0으로 나와요.' },
        { line: 3, text: '//는 나머지 없이 몫 3만 구해요.' },
      ],
    },
    practice: {
      instruction:
        '첫 줄에 8 * 9를, 둘째 줄에 20 // 3의 몫을 계산해 출력해 보세요.',
      starterCode: 'print(8 ____ 9)\nprint(20 ____ 3)',
      missions: [
        { id: 'm1', label: '*와 // 기호 사용하기' },
        { id: 'm2', label: '계산 결과 72와 6 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\*[\\s\\S]*//',
          message: '곱셈(*)과 몫 나눗셈(//) 기호를 모두 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '72\n6',
          trim: true,
        },
      ],
      hints: [
        '곱셈 기호는 x가 아니라 별표(*)예요.',
        '몫만 구하는 나눗셈은 슬래시 두 개(//)를 써요.',
        'print(8 * 9) 와 print(20 // 3) 으로 적어 보세요.',
      ],
      solution: 'print(8 * 9)\nprint(20 // 3)',
    },
  },
  {
    id: 'd018',
    day: 18,
    chapter: 1,
    week: 3,
    type: 'learn',
    title: '괄호로 계산 순서 정하기',
    goal: '괄호 ( )를 사용해 원하는 덧셈·뺄셈을 먼저 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬도 수학 시간처럼 덧셈·뺄셈보다 곱셈·나눗셈을 먼저 계산해요. 먼저 계산하고 싶은 부분이 있다면 소괄호 `( )`로 감싸 주면 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🚦',
          body: '괄호 `( )`는 "이 식부터 먼저 통과하세요!"라고 안내하는 VIP 우선 신호등이에요!',
        },
        {
          kind: 'tip',
          body: '괄호 안에 괄호가 들어가면 여는 괄호와 닫는 괄호 개수가 같은지 꼭 세어 보세요.',
        },
      ],
    },
    example: {
      code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
      expectedOutput: '14\n20',
      notes: [
        { line: 1, text: '3 * 4를 먼저 계산해서 2 + 12 = 14가 돼요.' },
        { line: 2, text: '괄호 안의 2 + 3을 먼저 계산해서 5 * 4 = 20이 돼요.' },
      ],
    },
    practice: {
      instruction:
        '괄호 ( )를 추가해 4 + 6을 먼저 더한 뒤 3을 곱해서 30이 나오게 만들어 보세요.',
      starterCode: 'print(4 + 6 * 3)',
      missions: [
        { id: 'm1', label: '식 안에 괄호 ( )로 우선순위 지정하기' },
        { id: 'm2', label: '계산 결과 30 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\(\\s*4\\s*\\+\\s*6\\s*\\)',
          message: '4 + 6을 괄호 ( )로 감싸 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '30',
          trim: true,
        },
      ],
      hints: [
        '지금 코드는 6 * 3을 먼저 계산해서 22가 나와요.',
        '4 + 6을 먼저 계산하려면 (4 + 6)처럼 괄호로 감싸 주세요.',
        'print((4 + 6) * 3) 으로 고쳐 보세요.',
      ],
      solution: 'print((4 + 6) * 3)',
    },
  },
  {
    id: 'd019',
    day: 19,
    chapter: 1,
    week: 3,
    type: 'learn',
    title: '글자와 계산 결과 함께 말하기',
    goal: 'print() 안에서 글자와 숫자 계산 결과를 쉼표로 함께 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`print()` 안에 설명 글자와 계산식을 쉼표(`,`)로 나란히 넣으면 보기 좋은 결과 문장이 만들어져요. 숫자와 글자를 `+`로 바로 더하면 오류가 나지만 쉼표는 안전해요.',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '숫자 결과 옆에 이름표를 나란히 붙여 주는 안내판이에요!',
        },
        {
          kind: 'tip',
          body: '"점수:" + 100 처럼 글자와 숫자를 +로 묶으면 TypeError가 나니 쉼표(,)를 써 주세요.',
        },
      ],
    },
    example: {
      code: 'print("사과 3개 가격:", 500 * 3, "원")\nprint("남은 용돈:", 3000 - 1500, "원")',
      expectedOutput: '사과 3개 가격: 1500 원\n남은 용돈: 1500 원',
      notes: [
        { line: 1, text: '설명 글자, 계산식, 단위 글자를 쉼표로 나란히 적었어요.' },
        { line: 2, text: '계산식이 먼저 계산된 뒤 문장으로 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        '빵 2개(각 800원)의 총 가격을 계산해 화면에 총 가격: 1600 원이 나오게 만들어 보세요.',
      starterCode: 'print("총 가격:", ____, "원")',
      missions: [
        { id: 'm1', label: '곱셈식으로 총 가격 계산하기' },
        { id: 'm2', label: '총 가격: 1600 원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '800\\s*\\*\\s*2|2\\s*\\*\\s*800',
          message: '800 * 2 식으로 파이썬이 직접 계산하게 해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '총 가격: 1600 원',
          trim: true,
        },
      ],
      hints: [
        '빈칸 ____ 자리에 800원짜리 빵 2개의 곱셈식을 넣어 보세요.',
        '따옴표 없이 800 * 2를 넣으면 1600으로 계산돼요.',
        'print("총 가격:", 800 * 2, "원") 으로 완성해 보세요.',
      ],
      solution: 'print("총 가격:", 800 * 2, "원")',
    },
  },
  {
    id: 'd020',
    day: 20,
    chapter: 1,
    week: 3,
    type: 'review',
    title: '3주차 복습: 파이썬 계산기 마스터',
    goal: '사칙연산, 괄호, 글자+계산 출력을 복습해 용돈 계산을 완성해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '3주차에는 파이썬을 똑똑한 계산기로 쓰는 법을 배웠어요! 덧셈, 곱셈, 괄호와 쉼표 출력을 한 번에 복습해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🪙',
          body: '문방구에서 학용품 값을 척척 계산해 주는 미니 계산대를 만드는 시간이에요!',
        },
        {
          kind: 'tip',
          body: '글자와 계산식 사이는 꼭 쉼표(,)로 나누어 주세요.',
        },
      ],
    },
    example: {
      code: 'print("연필 4자루:", 500 * 4, "원")\nprint("묶음 할인:", (500 + 300) * 2, "원")',
      expectedOutput: '연필 4자루: 2000 원\n묶음 할인: 1600 원',
      notes: [
        { line: 1, text: '곱셈 결과를 글자와 함께 출력했어요.' },
        { line: 2, text: '괄호로 두 가격을 먼저 더한 뒤 2를 곱했어요.' },
      ],
    },
    practice: {
      instruction:
        '과자 1200원 2개와 음료 800원 1개를 사고 5000원을 냈을 때, 합계와 거스름돈을 출력해 보세요.',
      starterCode:
        'print("합계:", 1200 * 2 + ____, "원")\nprint("거스름돈:", 5000 - (1200 * 2 + ____), "원")',
      missions: [
        { id: 'm1', label: '합계: 3200 원 출력하기' },
        { id: 'm2', label: '거스름돈: 1800 원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'stdoutIncludes',
          text: '합계: 3200 원',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '합계: 3200 원\n거스름돈: 1800 원',
          trim: true,
        },
      ],
      hints: [
        '음료 가격은 800원이에요. 두 빈칸에 음료 가격을 넣어 보세요.',
        '첫 줄 빈칸과 둘째 줄 빈칸 모두 숫자 800을 넣으면 돼요.',
        'print("합계:", 1200 * 2 + 800, "원") 과 print("거스름돈:", 5000 - (1200 * 2 + 800), "원")으로 적어 보세요.',
      ],
      solution:
        'print("합계:", 1200 * 2 + 800, "원")\nprint("거스름돈:", 5000 - (1200 * 2 + 800), "원")',
    },
  },
  {
    id: 'd021',
    day: 21,
    chapter: 1,
    week: 3,
    type: 'project',
    title: '간식 영수증 만들기',
    goal: '계산식과 문자열 반복(*)으로 나만의 간식 가게 영수증을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '이번 주에 배운 계산식과 `print()`로 맛있는 간식 가게 영수증을 만들어 봐요! 메뉴 이름이나 개수를 한 곳만 바꿔도 나만의 영수증이 완성돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🧾',
          body: '편의점에서 간식을 고르면 띠리릭 출력되는 깔끔한 영수증이에요!',
        },
        {
          kind: 'tip',
          body: '개수 숫자나 가게 이름을 바꾸면 합계도 파이썬이 자동으로 계산해 줘요.',
        },
      ],
    },
    example: {
      code: 'print("🧾 === 파이 간식 가게 ===")\nprint("떡볶이 1개:", 2000 * 1, "원")\nprint("아이스크림 2개:", 800 * 2, "원")\nprint("총 금액:", 2000 * 1 + 800 * 2, "원")\nprint("=" * 24)',
      expectedOutput:
        '🧾 === 파이 간식 가게 ===\n떡볶이 1개: 2000 원\n아이스크림 2개: 1600 원\n총 금액: 3600 원\n========================',
      notes: [
        { line: 1, text: '내가 차린 가게 이름으로 바꿔 볼 수 있어요.' },
        { line: 2, text: '메뉴와 가격 계산이 나란히 출력돼요.' },
        { line: 4, text: '파이썬이 총 금액을 자동으로 더해 줘요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄에서 가게 이름이나 간식 메뉴를 한 곳 이상 바꿔 나만의 간식 영수증을 출력해 보세요!',
      starterCode:
        'print("🧾 === 파이 간식 가게 ===")\nprint("떡볶이 1개:", 2000 * 1, "원")\nprint("아이스크림 2개:", 800 * 2, "원")\nprint("총 금액:", 2000 * 1 + 800 * 2, "원")\nprint("=" * 24)',
      missions: [
        { id: 'm1', label: '오류 없이 간식 영수증 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 가게로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1, 2, 3번째 줄의 가게 이름이나 메뉴를 나만의 취향으로 바꿔 보세요.',
        '에디터 아래 칩을 콕 누르면 바로 바꿀 수 있어요.',
        '한 곳을 바꾼 뒤 ▶ 실행 → ✔ 제출을 눌러 갤러리에 저장해 보세요!',
      ],
      solution:
        'print("🧾 === 달콤 구름 카페 ===")\nprint("떡볶이 1개:", 2000 * 1, "원")\nprint("아이스크림 2개:", 800 * 2, "원")\nprint("총 금액:", 2000 * 1 + 800 * 2, "원")\nprint("=" * 24)',
    },
    project: {
      level: 'remix',
      baseCode:
        'print("🧾 === 파이 간식 가게 ===")\nprint("떡볶이 1개:", 2000 * 1, "원")\nprint("아이스크림 2개:", 800 * 2, "원")\nprint("총 금액:", 2000 * 1 + 800 * 2, "원")\nprint("=" * 24)',
      remixSlots: [
        {
          line: 1,
          label: '가게 이름',
          options: [
            '🧾 === 달콤 구름 카페 ===',
            '🧾 === 별빛 문방구 ===',
            '🧾 === 무지개 분식집 ===',
          ],
        },
        {
          line: 2,
          label: '첫 번째 간식',
          options: ['초코 쿠키 1개:', '치즈 핫도그 1개:', '딸기 케이크 1개:'],
        },
        {
          line: 3,
          label: '두 번째 간식',
          options: ['바나나 우유 2개:', '복숭아 주스 2개:', '젤리 팩 2개:'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '나만의 간식 영수증',
      },
    },
  },
];
