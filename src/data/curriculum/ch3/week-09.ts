import type { Lesson } from '@/lib/schema';

/**
 * Chapter 3 · Week 9 (Day 57~63)
 * 개념 계획: bool(True/False) → ==/!= → >/< → >=/<= → % 짝수·홀수 / 복습 / 짝수·홀수 마법 판별기
 */
export const ch3Week09Lessons: Lesson[] = [
  {
    id: 'd057',
    day: 57,
    chapter: 3,
    week: 9,
    type: 'learn',
    title: '참(True)과 거짓(False)의 세계',
    goal: '불(bool) 자료형 True와 False를 변수에 담아 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에는 맞다(`True`)와 틀리다(`False`) 딱 두 가지만 담는 `bool` 자료형이 있어요. 첫 글자는 반드시 대문자 `T`와 `F`로 쓰고, 따옴표는 붙이지 않아요.',
        },
        {
          kind: 'analogy',
          emoji: '💡',
          body: '전등 스위치를 켜면 True, 끄면 False가 되는 OX 퀴즈 팻말과 같아요!',
        },
        {
          kind: 'tip',
          body: '"True"처럼 따옴표를 붙이면 글자(str)가 되어 버리니 따옴표 없이 True라고 써요.',
        },
      ],
    },
    example: {
      code: 'is_sunny = True\nis_rainy = False\nprint(is_sunny, is_rainy)',
      expectedOutput: 'True False',
      notes: [
        { line: 1, text: '참을 뜻하는 True를 변수에 담았어요.' },
        { line: 2, text: '거짓을 뜻하는 False를 변수에 담았어요.' },
      ],
    },
    practice: {
      instruction:
        'is_ready 변수에 참(True)을, is_sleepy 변수에 거짓(False)을 저장하고 둘을 출력해 보세요.',
      starterCode: 'is_ready = ____\nis_sleepy = ____\nprint(is_ready, is_sleepy)',
      missions: [
        { id: 'm1', label: 'is_ready에 True, is_sleepy에 False 저장하기' },
        { id: 'm2', label: 'True False 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert is_ready is True and is_sleepy is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True False',
          trim: true,
        },
      ],
      hints: [
        'True와 False는 첫 글자만 대문자로 적어요.',
        '따옴표 없이 is_ready = True, is_sleepy = False라고 써 주세요.',
        '두 빈칸을 각각 True와 False로 채운 뒤 실행해 보세요.',
      ],
      solution: 'is_ready = True\nis_sleepy = False\nprint(is_ready, is_sleepy)',
    },
  },
  {
    id: 'd058',
    day: 58,
    chapter: 3,
    week: 9,
    type: 'learn',
    title: '같다(==)와 다르다(!=)',
    goal: '==와 != 비교 연산자로 두 값이 같은지 다른지 확인할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 값이 같은지 물어볼 때는 등호를 두 번(`==`) 써요. 서로 다른지 물어볼 때는 느낌표와 등호(`!=`)를 쓰며, 결과는 항상 `True` 또는 `False`로 나와요.',
        },
        {
          kind: 'analogy',
          emoji: '⚖️',
          body: '등호 하나(`=`)는 상자에 값을 넣는 명령이고, 등호 둘(`==`)은 "둘이 똑같니?" 하고 물어보는 질문이에요!',
        },
        {
          kind: 'tip',
          body: '5 == 5는 True이고, 5 != 3도 서로 다르므로 True가 나와요.',
        },
      ],
    },
    example: {
      code: 'print(10 == 10)\nprint(10 != 7)\nprint("파이" == "별이")',
      expectedOutput: 'True\nTrue\nFalse',
      notes: [
        { line: 1, text: '10과 10은 같으므로 True예요.' },
        { line: 2, text: '10과 7은 다르므로 True예요.' },
        { line: 3, text: '두 글자가 달라서 False가 나와요.' },
      ],
    },
    practice: {
      instruction:
        'a = 8, b = 8일 때 a와 b가 같은지(same), a와 5가 다른지(diff)를 비교해 각각 출력해 보세요.',
      starterCode: 'a = 8\nb = 8\nsame = ____\ndiff = ____\nprint(same)\nprint(diff)',
      missions: [
        { id: 'm1', label: '==와 != 연산자로 비교하기' },
        { id: 'm2', label: 'True를 두 줄에 걸쳐 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '==[\\s\\S]*!=',
          message: '==와 != 연산자를 모두 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True\nTrue',
          trim: true,
        },
      ],
      hints: [
        'same에는 a와 b가 같은지 묻는 a == b를 써 주세요.',
        'diff에는 a와 5가 다른지 묻는 a != 5를 써 주세요.',
        'same = a == b 와 diff = a != 5 로 완성해 보세요.',
      ],
      solution: 'a = 8\nb = 8\nsame = a == b\ndiff = a != 5\nprint(same)\nprint(diff)',
    },
  },
  {
    id: 'd059',
    day: 59,
    chapter: 3,
    week: 9,
    type: 'learn',
    title: '크다(>)와 작다(<)',
    goal: '>와 < 연산자로 숫자의 크기를 비교할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '수학 부등호처럼 `>`는 왼쪽이 더 큰지, `<`는 왼쪽이 더 작은지 확인해요. 두 숫자가 똑같으면 `>`와 `<`는 둘 다 `False`가 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🐊',
          body: '악어 입이 언제나 더 큰 숫자 쪽을 향해 활짝 벌어지는 모양을 떠올리면 쉬워요!',
        },
        {
          kind: 'tip',
          body: '10 > 10은 10이 10보다 크지 않으므로 False가 나온답니다.',
        },
      ],
    },
    example: {
      code: 'my_score = 90\nfriend_score = 75\nprint(my_score > friend_score)\nprint(my_score < 50)',
      expectedOutput: 'True\nFalse',
      notes: [
        { line: 3, text: '90이 75보다 크므로 True예요.' },
        { line: 4, text: '90은 50보다 작지 않으므로 False예요.' },
      ],
    },
    practice: {
      instruction:
        'coins = 120일 때 coins가 100보다 큰지, 그리고 coins가 200보다 작은지를 각각 출력해 보세요.',
      starterCode: 'coins = 120\nprint(____)\nprint(____)',
      missions: [
        { id: 'm1', label: '>와 < 비교 연산자 모두 사용하기' },
        { id: 'm2', label: 'True를 두 줄에 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'coins\\s*>\\s*100[\\s\\S]*coins\\s*<\\s*200',
          message: 'coins > 100 과 coins < 200 을 순서대로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True\nTrue',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 print에는 coins가 100보다 큰지 묻는 식을 넣어요.',
        '두 번째 print에는 coins가 200보다 작은지 묻는 식을 넣어요.',
        'print(coins > 100) 과 print(coins < 200) 으로 완성해 보세요.',
      ],
      solution: 'coins = 120\nprint(coins > 100)\nprint(coins < 200)',
    },
  },
  {
    id: 'd060',
    day: 60,
    chapter: 3,
    week: 9,
    type: 'learn',
    title: '이상(>=)과 이하(<=)',
    goal: '>=와 <=로 같은 값까지 포함해 비교할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '놀이공원 키 제한이 "120cm 이상"일 때는 딱 120cm인 친구도 탈 수 있어요. 파이썬에서는 크거나 같다를 `>=`, 작거나 같다를 `<=`로 적어요.',
        },
        {
          kind: 'analogy',
          emoji: '🎢',
          body: '키 측정선 바로 위에 딱 닿은 친구까지 통과시켜 주는 친절한 기준선이에요!',
        },
        {
          kind: 'tip',
          body: '등호(=)는 항상 부등호 뒤에 와요. =>나 =<라고 쓰면 오류가 나니 주의해요.',
        },
      ],
    },
    example: {
      code: 'height = 120\nprint(height >= 120)\nprint(height <= 110)',
      expectedOutput: 'True\nFalse',
      notes: [
        { line: 2, text: '120은 120 이상이므로 True예요.' },
        { line: 3, text: '120은 110 이하가 아니므로 False예요.' },
      ],
    },
    practice: {
      instruction:
        'score = 80일 때 80점 이상인지(pass_check)와 100점 이하인지(valid_check)를 출력해 보세요.',
      starterCode:
        'score = 80\npass_check = ____\nvalid_check = ____\nprint(pass_check, valid_check)',
      missions: [
        { id: 'm1', label: '>=와 <= 연산자 사용하기' },
        { id: 'm2', label: 'True True 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '>=\\s*80[\\s\\S]*<=\\s*100',
          message: 'score >= 80 과 score <= 100 을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True True',
          trim: true,
        },
      ],
      hints: [
        '80점 이상은 score >= 80이에요.',
        '100점 이하는 score <= 100이에요.',
        'pass_check = score >= 80, valid_check = score <= 100으로 완성해 보세요.',
      ],
      solution:
        'score = 80\npass_check = score >= 80\nvalid_check = score <= 100\nprint(pass_check, valid_check)',
    },
  },
  {
    id: 'd061',
    day: 61,
    chapter: 3,
    week: 9,
    type: 'learn',
    title: '나머지(%)로 짝수·홀수 찾기',
    goal: '숫자를 2로 나눈 나머지(% 2)로 짝수인지 확인할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '나머지 연산자 `%`를 쓰면 나눗셈 뒤 남는 수를 구할 수 있어요. 어떤 수를 2로 나눈 나머지가 0이면(`num % 2 == 0`) 짝수, 1이면 홀수랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '👟',
          body: '신발을 두 짝씩 짝지어 보았을 때 남는 신발이 0개면 짝수, 1개 남으면 홀수예요!',
        },
        {
          kind: 'tip',
          body: '몫을 구하는 //와 나머지를 구하는 %를 함께 기억해 두면 아주 유용해요.',
        },
      ],
    },
    example: {
      code: 'n = 14\nprint(n % 2)\nprint(n % 2 == 0)',
      expectedOutput: '0\nTrue',
      notes: [
        { line: 2, text: '14를 2로 나눈 나머지는 0이에요.' },
        { line: 3, text: '나머지가 0이므로 짝수(True)예요!' },
      ],
    },
    practice: {
      instruction:
        'num = 18이 짝수인지 검사해 is_even 변수에 저장하고 출력해 보세요.',
      starterCode: 'num = 18\nis_even = ____\nprint(is_even)',
      missions: [
        { id: 'm1', label: '% 2 == 0으로 짝수 판별하기' },
        { id: 'm2', label: 'True 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'num\\s*%\\s*2\\s*==\\s*0',
          message: 'num % 2 == 0 식으로 짝수를 검사해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True',
          trim: true,
        },
      ],
      hints: [
        'num을 2로 나눈 나머지는 num % 2예요.',
        '그 나머지가 0과 같은지 == 0으로 비교해 보세요.',
        'is_even = num % 2 == 0 으로 완성해 보세요.',
      ],
      solution: 'num = 18\nis_even = num % 2 == 0\nprint(is_even)',
    },
  },
  {
    id: 'd062',
    day: 62,
    chapter: 3,
    week: 9,
    type: 'review',
    title: '9주차 복습: 비교·짝수 퀴즈',
    goal: '비교 연산자(==, >=, %)를 조합해 세 가지 조건을 한 번에 점검할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '9주차에 배운 비교 연산자와 짝수 검사를 총정리해요. 숫자 변수를 조건에 맞게 비교해 참과 거짓을 정확히 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏁',
          body: '갈림길 협곡의 첫 관문을 통과하기 위해 세 개의 OX 스위치를 모두 켜는 퀴즈예요!',
        },
        {
          kind: 'tip',
          body: '같다는 ==, 이상은 >=, 짝수는 % 2 == 0이라는 세 가지 핵심을 떠올려 보세요.',
        },
      ],
    },
    example: {
      code: 'n = 12\nprint(n >= 10, n % 2 == 0, n != 5)',
      expectedOutput: 'True True True',
      notes: [
        { line: 2, text: '세 비교 결과를 쉼표로 나란히 출력했어요.' },
      ],
    },
    practice: {
      instruction:
        'level = 20일 때 20 이상인지, 짝수인지, 10과 다른지를 모두 비교해 True True True를 출력해 보세요.',
      starterCode: 'level = 20\nprint(____, ____, ____)',
      missions: [
        { id: 'm1', label: 'level >= 20, level % 2 == 0, level != 10 비교하기' },
        { id: 'm2', label: 'True True True 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'level\\s*>=\\s*20[\\s\\S]*level\\s*%\\s*2\\s*==\\s*0[\\s\\S]*level\\s*!=\\s*10',
          message: 'level >= 20, level % 2 == 0, level != 10 을 차례대로 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True True True',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸은 level >= 20이에요.',
        '두 번째는 level % 2 == 0, 세 번째는 level != 10이에요.',
        'print(level >= 20, level % 2 == 0, level != 10) 으로 완성해 보세요.',
      ],
      solution: 'level = 20\nprint(level >= 20, level % 2 == 0, level != 10)',
    },
  },
  {
    id: 'd063',
    day: 63,
    chapter: 3,
    week: 9,
    type: 'project',
    title: '놀이: 짝수·홀수 마법 판별기',
    goal: '내가 고른 숫자의 크기와 짝수·홀수 성질을 한눈에 보여 주는 판별기를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '9주차 놀이 데이예요! 행운의 숫자를 바꾸기만 하면 10 이상인지, 짝수인지, 3의 배수인지 마법처럼 검사해 주는 **숫자 판별기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🔮',
          body: '수정 구슬에 숫자를 넣으면 성질을 척척 알려 주는 마법 카드예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 숫자나 별명 중 한 곳만 바꿔 실행해도 미션 성공이에요!',
        },
      ],
    },
    example: {
      code: 'lucky = 12\ntitle = "파이 마법 수정구"\nprint(f"🔮 {title} 분석 결과: {lucky}")\nprint("10 이상인가요?", lucky >= 10)\nprint("짝수인가요?", lucky % 2 == 0)\nprint("3의 배수인가요?", lucky % 3 == 0)',
      expectedOutput:
        '🔮 파이 마법 수정구 분석 결과: 12\n10 이상인가요? True\n짝수인가요? True\n3의 배수인가요? True',
      notes: [
        { line: 1, text: '내가 좋아하는 행운의 숫자로 바꿔 보세요.' },
        { line: 2, text: '마법 수정구의 멋진 이름을 지어 주세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 숫자(lucky)나 수정구 이름(title) 중 한 곳 이상을 바꿔 나만의 마법 판별기를 실행해 보세요!',
      starterCode:
        'lucky = 12\ntitle = "파이 마법 수정구"\nprint(f"🔮 {title} 분석 결과: {lucky}")\nprint("10 이상인가요?", lucky >= 10)\nprint("짝수인가요?", lucky % 2 == 0)\nprint("3의 배수인가요?", lucky % 3 == 0)',
      missions: [
        { id: 'm1', label: '오류 없이 마법 판별기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 lucky 숫자를 7이나 24 같은 다른 숫자로 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 숫자와 이름을 바꿀 수 있어요.',
        '한 곳 이상 바꾼 뒤 ▶ 실행 → ✔ 제출을 눌러 주세요!',
      ],
      solution:
        'lucky = 24\ntitle = "별빛 숫자 감별기"\nprint(f"🔮 {title} 분석 결과: {lucky}")\nprint("10 이상인가요?", lucky >= 10)\nprint("짝수인가요?", lucky % 2 == 0)\nprint("3의 배수인가요?", lucky % 3 == 0)',
    },
    project: {
      level: 'remix',
      baseCode:
        'lucky = 12\ntitle = "파이 마법 수정구"\nprint(f"🔮 {title} 분석 결과: {lucky}")\nprint("10 이상인가요?", lucky >= 10)\nprint("짝수인가요?", lucky % 2 == 0)\nprint("3의 배수인가요?", lucky % 3 == 0)',
      remixSlots: [
        {
          line: 1,
          label: '행운의 숫자',
          options: ['7', '24', '100'],
        },
        {
          line: 2,
          label: '판별기 이름',
          options: ['별빛 숫자 감별기', '우주 숫자 탐지기', '무지개 마법사'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🔮 짝수·홀수 마법 판별기',
      },
    },
  },
];
