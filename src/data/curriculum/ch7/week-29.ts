import type { Lesson } from '@/lib/schema';

export const week29Lessons: Lesson[] = [
  {
    id: 'd197',
    day: 197,
    chapter: 7,
    week: 29,
    type: 'learn',
    title: '리스트를 재료로 받는 함수',
    goal: '리스트를 매개변수로 받아 평균을 계산해 return하는 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수에 숫자 하나뿐 아니라 **리스트 전체**를 재료로 넘길 수도 있어요! 리스트가 비어 있을 때 0을 돌려주는 안전장치까지 넣으면 완벽한 평균 함수가 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📊',
          body: '시험지 묶음(리스트)을 통째로 채점기에 넣으면 반 평균 점수를 바로 알려 주는 거예요!',
        },
        {
          kind: 'tip',
          body: '정수 평균은 sum(nums) // len(nums)로 구하면 소수점 없이 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'def average(nums):\n    if len(nums) == 0: return 0\n    return sum(nums) // len(nums)\n\nprint(average([80, 90, 100]))',
      expectedOutput: '90',
      notes: [
        { line: 2, text: '빈 리스트일 때 0으로 나누는 오류를 미리 막아요.' },
        { line: 3, text: '합계를 개수로 나누어 정수 평균을 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '숫자 리스트 nums에서 최댓값과 최솟값의 차이(범위)를 돌려주는 score_gap(nums) 함수를 완성해 보세요.',
      starterCode:
        'def score_gap(nums):\n    return ____\n\nprint(score_gap([70, 95, 82, 60]))',
      missions: [
        { id: 'm1', label: 'max(nums) - min(nums) 반환하기' },
        { id: 'm2', label: '35 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert score_gap([70, 95, 82, 60]) == 35 and score_gap([10, 50]) == 40',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '35',
          trim: true,
        },
      ],
      hints: [
        '최댓값은 max(nums), 최솟값은 min(nums)예요.',
        '2번째 줄 빈칸에 max(nums) - min(nums)를 적어 주세요.',
        '실행해서 35가 나오는지 확인해 보세요.',
      ],
      solution:
        'def score_gap(nums):\n    return max(nums) - min(nums)\n\nprint(score_gap([70, 95, 82, 60]))',
    },
  },
  {
    id: 'd198',
    day: 198,
    chapter: 7,
    week: 29,
    type: 'learn',
    title: '리스트를 걸러 주는 함수',
    goal: '리스트와 기준값을 받아 조건에 맞는 값만 새 리스트로 return하는 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 안에서 조건에 맞는 항목만 골라 **새 리스트**로 돌려줄 수 있어요! 이렇게 필터 함수를 만들어 두면 기준 점수만 바꿔서 여러 번 재사용할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧺',
          body: '과일 바구니에서 원하는 크기 이상의 사과만 쏙쏙 골라 새 바구니에 담아 주는 기계예요!',
        },
        {
          kind: 'tip',
          body: '리스트 내포 [x for x in nums if x >= cut]을 쓰면 한 줄로도 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def pick_high(nums, cut):\n    return [x for x in nums if x >= cut]\n\nprint(pick_high([65, 80, 92, 74], 80))',
      expectedOutput: '[80, 92]',
      notes: [
        { line: 2, text: 'cut 이상인 숫자만 골라 새 리스트로 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '숫자 리스트 nums에서 짝수만 골라 새 리스트로 돌려주는 pick_even(nums) 함수를 완성해 보세요.',
      starterCode:
        'def pick_even(nums):\n    return [n for n in nums if ____]\n\nprint(pick_even([1, 4, 7, 8, 10]))',
      missions: [
        { id: 'm1', label: '짝수 필터 조건 n % 2 == 0 작성하기' },
        { id: 'm2', label: '[4, 8, 10] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert pick_even([1, 4, 7, 8, 10]) == [4, 8, 10] and pick_even([3, 5]) == []',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[4, 8, 10]',
          trim: true,
        },
      ],
      hints: [
        '짝수는 2로 나눈 나머지가 0인 수예요.',
        '2번째 줄 빈칸에 n % 2 == 0 을 넣어 주세요.',
        '실행해서 [4, 8, 10]이 나오는지 확인해요.',
      ],
      solution:
        'def pick_even(nums):\n    return [n for n in nums if n % 2 == 0]\n\nprint(pick_even([1, 4, 7, 8, 10]))',
    },
  },
  {
    id: 'd199',
    day: 199,
    chapter: 7,
    week: 29,
    type: 'learn',
    title: '문자열을 예쁘게 꾸미는 함수',
    goal: '문자열과 꾸밈 기호를 받아 배너 문자열을 만들어 return하는 함수를 작성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수에 문장과 장식 기호를 넘기면 멋진 제목 배너를 자동으로 만들 수 있어요! 글자 수에 맞춰 장식 길이를 조절하면 어떤 제목이든 딱 맞게 꾸며 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎀',
          body: '이름표를 넣으면 양쪽에 예쁜 리본을 달아 돌려주는 이름표 꾸미기 기계예요!',
        },
        {
          kind: 'tip',
          body: '기본값 매개변수 deco="★"를 쓰면 장식을 생략할 때도 별 모양으로 꾸며 줘요.',
        },
      ],
    },
    example: {
      code: 'def banner(text, deco="★"):\n    return f"{deco} {text} {deco}"\n\nprint(banner("파이 탐험대"))\nprint(banner("합격", "🎉"))',
      expectedOutput: '★ 파이 탐험대 ★\n🎉 합격 🎉',
      notes: [
        { line: 2, text: '양쪽에 장식 기호를 붙여 완성된 문자열을 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '단어 word 양쪽에 대괄호를 붙여 f"[{word}]"를 돌려주는 wrap_tag(word) 함수를 완성해 보세요.',
      starterCode:
        'def wrap_tag(word):\n    return ____\n\nprint(wrap_tag("공지"))\nprint(wrap_tag("중요"))',
      missions: [
        { id: 'm1', label: '대괄호 태그 문자열 반환하기' },
        { id: 'm2', label: '[공지]와 [중요] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert wrap_tag("공지") == "[공지]" and wrap_tag("중요") == "[중요]"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[공지]\n[중요]',
          trim: true,
        },
      ],
      hints: [
        'f-문자열로 word 양쪽에 [ 와 ] 를 붙이면 돼요.',
        '2번째 줄 빈칸에 f"[{word}]"를 넣어 주세요.',
        '채운 뒤 실행해 결과를 확인해 보세요.',
      ],
      solution:
        'def wrap_tag(word):\n    return f"[{word}]"\n\nprint(wrap_tag("공지"))\nprint(wrap_tag("중요"))',
    },
  },
  {
    id: 'd200',
    day: 200,
    chapter: 7,
    week: 29,
    type: 'learn',
    title: '함수 안 상자 vs 밖 상자: 변수의 범위',
    goal: '함수 안에서 만든 지역 변수와 바깥 변수의 차이를 이해하고 return으로 안전하게 값을 주고받을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 안에서 만든 변수는 그 함수 안에서만 살아 있는 **지역 변수**예요! 바깥 변수와 이름이 같아도 서로 다른 상자이므로, 바뀐 값은 꼭 `return`으로 돌려받아 저장해야 해요.',
        },
        {
          kind: 'analogy',
          emoji: '🏠',
          body: '내 방(함수 안)에 있는 "연필"과 거실(함수 밖)에 있는 "연필"은 이름만 같지 따로 있는 물건이에요!',
        },
        {
          kind: 'tip',
          body: 'score = add_point(score, 10)처럼 return 받은 값으로 바깥 변수를 업데이트하는 습관이 최고예요.',
        },
      ],
    },
    example: {
      code: 'coins = 10\ndef earn(c, bonus):\n    return c + bonus\ncoins = earn(coins, 5)\nprint(coins)',
      expectedOutput: '15',
      notes: [
        { line: 2, text: '함수 안에서 c를 바꿔도 바깥 coins는 그대로예요.' },
        { line: 5, text: 'return 값을 coins에 다시 담아야 15로 바뀌어요.' },
      ],
    },
    practice: {
      instruction:
        'hp가 50일 때 heal(hp, 20) 결과를 다시 hp에 저장해 70을 출력해 보세요.',
      starterCode:
        'hp = 50\ndef heal(cur, amount):\n    return cur + amount\n\nhp = ____\nprint(hp)',
      missions: [
        { id: 'm1', label: 'heal(hp, 20) 결과를 hp에 저장하기' },
        { id: 'm2', label: '70 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'hp\\s*=\\s*heal\\s*\\(\\s*hp\\s*,\\s*20\\s*\\)',
          message: 'hp = heal(hp, 20) 으로 돌려받은 값을 저장해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '70',
          trim: true,
        },
      ],
      hints: [
        'heal(hp, 20)을 호출하면 70이 돌아와요.',
        '5번째 줄 빈칸에 heal(hp, 20)을 적어 주세요.',
        '실행해서 70이 나오는지 확인해요.',
      ],
      solution:
        'hp = 50\ndef heal(cur, amount):\n    return cur + amount\n\nhp = heal(hp, 20)\nprint(hp)',
    },
  },
  {
    id: 'd201',
    day: 201,
    chapter: 7,
    week: 29,
    type: 'learn',
    title: '함수 안에서 다른 함수 부르기',
    goal: '작은 도우미 함수를 다른 함수 안에서 호출해 큰 기능을 깔끔하게 조립할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 안에서 **다른 함수**를 불러 쓸 수 있어요! 작은 일 하나씩 맡는 함수를 여러 개 만들어 조립하면 복잡한 프로그램도 레고처럼 쉽고 튼튼해진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '바퀴 만드는 함수와 차체 만드는 함수를 합쳐 자동차 조립 함수를 완성하는 거예요!',
        },
        {
          kind: 'tip',
          body: '한 함수가 한 가지 역할만 맡도록 나누면 오류 찾기도 훨씬 쉬워져요.',
        },
      ],
    },
    example: {
      code: 'def avg(nums): return sum(nums) // len(nums)\ndef report(name, scores):\n    return f"{name}: 평균 {avg(scores)}점"\n\nprint(report("파이", [90, 100]))',
      expectedOutput: '파이: 평균 95점',
      notes: [
        { line: 3, text: 'report 함수 안에서 avg 함수를 불러 썼어요.' },
      ],
    },
    practice: {
      instruction:
        'is_pass 함수를 안에서 호출해 80점 이상이면 "합격", 아니면 "도전"을 돌려주는 result_text(score) 함수를 완성해 보세요.',
      starterCode:
        'def is_pass(score):\n    return score >= 80\n\ndef result_text(score):\n    return "합격" if ____ else "도전"\n\nprint(result_text(88), result_text(65))',
      missions: [
        { id: 'm1', label: 'result_text 안에서 is_pass(score) 호출하기' },
        { id: 'm2', label: '합격 도전 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'is_pass\\s*\\(\\s*score\\s*\\)',
          message: 'is_pass(score) 함수를 불러 조건에 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '합격 도전',
          trim: true,
        },
      ],
      hints: [
        'score가 합격인지 알려 주는 함수는 is_pass(score)예요.',
        '5번째 줄 빈칸에 is_pass(score)를 넣어 주세요.',
        '실행해서 합격 도전이 나오는지 확인해요.',
      ],
      solution:
        'def is_pass(score):\n    return score >= 80\n\ndef result_text(score):\n    return "합격" if is_pass(score) else "도전"\n\nprint(result_text(88), result_text(65))',
    },
  },
  {
    id: 'd202',
    day: 202,
    chapter: 7,
    week: 29,
    type: 'review',
    title: '29주차 복습: 점수 분석 함수 세트',
    goal: '리스트를 받는 함수와 필터 함수를 조합해 합격자 평균 점수를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '29주차에 배운 리스트 함수, 필터 함수, 함수 조합을 복습해요! 80점 이상인 점수만 골라 그 평균을 구해 주는 함수를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🔬',
          body: '거름망 함수로 높은 점수만 걸러 내고, 평균 함수로 점수를 계산하는 2단계 실험실이에요!',
        },
        {
          kind: 'tip',
          body: 'passed = [s for s in scores if s >= 80]으로 먼저 합격 점수를 모아요.',
        },
      ],
    },
    example: {
      code: 'def avg(xs): return sum(xs) // len(xs)\ndef pass_avg(scores):\n    passed = [s for s in scores if s >= 80]\n    return avg(passed)\nprint(pass_avg([60, 80, 100]))',
      expectedOutput: '90',
      notes: [
        { line: 4, text: '합격자 리스트만 avg 함수에 넘겼어요.' },
      ],
    },
    practice: {
      instruction:
        '리스트 scores에서 70점 이상인 학생 수를 돌려주는 count_pass(scores) 함수를 완성해 보세요.',
      starterCode:
        'def count_pass(scores):\n    passed = [s for s in scores if ____]\n    return len(passed)\n\nprint(count_pass([55, 70, 85, 92, 60]))',
      missions: [
        { id: 'm1', label: '70점 이상 학생 수 반환하기' },
        { id: 'm2', label: '3 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert count_pass([55, 70, 85, 92, 60]) == 3 and count_pass([10, 20]) == 0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3',
          trim: true,
        },
      ],
      hints: [
        '70점 이상 조건은 s >= 70이에요.',
        '2번째 줄 빈칸에 s >= 70을 넣어 주세요.',
        '실행해서 3이 나오는지 확인해요.',
      ],
      solution:
        'def count_pass(scores):\n    passed = [s for s in scores if s >= 70]\n    return len(passed)\n\nprint(count_pass([55, 70, 85, 92, 60]))',
    },
  },
  {
    id: 'd203',
    day: 203,
    chapter: 7,
    week: 29,
    type: 'project',
    title: '놀이: 자동 퀴즈 채점기',
    goal: '정답 리스트와 제출 답안을 비교해 점수와 등급을 돌려주는 채점 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '29주차 놀이 데이예요! 정답표와 내 답안을 비교해 맞힌 개수와 점수, 칭찬 메시지까지 자동으로 출력해 주는 **자동 퀴즈 채점기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '✅',
          body: 'OMR 카드를 넣으면 1초 만에 동그라미를 치고 점수를 알려 주는 자동 채점 기계예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 도전자 이름이나 1번 문제 답 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'player = "파이"\nans1 = "O"\nanswers = ["O", "X", "O", "O"]\nmy_ans = [ans1, "X", "O", "X"]\n\ndef grade_quiz(key, mine):\n    correct = 0\n    for i in range(len(key)):\n        if key[i] == mine[i]:\n            correct += 1\n    return correct, correct * 25\n\ncnt, score = grade_quiz(answers, my_ans)\nprint(f"📝 {player}의 퀴즈 결과: {cnt}/{len(answers)} 정답 ({score}점)")',
      expectedOutput: '📝 파이의 퀴즈 결과: 3/4 정답 (75점)',
      notes: [
        { line: 6, text: '정답 개수와 점수를 함께 돌려주는 채점 함수예요.' },
        { line: 13, text: '언패킹으로 cnt와 score를 한 번에 받았어요.' },
      ],
    },
    practice: {
      instruction:
        '도전자 이름이나 1번 답을 바꿔 나만의 퀴즈 채점기를 실행해 보세요.',
      starterCode:
        'player = "파이"\nans1 = "O"\nanswers = ["O", "X", "O", "O"]\nmy_ans = [ans1, "X", "O", "X"]\n\ndef grade_quiz(key, mine):\n    correct = 0\n    for i in range(len(key)):\n        if key[i] == mine[i]:\n            correct += 1\n    return correct, correct * 25\n\ncnt, score = grade_quiz(answers, my_ans)\nprint(f"📝 {player}의 퀴즈 결과: {cnt}/{len(answers)} 정답 ({score}점)")',
      missions: [
        { id: 'm1', label: '퀴즈 채점기 오류 없이 실행하기' },
        { id: 'm2', label: '도전자 이름이나 답안을 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 player를 내 이름으로 바꿔 보세요.',
        '2번째 줄 ans1을 "X"로 바꾸면 점수가 달라져요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'player = "지민"\nans1 = "X"\nanswers = ["O", "X", "O", "O"]\nmy_ans = [ans1, "X", "O", "X"]\n\ndef grade_quiz(key, mine):\n    correct = 0\n    for i in range(len(key)):\n        if key[i] == mine[i]:\n            correct += 1\n    return correct, correct * 25\n\ncnt, score = grade_quiz(answers, my_ans)\nprint(f"📝 {player}의 퀴즈 결과: {cnt}/{len(answers)} 정답 ({score}점)")',
    },
    project: {
      level: 'extend',
      baseCode:
        'player = "파이"\nans1 = "O"\nanswers = ["O", "X", "O", "O"]\nmy_ans = [ans1, "X", "O", "X"]\n\ndef grade_quiz(key, mine):\n    correct = 0\n    for i in range(len(key)):\n        if key[i] == mine[i]:\n            correct += 1\n    return correct, correct * 25\n\ncnt, score = grade_quiz(answers, my_ans)\nprint(f"📝 {player}의 퀴즈 결과: {cnt}/{len(answers)} 정답 ({score}점)")',
      remixSlots: [
        {
          line: 1,
          label: '도전자 이름',
          options: ['지민', '도윤', '서아'],
        },
        {
          line: 2,
          label: '1번 문제 답',
          options: ['X', '패스'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '자동 퀴즈 채점기',
      },
    },
  },
];
