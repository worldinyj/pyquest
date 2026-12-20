import type { Lesson } from '@/lib/schema';

/**
 * Chapter 4 · Week 14 (Day 92~98)
 * 개념 계획: 누적합 total = total + i → += 축약 → 구구단 3단 → 문자열 순회 → for+if 짝수 골라내기 / 복습 / 구구단 자판기
 */
export const ch4Week14Lessons: Lesson[] = [
  {
    id: 'd092',
    day: 92,
    chapter: 4,
    week: 14,
    type: 'learn',
    title: '저금통에 차곡차곡: 누적합',
    goal: 'total = 0으로 시작해 반복문으로 숫자를 차례대로 더할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 숫자를 모두 더하려면 반복문 바깥에 `total = 0` 빈 상자를 먼저 만들고, 반복 안에서 `total = total + i`로 하나씩 쌓아 올려요.',
        },
        {
          kind: 'analogy',
          emoji: '🐷',
          body: '빈 돼지 저금통에 1원, 2원, 3원을 매일 차례대로 넣어 합계를 만드는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'total = 0을 반복문 안에 넣으면 매번 0으로 초기화되니 반드시 for 위에 적어요.',
        },
      ],
    },
    example: {
      code: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)',
      expectedOutput: '10',
      notes: [
        { line: 1, text: '합계를 담을 빈 저금통을 0으로 준비해요.' },
        { line: 3, text: '1 + 2 + 3 + 4가 차례대로 쌓여 10이 돼요.' },
      ],
    },
    practice: {
      instruction:
        'for 반복문으로 1부터 10까지의 합을 total에 누적해 55를 출력해 보세요.',
      starterCode: 'total = 0\nfor i in range(1, ____):\n    total = ____\nprint(total)',
      missions: [
        { id: 'm1', label: 'range(1, 11)과 total 누적으로 합 구하기' },
        { id: 'm2', label: '55 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert total == 55',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '55',
          trim: true,
        },
      ],
      hints: [
        '1부터 10까지 포함하려면 range(1, 11)을 써요.',
        '반복 안에서는 total = total + i 로 누적해요.',
        '두 빈칸에 11과 total + i 를 넣고 실행해 보세요.',
      ],
      solution: 'total = 0\nfor i in range(1, 11):\n    total = total + i\nprint(total)',
    },
  },
  {
    id: 'd093',
    day: 93,
    chapter: 4,
    week: 14,
    type: 'learn',
    title: '더 짧게 더하기: += 연산자',
    goal: '+= 복합 대입 연산자로 누적 계산을 간결하게 쓸 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`total = total + i`는 아주 자주 쓰여서 파이썬에서는 `total += i`로 줄여 쓸 수 있어요. "원래 값에 오른쪽 값을 더해 다시 넣어라"는 뜻이에요.',
        },
        {
          kind: 'analogy',
          emoji: '⚡',
          body: '길게 적던 덧셈 주문을 두 글자(+=)로 줄여 쓰는 마법 단축키예요!',
        },
        {
          kind: 'tip',
          body: '빼기는 -=, 곱하기는 *= 처럼 다른 연산자도 똑같이 줄여 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'coins = 0\nfor day in range(5):\n    coins += 10\nprint(f"모은 코인: {coins}")',
      expectedOutput: '모은 코인: 50',
      notes: [
        { line: 3, text: '매일 10코인씩 5번 더해 50이 돼요.' },
      ],
    },
    practice: {
      instruction:
        '+=를 사용해 2, 4, 6, 8, 10의 합을 total에 누적해 30을 출력해 보세요.',
      starterCode: 'total = 0\nfor n in range(2, 11, 2):\n    ____\nprint(total)',
      missions: [
        { id: 'm1', label: '+= 연산자로 n 누적하기' },
        { id: 'm2', label: '30 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'total\\s*\\+=\\s*n',
          message: 'total += n 으로 간결하게 더해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '30',
          trim: true,
        },
      ],
      hints: [
        'total에 n을 누적해 더할 때는 total += n을 써요.',
        '3번째 줄 빈칸에 total += n을 넣어 주세요.',
        '들여쓰기 4칸을 유지하고 실행해 보세요.',
      ],
      solution: 'total = 0\nfor n in range(2, 11, 2):\n    total += n\nprint(total)',
    },
  },
  {
    id: 'd094',
    day: 94,
    chapter: 4,
    week: 14,
    type: 'learn',
    title: '반복문으로 구구단 3단 출력하기',
    goal: 'for와 f-string으로 구구단 한 단을 깔끔하게 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '구구단은 1부터 9까지 곱하는 규칙이 반복되므로 `for i in range(1, 10):`에 딱 맞아요! f-string 안에 `{dan * i}`를 넣으면 계산 결과까지 자동으로 채워져요.',
        },
        {
          kind: 'analogy',
          emoji: '✖️',
          body: '단 숫자 하나만 바꾸면 구구단 표를 순식간에 인쇄해 주는 마법 프린터예요!',
        },
        {
          kind: 'tip',
          body: '1부터 9까지 반복하려면 range(1, 10)을 써야 9까지 빠짐없이 출력돼요.',
        },
      ],
    },
    example: {
      code: 'dan = 2\nfor i in range(1, 4):\n    print(f"{dan} x {i} = {dan * i}")',
      expectedOutput: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6',
      notes: [
        { line: 3, text: 'f-string 안에서 곱셈 결과를 바로 계산해 출력해요.' },
      ],
    },
    practice: {
      instruction:
        'dan = 3일 때 3 x 1 = 3 부터 3 x 5 = 15 까지 구구단 3단을 5줄 출력해 보세요.',
      starterCode: 'dan = 3\nfor i in range(1, ____):\n    print(f"{dan} x {i} = {____}")',
      missions: [
        { id: 'm1', label: 'range(1, 6)과 dan * i 계산식 사용하기' },
        { id: 'm2', label: '3단 1~5까지 정확히 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'dan\\s*\\*\\s*i',
          message: '중괄호 안에 dan * i 를 넣어 곱셈 결과를 출력해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15',
          trim: true,
        },
      ],
      hints: [
        '1부터 5까지 출력하려면 range(1, 6)이에요.',
        'f-string 마지막 중괄호 안에 dan * i 를 넣어 주세요.',
        'range(1, 6) 과 {dan * i} 로 완성해 보세요.',
      ],
      solution: 'dan = 3\nfor i in range(1, 6):\n    print(f"{dan} x {i} = {dan * i}")',
    },
  },
  {
    id: 'd095',
    day: 95,
    chapter: 4,
    week: 14,
    type: 'learn',
    title: '글자를 한 글자씩 꺼내기',
    goal: 'for ch in word:로 문자열의 각 글자를 차례대로 다룰 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`for` 문에는 `range()`뿐만 아니라 문자열도 바로 넣을 수 있어요. `for ch in "파이썬":`이라고 쓰면 `"파"`, `"이"`, `"썬"`이 한 글자씩 차례대로 `ch`에 들어간답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📿',
          body: '목걸이에 꿰어진 글자 구슬을 앞에서부터 한 알씩 꺼내 살펴보는 거예요!',
        },
        {
          kind: 'tip',
          body: 'ch는 character(글자)의 줄임말로, 글자 반복에서 자주 쓰는 변수 이름이에요.',
        },
      ],
    },
    example: {
      code: 'for ch in "파이":\n    print(f"★ {ch}")',
      expectedOutput: '★ 파\n★ 이',
      notes: [
        { line: 1, text: '"파이"에서 한 글자씩 꺼내 ch에 담아요.' },
      ],
    },
    practice: {
      instruction:
        'word = "로봇별"의 글자를 한 글자씩 꺼내 "[로]", "[봇]", "[별]"처럼 대괄호로 감싸 출력해 보세요.',
      starterCode: 'word = "로봇별"\nfor ch in ____:\n    print(f"[{____}]")',
      missions: [
        { id: 'm1', label: 'for ch in word: 로 문자열 순회하기' },
        { id: 'm2', label: '[로], [봇], [별] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+ch\\s+in\\s+word\\s*:',
          message: 'for ch in word: 형태로 문자열을 순회해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[로]\n[봇]\n[별]',
          trim: true,
        },
      ],
      hints: [
        'for ch in 뒤에는 문자열 변수 word를 넣어요.',
        'print 안의 중괄호에는 꺼낸 글자 변수 ch를 넣어 주세요.',
        'for ch in word: 와 print(f"[{ch}]") 로 완성해 보세요.',
      ],
      solution: 'word = "로봇별"\nfor ch in word:\n    print(f"[{ch}]")',
    },
  },
  {
    id: 'd096',
    day: 96,
    chapter: 4,
    week: 14,
    type: 'learn',
    title: 'for 안에 if 넣기: 짝수만 골라내기',
    goal: '반복문 안에 조건문을 넣어 조건에 맞는 숫자만 골라 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`for` 반복문 안에 `if` 조건문을 넣으면 여러 숫자 중 내가 원하는 것만 쏙쏙 골라낼 수 있어요. `if` 안의 `print()`는 들여쓰기를 두 번(8칸) 해 주세요!',
        },
        {
          kind: 'analogy',
          emoji: '🧺',
          body: '컨베이어 벨트를 지나가는 사과 중 잘 익은 사과만 골라 바구니에 담는 거예요!',
        },
        {
          kind: 'tip',
          body: 'for(0칸) → if(4칸) → print(8칸)처럼 계단 모양 들여쓰기를 유지해요.',
        },
      ],
    },
    example: {
      code: 'for n in range(1, 7):\n    if n % 2 == 0:\n        print(n)',
      expectedOutput: '2\n4\n6',
      notes: [
        { line: 2, text: '1~6 중 짝수일 때만 아래 print가 실행돼요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 10까지 반복하면서 3의 배수(n % 3 == 0)인 숫자만 출력해 보세요.',
      starterCode: 'for n in range(1, 11):\n    if ____:\n        print(n)',
      missions: [
        { id: 'm1', label: 'for 안에 if n % 3 == 0: 넣기' },
        { id: 'm2', label: '3, 6, 9 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+n\\s*%\\s*3\\s*==\\s*0\\s*:',
          message: 'if n % 3 == 0: 로 3의 배수를 골라내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3\n6\n9',
          trim: true,
        },
      ],
      hints: [
        '3의 배수는 3으로 나눈 나머지가 0인 수예요.',
        '2번째 줄 빈칸에 n % 3 == 0을 써 주세요.',
        'if n % 3 == 0: 으로 완성하면 3, 6, 9가 출력돼요.',
      ],
      solution: 'for n in range(1, 11):\n    if n % 3 == 0:\n        print(n)',
    },
  },
  {
    id: 'd097',
    day: 97,
    chapter: 4,
    week: 14,
    type: 'review',
    title: '14주차 복습: 짝수만 골라 누적합',
    goal: 'for, if, +=를 모두 조합해 1~10 중 짝수의 합을 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '14주차 핵심인 `for`, `if`, `+=` 세 가지를 한 코드에 모아 볼까요? 1부터 10까지 돌면서 짝수일 때만 저금통(`total`)에 더해 합을 구해요.',
        },
        {
          kind: 'analogy',
          emoji: '💰',
          body: '짝수 번호가 적힌 동전만 골라 저금통에 차곡차곡 모으는 복습 퀴즈예요!',
        },
        {
          kind: 'tip',
          body: 'print(total)은 반복이 모두 끝난 뒤 맨 왼쪽(0칸)에서 한 번만 출력해요.',
        },
      ],
    },
    example: {
      code: 'total = 0\nfor n in range(1, 7):\n    if n % 2 == 0:\n        total += n\nprint(total)',
      expectedOutput: '12',
      notes: [
        { line: 4, text: '2 + 4 + 6 = 12가 누적돼요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 10까지의 숫자 중 홀수(n % 2 == 1)만 total에 누적해 25를 출력해 보세요.',
      starterCode:
        'total = 0\nfor n in range(1, 11):\n    if ____:\n        ____\nprint(total)',
      missions: [
        { id: 'm1', label: '홀수 조건과 += 누적합 작성하기' },
        { id: 'm2', label: '25 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'n\\s*%\\s*2\\s*(?:==\\s*1|!=\\s*0)[\\s\\S]*total\\s*\\+=\\s*n',
          message: '홀수 조건(n % 2 == 1)과 total += n 을 함께 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '25',
          trim: true,
        },
      ],
      hints: [
        '홀수는 2로 나눈 나머지가 1인 수(n % 2 == 1)예요.',
        '안쪽 줄에는 total += n을 적어 합을 쌓아 주세요.',
        'if n % 2 == 1: 과 total += n 으로 완성해 보세요.',
      ],
      solution:
        'total = 0\nfor n in range(1, 11):\n    if n % 2 == 1:\n        total += n\nprint(total)',
    },
  },
  {
    id: 'd098',
    day: 98,
    chapter: 4,
    week: 14,
    type: 'project',
    title: '놀이: 나만의 구구단 자판기',
    goal: '원하는 단을 입력하면 1~9단 곱셈표와 합계까지 뽑아 주는 구구단 자판기를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '14주차 놀이 데이예요! 단 숫자만 고르면 1부터 9까지 구구단과 모든 결과의 합계까지 한 번에 출력해 주는 **구구단 자판기**를 꾸며 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '🧮',
          body: '숫자 버튼을 꾹 누르면 구구단 카드가 쫘르르 나오는 신기한 수학 자판기예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 단 숫자나 자판기 이름 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'dan = 7\nshop = "파이 구구단 자판기"\nprint(f"🧮 {shop} - {dan}단!")\ntotal = 0\nfor i in range(1, 10):\n    ans = dan * i\n    total += ans\n    print(f"{dan} x {i} = {ans}")\nprint(f"✨ {dan}단 결과 합계: {total}")',
      expectedOutput:
        '🧮 파이 구구단 자판기 - 7단!\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n✨ 7단 결과 합계: 315',
      notes: [
        { line: 1, text: '내가 뽑고 싶은 구구단 단 숫자로 바꿔 보세요.' },
        { line: 2, text: '나만의 구구단 자판기 이름을 지어 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 단 숫자(dan)나 자판기 이름(shop) 중 한 곳 이상을 바꿔 나만의 구구단 자판기를 실행해 보세요!',
      starterCode:
        'dan = 7\nshop = "파이 구구단 자판기"\nprint(f"🧮 {shop} - {dan}단!")\ntotal = 0\nfor i in range(1, 10):\n    ans = dan * i\n    total += ans\n    print(f"{dan} x {i} = {ans}")\nprint(f"✨ {dan}단 결과 합계: {total}")',
      missions: [
        { id: 'm1', label: '오류 없이 구구단 자판기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 dan을 8이나 9 같은 다른 단으로 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 단과 자판기 이름을 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'dan = 9\nshop = "번개 구구단 마스터"\nprint(f"🧮 {shop} - {dan}단!")\ntotal = 0\nfor i in range(1, 10):\n    ans = dan * i\n    total += ans\n    print(f"{dan} x {i} = {ans}")\nprint(f"✨ {dan}단 결과 합계: {total}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'dan = 7\nshop = "파이 구구단 자판기"\nprint(f"🧮 {shop} - {dan}단!")\ntotal = 0\nfor i in range(1, 10):\n    ans = dan * i\n    total += ans\n    print(f"{dan} x {i} = {ans}")\nprint(f"✨ {dan}단 결과 합계: {total}")',
      remixSlots: [
        {
          line: 1,
          label: '구구단 단 선택',
          options: ['4', '8', '9'],
        },
        {
          line: 2,
          label: '자판기 이름',
          options: ['번개 구구단 마스터', '우주 수학 자판기', '별빛 곱셈 공장'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🧮 나만의 구구단 자판기',
      },
    },
  },
];
