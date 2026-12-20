import type { Lesson } from '@/lib/schema';

export const week27Lessons: Lesson[] = [
  {
    id: 'd183',
    day: 183,
    chapter: 7,
    week: 27,
    type: 'learn',
    title: '결과를 돌려주는 마법: return',
    goal: 'return으로 함수의 계산 결과를 호출한 곳으로 돌려받아 변수에 저장할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`print()`는 화면에 보여 주기만 하고 사라지지만, `return`은 계산 결과를 **손에 쥐여 돌려줘요**! 돌려받은 값은 변수에 저장해 또 계산할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📦',
          body: 'print는 전광판에 숫자를 띄우는 것, return은 선물 상자를 직접 택배로 보내 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'return이 실행되면 함수는 그 자리에서 바로 결과를 돌려주고 끝나요.',
        },
      ],
    },
    example: {
      code: 'def triple(n):\n    return n * 3\n\nans = triple(5)\nprint(ans + 1)',
      expectedOutput: '16',
      notes: [
        { line: 2, text: 'n * 3 결과를 호출한 곳으로 돌려줘요.' },
        { line: 4, text: '돌려받은 15를 ans에 담아 1을 더했어요.' },
      ],
    },
    practice: {
      instruction:
        '숫자 n의 제곱(n * n)을 return하는 square(n) 함수를 완성해 보세요.',
      starterCode: 'def square(n):\n    ____\n\nprint(square(4))\nprint(square(9))',
      missions: [
        { id: 'm1', label: 'return으로 제곱 값 돌려주기' },
        { id: 'm2', label: 'square(4)=16, square(9)=81 확인하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert square(4) == 16 and square(9) == 81 and square(5) == 25',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '16\n81',
          trim: true,
        },
      ],
      hints: [
        'n의 제곱은 n * n 또는 n ** 2예요.',
        '2번째 줄 빈칸에 return n * n 을 적어 주세요.',
        'print가 아니라 return을 써야 값이 돌아와요!',
      ],
      solution: 'def square(n):\n    return n * n\n\nprint(square(4))\nprint(square(9))',
    },
  },
  {
    id: 'd184',
    day: 184,
    chapter: 7,
    week: 27,
    type: 'learn',
    title: '두 수를 계산해 돌려주는 함수',
    goal: '매개변수 2개를 받아 계산 결과를 return하는 add 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 개 이상의 재료를 받아 하나의 결과로 돌려주는 함수는 정말 자주 쓰여요! `def add(a, b): return a + b`처럼 짧고 명확하게 만들 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '➕',
          body: '두 과일의 무게를 저울에 올려 총 무게 숫자를 딱 돌려받는 계산 버튼이에요!',
        },
        {
          kind: 'tip',
          body: 'add(3, 5) + add(2, 4)처럼 함수 결과끼리 바로 더할 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'def add(a, b):\n    return a + b\n\nprint(add(10, 20))\nprint(add(3, 4) + add(5, 6))',
      expectedOutput: '30\n18',
      notes: [
        { line: 5, text: '7 + 11이 되어 18이 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        '가격 price와 개수 count를 받아 총 금액을 돌려주는 calc_total(price, count) 함수를 완성해 보세요.',
      starterCode:
        'def calc_total(price, count):\n    return ____\n\nprint(calc_total(1200, 3))\nprint(calc_total(500, 4))',
      missions: [
        { id: 'm1', label: 'price * count 반환하기' },
        { id: 'm2', label: '3600과 2000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert calc_total(1200, 3) == 3600 and calc_total(500, 4) == 2000',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3600\n2000',
          trim: true,
        },
      ],
      hints: [
        '총 금액은 가격과 개수를 곱한 값이에요.',
        '2번째 줄 빈칸에 price * count 를 넣어 주세요.',
        '채운 뒤 실행해 결과를 확인해요.',
      ],
      solution:
        'def calc_total(price, count):\n    return price * count\n\nprint(calc_total(1200, 3))\nprint(calc_total(500, 4))',
    },
  },
  {
    id: 'd185',
    day: 185,
    chapter: 7,
    week: 27,
    type: 'learn',
    title: '참·거짓을 판별하는 함수',
    goal: '조건 결과를 True 또는 False로 return하는 판별 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 이름으로 `is_even(n)`처럼 `is_`를 붙이면 "맞나요?"라고 물어보는 함수가 돼요! 비교 연산 결과인 `True`나 `False`를 그대로 `return`할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🚦',
          body: '입장권 검사기가 통과(True)인지 아닌지(False) 초록불·빨간불로 알려 주는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'return n % 2 == 0 처럼 비교식을 바로 return하면 아주 깔끔한 코드가 돼요.',
        },
      ],
    },
    example: {
      code: 'def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))\nprint(is_even(7))',
      expectedOutput: 'True\nFalse',
      notes: [
        { line: 2, text: '2로 나눈 나머지가 0이면 True, 아니면 False예요.' },
      ],
    },
    practice: {
      instruction:
        '점수 score가 80 이상이면 True, 아니면 False를 돌려주는 is_pass(score) 함수를 완성해 보세요.',
      starterCode:
        'def is_pass(score):\n    return ____\n\nprint(is_pass(85))\nprint(is_pass(70))',
      missions: [
        { id: 'm1', label: 'score >= 80 조건 반환하기' },
        { id: 'm2', label: 'True와 False 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert is_pass(85) is True and is_pass(80) is True and is_pass(70) is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True\nFalse',
          trim: true,
        },
      ],
      hints: [
        '80 이상은 score >= 80으로 써요.',
        '2번째 줄 빈칸에 score >= 80 을 넣어 주세요.',
        '실행해서 True와 False가 나오는지 확인해요.',
      ],
      solution:
        'def is_pass(score):\n    return score >= 80\n\nprint(is_pass(85))\nprint(is_pass(70))',
    },
  },
  {
    id: 'd186',
    day: 186,
    chapter: 7,
    week: 27,
    type: 'learn',
    title: '함수 결과를 이어서 계산하기',
    goal: '함수가 return한 값을 다른 함수의 입력으로 연결해 단계별 계산을 할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`return`이 있는 함수는 레고 블록처럼 이어 붙일 수 있어요! 첫 번째 함수의 결과를 변수에 담거나 바로 다음 함수에 넣어 연속으로 계산할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏭',
          body: '과자 공장에서 1번 기계가 반죽을 만들고, 2번 기계가 구워서 완성하는 연결 라인과 같아요!',
        },
        {
          kind: 'tip',
          body: 'add_bonus(double(5))는 안쪽 double(5)가 먼저 계산된 뒤 바깥 함수로 들어가요.',
        },
      ],
    },
    example: {
      code: 'def double(x):\n    return x * 2\ndef add_ten(x):\n    return x + 10\nprint(add_ten(double(6)))',
      expectedOutput: '22',
      notes: [
        { line: 5, text: 'double(6)이 12가 되고, add_ten(12)가 22를 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '원래 가격 10000원을 discount 함수로 2000원 깎은 뒤, add_fee 함수로 배송비 3000원을 더해 최종 금액 11000을 출력해 보세요.',
      starterCode:
        'def discount(price):\n    return price - 2000\ndef add_fee(price):\n    return price + 3000\nfinal_price = ____\nprint(final_price)',
      missions: [
        { id: 'm1', label: 'discount와 add_fee 함수 모두 호출하기' },
        { id: 'm2', label: '11000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'add_fee\\s*\\(\\s*discount\\s*\\(\\s*10000\\s*\\)\\s*\\)',
          message: 'add_fee(discount(10000))처럼 두 함수를 이어 호출해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '11000',
          trim: true,
        },
      ],
      hints: [
        '먼저 discount(10000)으로 8000원을 구해요.',
        '그 결과를 add_fee(...) 안에 넣으면 돼요.',
        '5번째 줄 빈칸에 add_fee(discount(10000))을 써 보세요.',
      ],
      solution:
        'def discount(price):\n    return price - 2000\ndef add_fee(price):\n    return price + 3000\nfinal_price = add_fee(discount(10000))\nprint(final_price)',
    },
  },
  {
    id: 'd187',
    day: 187,
    chapter: 7,
    week: 27,
    type: 'learn',
    title: '값 두 개를 한꺼번에 return하기',
    goal: '쉼표로 값 2개를 return하고 언패킹으로 두 변수에 나누어 받을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬 함수는 `return a, b`처럼 쉼표로 값 여러 개를 한꺼번에 돌려줄 수 있어요! 사실 튜플로 묶여 돌아오기 때문에 `x, y = 함수()`로 바로 꺼내 쓸 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎁',
          body: '선물 세트 상자 하나에 초콜릿과 사탕이 나란히 들어 있어서 열자마자 두 손에 하나씩 쥐는 거예요!',
        },
        {
          kind: 'tip',
          body: '나눗셈의 몫(//)과 나머지(%)를 동시에 돌려줄 때 정말 편리해요.',
        },
      ],
    },
    example: {
      code: 'def divide_candy(total, kids):\n    return total // kids, total % kids\n\neach, left = divide_candy(17, 5)\nprint(f"{each}개씩, {left}개 남음")',
      expectedOutput: '3개씩, 2개 남음',
      notes: [
        { line: 2, text: '몫과 나머지 두 값을 한꺼번에 돌려줘요.' },
        { line: 4, text: 'each에는 3, left에는 2가 자동으로 들어가요.' },
      ],
    },
    practice: {
      instruction:
        '리스트 nums의 최솟값과 최댓값을 함께 return하는 min_max(nums) 함수를 완성해 보세요.',
      starterCode:
        'def min_max(nums):\n    return ____, ____\n\nlow, high = min_max([40, 15, 90, 25])\nprint(low, high)',
      missions: [
        { id: 'm1', label: '최솟값과 최댓값 튜플 반환하기' },
        { id: 'm2', label: '15 90 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert min_max([40, 15, 90, 25]) == (15, 90)',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '15 90',
          trim: true,
        },
      ],
      hints: [
        '리스트 최솟값은 min(nums), 최댓값은 max(nums)예요.',
        '2번째 줄 빈칸에 min(nums), max(nums)를 순서대로 넣어요.',
        '실행해서 15 90이 나오는지 확인해 보세요.',
      ],
      solution:
        'def min_max(nums):\n    return min(nums), max(nums)\n\nlow, high = min_max([40, 15, 90, 25])\nprint(low, high)',
    },
  },
  {
    id: 'd188',
    day: 188,
    chapter: 7,
    week: 27,
    type: 'review',
    title: '27주차 복습: 직사각형 넓이와 둘레',
    goal: 'return으로 두 계산 결과(넓이와 둘레)를 돌려받아 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '27주차에 배운 `return`과 다중 반환을 복습해요! 가로 `w`와 세로 `h`를 받아 직사각형의 넓이(`w * h`)와 둘레(`(w + h) * 2`)를 함께 돌려주는 함수를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📐',
          body: '가로·세로 길이만 알려 주면 넓이와 둘레를 동시에 계산해 주는 수학 도우미예요!',
        },
        {
          kind: 'tip',
          body: '괄호로 (w + h) * 2를 먼저 묶어야 둘레가 정확하게 계산돼요.',
        },
      ],
    },
    example: {
      code: 'def rect_info(w, h):\n    return w * h, (w + h) * 2\n\narea, peri = rect_info(5, 3)\nprint(f"넓이 {area}, 둘레 {peri}")',
      expectedOutput: '넓이 15, 둘레 16',
      notes: [
        { line: 2, text: '넓이와 둘레를 쉼표로 나란히 return해요.' },
      ],
    },
    practice: {
      instruction:
        '한 변의 길이 side를 받아 정사각형의 넓이(side * side)와 둘레(side * 4)를 돌려주는 square_info 함수를 완성해 보세요.',
      starterCode:
        'def square_info(side):\n    return ____, ____\n\na, p = square_info(6)\nprint(f"넓이 {a}, 둘레 {p}")',
      missions: [
        { id: 'm1', label: '넓이와 둘레 반환하기' },
        { id: 'm2', label: '넓이 36, 둘레 24 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert square_info(6) == (36, 24) and square_info(5) == (25, 20)',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '넓이 36, 둘레 24',
          trim: true,
        },
      ],
      hints: [
        '정사각형 넓이는 side * side예요.',
        '정사각형 둘레는 네 변의 합인 side * 4예요.',
        '2번째 줄 빈칸에 side * side, side * 4를 넣어 보세요.',
      ],
      solution:
        'def square_info(side):\n    return side * side, side * 4\n\na, p = square_info(6)\nprint(f"넓이 {a}, 둘레 {p}")',
    },
  },
  {
    id: 'd189',
    day: 189,
    chapter: 7,
    week: 27,
    type: 'project',
    title: '놀이: 용돈·할인 계산기',
    goal: 'return 함수로 할인 금액과 남은 용돈을 정확히 계산하는 쇼핑 도우미를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '27주차 놀이 데이예요! 할인율(%)을 계산해 주는 함수와 잔돈 계산 함수를 조합해 멋진 **용돈·할인 계산기**를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🪙',
          body: '문구점에서 20% 세일하는 장난감을 사고 얼마가 남는지 바로 알려 주는 똑똑한 지갑이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 상품 이름, 가격, 할인율 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'item = "미니 보드게임"\nprice = 10000\ndiscount_pct = 20\nallowance = 12000\n\ndef sale_price(p, pct):\n    return p - (p * pct // 100)\n\nfinal = sale_price(price, discount_pct)\nchange = allowance - final\nprint(f"🏷️ {item} ({discount_pct}% 할인)")\nprint(f"할인가: {final}원 · 남은 용돈: {change}원")',
      expectedOutput:
        '🏷️ 미니 보드게임 (20% 할인)\n할인가: 8000원 · 남은 용돈: 4000원',
      notes: [
        { line: 6, text: '할인된 가격을 계산해 return으로 돌려줘요.' },
        { line: 9, text: '돌려받은 final로 남은 용돈을 계산해요.' },
      ],
    },
    practice: {
      instruction:
        '사고 싶은 상품이나 할인율을 내 마음대로 바꿔 용돈 계산기를 실행해 보세요.',
      starterCode:
        'item = "미니 보드게임"\nprice = 10000\ndiscount_pct = 20\nallowance = 12000\n\ndef sale_price(p, pct):\n    return p - (p * pct // 100)\n\nfinal = sale_price(price, discount_pct)\nchange = allowance - final\nprint(f"🏷️ {item} ({discount_pct}% 할인)")\nprint(f"할인가: {final}원 · 남은 용돈: {change}원")',
      missions: [
        { id: 'm1', label: '할인 계산기 오류 없이 실행하기' },
        { id: 'm2', label: '상품 이름·가격·할인율 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 item을 내가 사고 싶은 물건으로 바꿔 보세요.',
        '3번째 줄 discount_pct를 10이나 30으로 바꿔 보아도 좋아요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'item = "레고 우주선"\nprice = 10000\ndiscount_pct = 30\nallowance = 12000\n\ndef sale_price(p, pct):\n    return p - (p * pct // 100)\n\nfinal = sale_price(price, discount_pct)\nchange = allowance - final\nprint(f"🏷️ {item} ({discount_pct}% 할인)")\nprint(f"할인가: {final}원 · 남은 용돈: {change}원")',
    },
    project: {
      level: 'remix',
      baseCode:
        'item = "미니 보드게임"\nprice = 10000\ndiscount_pct = 20\nallowance = 12000\n\ndef sale_price(p, pct):\n    return p - (p * pct // 100)\n\nfinal = sale_price(price, discount_pct)\nchange = allowance - final\nprint(f"🏷️ {item} ({discount_pct}% 할인)")\nprint(f"할인가: {final}원 · 남은 용돈: {change}원")',
      remixSlots: [
        {
          line: 1,
          label: '사고 싶은 물건',
          options: ['레고 우주선', '만화책 세트', '스케치북과 색연필'],
        },
        {
          line: 3,
          label: '할인율(%)',
          options: ['10', '30', '50'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '용돈·할인 계산기',
      },
    },
  },
];
