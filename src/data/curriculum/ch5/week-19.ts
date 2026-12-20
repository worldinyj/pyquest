import type { Lesson } from '@/lib/schema';

/**
 * Chapter 5 · Week 19 (Day 127~133)
 * 개념 계획: append() → insert() → remove()/pop() → sort()/reverse() → sum()/max()/min() / 복습 / 스마트 장바구니 계산기
 */
export const ch5Week19Lessons: Lesson[] = [
  {
    id: 'd127',
    day: 127,
    chapter: 5,
    week: 19,
    type: 'learn',
    title: '맨 뒤에 쏙 추가하기: append()',
    goal: 'append() 메서드로 리스트의 맨 끝에 새 항목을 추가할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`리스트.append(값)`을 쓰면 리스트 맨 뒤 칸에 새 값이 하나 붙어요. 빈 리스트 `[]`에서 시작해 하나씩 채워 넣을 때 가장 많이 쓰는 기능이에요!',
        },
        {
          kind: 'analogy',
          emoji: '🚃',
          body: '달리는 기차의 맨 뒤에 새 객차 한 칸을 철컥 연결하는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'append()는 리스트 자체를 바꾸기 때문에 bag = bag.append(...)처럼 대입하지 말고 그냥 bag.append(...)만 써요.',
        },
      ],
    },
    example: {
      code: 'bag = ["지도"]\nbag.append("열쇠")\nprint(bag)',
      expectedOutput: "['지도', '열쇠']",
      notes: [
        { line: 2, text: '리스트 맨 뒤에 "열쇠"가 추가돼요.' },
      ],
    },
    practice: {
      instruction:
        'pets 리스트의 맨 뒤에 "햄스터"를 append()로 추가하고 pets를 출력해 보세요.',
      starterCode: 'pets = ["강아지", "고양이"]\n____\nprint(pets)',
      missions: [
        { id: 'm1', label: 'append("햄스터") 호출하기' },
        { id: 'm2', label: "['강아지', '고양이', '햄스터'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'pets\\.append\\s*\\(\\s*["\']햄스터["\']\\s*\\)',
          message: 'pets.append("햄스터") 로 맨 뒤에 추가해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['강아지', '고양이', '햄스터']",
          trim: true,
        },
      ],
      hints: [
        '리스트 뒤에 점(.)을 찍고 append("햄스터")를 써요.',
        '2번째 줄 빈칸에 pets.append("햄스터")를 넣어 주세요.',
        '실행해서 햄스터가 맨 뒤에 붙는지 확인해 보세요.',
      ],
      solution: 'pets = ["강아지", "고양이"]\npets.append("햄스터")\nprint(pets)',
    },
  },
  {
    id: 'd128',
    day: 128,
    chapter: 5,
    week: 19,
    type: 'learn',
    title: '원하는 자리에 끼워 넣기: insert()',
    goal: 'insert(위치, 값)으로 리스트의 원하는 번호 자리에 값을 끼워 넣을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '맨 뒤가 아니라 맨 앞이나 중간에 넣고 싶을 때는 `리스트.insert(위치, 값)`을 써요. 기존에 그 자리에 있던 항목들은 자동으로 뒤로 한 칸씩 밀려난답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📚',
          body: '책꽂이 맨 앞이나 중간 자리에 새 만화책을 쏙 끼워 넣으면 옆 책들이 한 칸씩 밀려나는 거예요!',
        },
        {
          kind: 'tip',
          body: 'insert(0, 값)은 언제나 리스트의 맨 앞(0번 칸)에 값을 넣어요.',
        },
      ],
    },
    example: {
      code: 'line = ["둘째", "셋째"]\nline.insert(0, "첫째")\nprint(line)',
      expectedOutput: "['첫째', '둘째', '셋째']",
      notes: [
        { line: 2, text: '0번 자리에 "첫째"가 들어가고 나머지가 밀려나요.' },
      ],
    },
    practice: {
      instruction:
        'nums = [10, 30, 40]의 1번 자리에 20을 insert()로 끼워 넣어 [10, 20, 30, 40]을 출력해 보세요.',
      starterCode: 'nums = [10, 30, 40]\n____\nprint(nums)',
      missions: [
        { id: 'm1', label: 'nums.insert(1, 20) 호출하기' },
        { id: 'm2', label: '[10, 20, 30, 40] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'nums\\.insert\\s*\\(\\s*1\\s*,\\s*20\\s*\\)',
          message: 'nums.insert(1, 20) 으로 1번 자리에 20을 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[10, 20, 30, 40]',
          trim: true,
        },
      ],
      hints: [
        'insert(위치, 값) 순서로 괄호 안에 넣어요.',
        '1번 자리에 20을 넣으려면 nums.insert(1, 20)이에요.',
        '2번째 줄 빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'nums = [10, 30, 40]\nnums.insert(1, 20)\nprint(nums)',
    },
  },
  {
    id: 'd129',
    day: 129,
    chapter: 5,
    week: 19,
    type: 'learn',
    title: '지우고 꺼내기: remove()와 pop()',
    goal: 'remove(값)으로 특정 값을 지우고 pop()으로 맨 뒤 값을 꺼낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`remove(값)`은 이름으로 찾아 지우고, `pop()`은 맨 뒤 항목을 리스트에서 빼내면서 그 값을 돌려줘요. 꺼낸 값을 변수에 담아 바로 쓸 수도 있어요!',
        },
        {
          kind: 'analogy',
          emoji: '🃏',
          body: '카드 뭉치에서 원하는 카드를 골라 빼는 게 remove(), 맨 위 카드 한 장을 뽑는 게 pop()이에요!',
        },
        {
          kind: 'tip',
          body: 'pop(0)처럼 번호를 넣으면 그 번호 자리의 값을 꺼낼 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'cart = ["우유", "사탕", "빵"]\ncart.remove("사탕")\nlast = cart.pop()\nprint(last, cart)',
      expectedOutput: "빵 ['우유']",
      notes: [
        { line: 2, text: '"사탕"을 이름으로 찾아 지웠어요.' },
        { line: 3, text: '맨 뒤 "빵"을 꺼내 last 변수에 담았어요.' },
      ],
    },
    practice: {
      instruction:
        'bag에서 "돌멩이"를 remove()로 지우고, 남은 맨 뒤 물건을 pop()으로 꺼내 picked와 bag을 출력해 보세요.',
      starterCode:
        'bag = ["지도", "돌멩이", "보석"]\n____\npicked = ____\nprint(picked, bag)',
      missions: [
        { id: 'm1', label: 'remove("돌멩이")와 pop() 모두 사용하기' },
        { id: 'm2', label: "보석 ['지도'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'bag\\.remove\\s*\\(\\s*["\']돌멩이["\']\\s*\\)[\\s\\S]*bag\\.pop\\s*\\(\\s*\\)',
          message: 'bag.remove("돌멩이") 와 bag.pop() 을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "보석 ['지도']",
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에는 bag.remove("돌멩이")를 적어요.',
        '3번째 줄에는 맨 뒤 항목을 꺼내는 bag.pop()을 적어요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'bag = ["지도", "돌멩이", "보석"]\nbag.remove("돌멩이")\npicked = bag.pop()\nprint(picked, bag)',
    },
  },
  {
    id: 'd130',
    day: 130,
    chapter: 5,
    week: 19,
    type: 'learn',
    title: '차례대로 줄 세우기: sort()와 reverse()',
    goal: 'sort()로 작은 수부터 정렬하고 reverse()로 순서를 거꾸로 뒤집을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`리스트.sort()`를 호출하면 숫자는 작은 것부터, 글자는 가나다순으로 깔끔하게 줄을 세워 줘요. `sort(reverse=True)`를 쓰면 큰 것부터 내림차순으로 정렬한답니다!',
        },
        {
          kind: 'analogy',
          emoji: '📏',
          body: '체육 시간에 키 순서대로 "앞으로 나란히!" 하고 한 번에 줄을 세우는 마법 호루라기예요!',
        },
        {
          kind: 'tip',
          body: '원본 리스트를 그대로 두고 정렬된 새 리스트를 받고 싶을 때는 sorted(리스트)를 써요.',
        },
      ],
    },
    example: {
      code: 'nums = [30, 10, 50, 20]\nnums.sort()\nprint(nums)',
      expectedOutput: '[10, 20, 30, 50]',
      notes: [
        { line: 2, text: '작은 숫자부터 순서대로 정렬돼요.' },
      ],
    },
    practice: {
      instruction:
        'scores 리스트를 큰 점수부터(내림차순) 정렬해 [95, 88, 72, 60]을 출력해 보세요.',
      starterCode: 'scores = [72, 95, 60, 88]\n____\nprint(scores)',
      missions: [
        { id: 'm1', label: 'scores를 큰 값부터 정렬하기' },
        { id: 'm2', label: '[95, 88, 72, 60] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert scores == [95, 88, 72, 60]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[95, 88, 72, 60]',
          trim: true,
        },
      ],
      hints: [
        '큰 수부터 정렬하려면 scores.sort(reverse=True)를 써요.',
        '또는 scores.sort() 뒤에 scores.reverse()를 해도 같아요.',
        '2번째 줄에 scores.sort(reverse=True)를 넣고 실행해 보세요.',
      ],
      solution: 'scores = [72, 95, 60, 88]\nscores.sort(reverse=True)\nprint(scores)',
    },
  },
  {
    id: 'd131',
    day: 131,
    chapter: 5,
    week: 19,
    type: 'learn',
    title: '한 번에 계산하기: sum, max, min',
    goal: 'sum(), max(), min() 내장 함수로 리스트의 합계, 최댓값, 최솟값을 바로 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '숫자 리스트가 있을 때 반복문을 직접 쓰지 않아도 `sum()`은 합계, `max()`는 가장 큰 값, `min()`은 가장 작은 값을 한 줄로 뚝딱 구해 줘요!',
        },
        {
          kind: 'analogy',
          emoji: '📊',
          body: '점수표를 넣으면 총점, 최고점, 최저점을 1초 만에 계산해 주는 똑똑한 성적표 계산기예요!',
        },
        {
          kind: 'tip',
          body: '평균 점수는 sum(scores) / len(scores) 로 아주 쉽게 구할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'coins = [10, 35, 25]\nprint(sum(coins), max(coins), min(coins))',
      expectedOutput: '70 35 10',
      notes: [
        { line: 2, text: '합계 70, 최댓값 35, 최솟값 10이 한 번에 나와요.' },
      ],
    },
    practice: {
      instruction:
        'scores = [80, 95, 70, 100]의 합계와 최고점을 sum()과 max()로 구해 "합계 345, 최고 100"을 출력해 보세요.',
      starterCode:
        'scores = [80, 95, 70, 100]\nprint(f"합계 {____}, 최고 {____}")',
      missions: [
        { id: 'm1', label: 'sum(scores)와 max(scores) 사용하기' },
        { id: 'm2', label: '합계 345, 최고 100 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'sum\\s*\\(\\s*scores\\s*\\)[\\s\\S]*max\\s*\\(\\s*scores\\s*\\)',
          message: 'sum(scores) 와 max(scores) 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '합계 345, 최고 100',
          trim: true,
        },
      ],
      hints: [
        '합계는 sum(scores), 최고점은 max(scores)예요.',
        '중괄호 안에 각각 sum(scores)와 max(scores)를 넣어 주세요.',
        '채운 뒤 실행해 보세요.',
      ],
      solution:
        'scores = [80, 95, 70, 100]\nprint(f"합계 {sum(scores)}, 최고 {max(scores)}")',
    },
  },
  {
    id: 'd132',
    day: 132,
    chapter: 5,
    week: 19,
    type: 'review',
    title: '19주차 복습: 추가·정렬·합계 퀴즈',
    goal: 'append(), sort(), sum()을 순서대로 활용해 리스트를 정리하고 합계를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '19주차에 배운 리스트 메서드 `append()`, `sort()`, 그리고 `sum()`을 한 번에 복습해요! 새 코인 보너스를 추가한 뒤 오름차순으로 정렬하고 합계를 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🪙',
          body: '새 코인을 주머니에 넣고 금액순으로 정리한 뒤 총액을 세어 보는 복습이에요!',
        },
        {
          kind: 'tip',
          body: 'append()와 sort()는 리스트 뒤에 점을 찍고 호출하고, sum()은 괄호 안에 리스트를 넣어요.',
        },
      ],
    },
    example: {
      code: 'nums = [20, 5]\nnums.append(15)\nnums.sort()\nprint(nums, sum(nums))',
      expectedOutput: '[5, 15, 20] 40',
      notes: [
        { line: 2, text: '15를 추가한 뒤 오름차순 정렬하고 합계를 구해요.' },
      ],
    },
    practice: {
      instruction:
        'coins = [30, 10]에 20을 append()로 추가하고, sort()로 정렬한 뒤 coins와 sum(coins)를 출력해 보세요.',
      starterCode: 'coins = [30, 10]\n____\n____\nprint(coins, sum(coins))',
      missions: [
        { id: 'm1', label: 'append(20)과 sort() 호출하기' },
        { id: 'm2', label: '[10, 20, 30] 60 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'coins\\.append\\s*\\(\\s*20\\s*\\)[\\s\\S]*coins\\.sort\\s*\\(\\s*\\)',
          message: 'coins.append(20) 과 coins.sort() 를 차례대로 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[10, 20, 30] 60',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에는 coins.append(20)을 써요.',
        '3번째 줄에는 오름차순 정렬인 coins.sort()를 써요.',
        '두 줄을 채우고 실행해 보세요.',
      ],
      solution: 'coins = [30, 10]\ncoins.append(20)\ncoins.sort()\nprint(coins, sum(coins))',
    },
  },
  {
    id: 'd133',
    day: 133,
    chapter: 5,
    week: 19,
    type: 'project',
    title: '놀이: 스마트 장바구니 계산기',
    goal: '장바구니에 새 물건을 추가하고 총액·최고가·개수를 자동 계산해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '19주차 놀이 데이예요! 장바구니에 내가 고른 물건과 가격을 `append()`로 추가하면 총액과 가장 비싼 물건 가격까지 척척 뽑아 주는 **스마트 장바구니 계산기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛒',
          body: '리스트 시장에서 물건을 담기만 하면 영수증을 자동으로 인쇄해 주는 스마트 카트예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 추가 물건 이름이나 가격 중 한 곳만 바꿔 실행해도 미션 통과예요.',
        },
      ],
    },
    example: {
      code: 'items = ["연필", "공책"]\nprices = [1000, 2500]\nextra_item = "지우개"\nextra_price = 800\nitems.append(extra_item)\nprices.append(extra_price)\nprint(f"🛒 장바구니({len(items)}개): {items}")\nprint(f"💰 총액: {sum(prices)}원 · 최고가: {max(prices)}원")',
      expectedOutput:
        "🛒 장바구니(3개): ['연필', '공책', '지우개']\n💰 총액: 4300원 · 최고가: 2500원",
      notes: [
        { line: 3, text: '장바구니에 새로 담을 물건 이름을 바꿔 보세요.' },
        { line: 4, text: '새 물건의 가격을 정해 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 추가 물건(extra_item)이나 가격(extra_price) 중 한 곳 이상을 바꿔 나만의 스마트 장바구니를 실행해 보세요!',
      starterCode:
        'items = ["연필", "공책"]\nprices = [1000, 2500]\nextra_item = "지우개"\nextra_price = 800\nitems.append(extra_item)\nprices.append(extra_price)\nprint(f"🛒 장바구니({len(items)}개): {items}")\nprint(f"💰 총액: {sum(prices)}원 · 최고가: {max(prices)}원")',
      missions: [
        { id: 'm1', label: '오류 없이 스마트 장바구니 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '3번째 줄 extra_item을 "색연필"이나 "스티커"로 바꿔 보세요.',
        '4번째 줄 extra_price 숫자도 마음대로 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'items = ["연필", "공책"]\nprices = [1000, 2500]\nextra_item = "색연필 세트"\nextra_price = 4500\nitems.append(extra_item)\nprices.append(extra_price)\nprint(f"🛒 장바구니({len(items)}개): {items}")\nprint(f"💰 총액: {sum(prices)}원 · 최고가: {max(prices)}원")',
    },
    project: {
      level: 'remix',
      baseCode:
        'items = ["연필", "공책"]\nprices = [1000, 2500]\nextra_item = "지우개"\nextra_price = 800\nitems.append(extra_item)\nprices.append(extra_price)\nprint(f"🛒 장바구니({len(items)}개): {items}")\nprint(f"💰 총액: {sum(prices)}원 · 최고가: {max(prices)}원")',
      remixSlots: [
        {
          line: 3,
          label: '추가할 물건',
          options: ['색연필 세트', '별빛 스티커', '미니 로봇'],
        },
        {
          line: 4,
          label: '물건 가격(원)',
          options: ['1500', '3000', '4500'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🛒 스마트 장바구니 계산기',
      },
    },
  },
];
