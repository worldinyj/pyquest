import type { Lesson } from '@/lib/schema';

/**
 * Chapter 5 · Week 20 (Day 134~140)
 * 개념 계획: for item in list → enumerate() → 필터링 새 리스트 → 매핑 2배 변환 → split()/join() / 복습 / 우리 반 점수 리포트
 */
export const ch5Week20Lessons: Lesson[] = [
  {
    id: 'd134',
    day: 134,
    chapter: 5,
    week: 20,
    type: 'learn',
    title: '리스트를 한 칸씩 순회하기',
    goal: 'for item in items:로 리스트의 모든 값을 차례대로 꺼내 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`for` 문 뒤에 리스트 이름을 바로 쓰면 첫 번째 항목부터 마지막 항목까지 자동으로 한 개씩 꺼내 줘요. 인덱스를 일일이 세지 않아도 돼서 아주 깔끔해요!',
        },
        {
          kind: 'analogy',
          emoji: '📣',
          body: '출석부 명단을 위에서부터 한 명씩 차례대로 부르며 인사하는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '리스트 이름이 복수형(friends)이면 꺼낸 변수는 단수형(friend)으로 지으면 읽기 좋아요.',
        },
      ],
    },
    example: {
      code: 'friends = ["민수", "지우", "파이"]\nfor friend in friends:\n    print(f"안녕, {friend}!")',
      expectedOutput: '안녕, 민수!\n안녕, 지우!\n안녕, 파이!',
      notes: [
        { line: 2, text: 'friends에서 이름이 하나씩 friend에 들어와요.' },
      ],
    },
    practice: {
      instruction:
        'planets 리스트의 행성 이름을 하나씩 꺼내 "🚀 수성", "🚀 금성", "🚀 지구" 순서대로 출력해 보세요.',
      starterCode:
        'planets = ["수성", "금성", "지구"]\nfor p in ____:\n    print(f"🚀 {____}")',
      missions: [
        { id: 'm1', label: 'for p in planets: 로 리스트 순회하기' },
        { id: 'm2', label: '🚀 수성, 🚀 금성, 🚀 지구 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'for\\s+p\\s+in\\s+planets\\s*:',
          message: 'for p in planets: 형태로 리스트를 순회해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '🚀 수성\n🚀 금성\n🚀 지구',
          trim: true,
        },
      ],
      hints: [
        'for p in 뒤에는 리스트 이름 planets를 써요.',
        'f-string 중괄호 안에는 꺼낸 변수 p를 넣어 주세요.',
        'for p in planets: 와 print(f"🚀 {p}") 로 완성해 보세요.',
      ],
      solution:
        'planets = ["수성", "금성", "지구"]\nfor p in planets:\n    print(f"🚀 {p}")',
    },
  },
  {
    id: 'd135',
    day: 135,
    chapter: 5,
    week: 20,
    type: 'learn',
    title: '번호표와 함께 꺼내기: enumerate()',
    goal: 'enumerate(리스트, 1)로 1번부터 번호와 값을 함께 꺼내 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '순위나 번호를 함께 붙이고 싶을 때는 `enumerate(리스트, 1)`을 써요. `for num, item in enumerate(menu, 1):`처럼 쓰면 1번부터 번호표와 값이 짝지어져 나와요!',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '메뉴판에 "1. 떡볶이, 2. 김밥"처럼 자동으로 번호표를 붙여 주는 도우미예요!',
        },
        {
          kind: 'tip',
          body: '두 번째 숫자 1을 빼면 0번부터 시작하고, 1을 넣으면 1번부터 시작해요.',
        },
      ],
    },
    example: {
      code: 'menu = ["김밥", "우동"]\nfor num, food in enumerate(menu, 1):\n    print(f"{num}. {food}")',
      expectedOutput: '1. 김밥\n2. 우동',
      notes: [
        { line: 2, text: 'num에는 1, 2가, food에는 메뉴 이름이 차례대로 들어와요.' },
      ],
    },
    practice: {
      instruction:
        'enumerate(ranks, 1)을 사용해 "1위 파이", "2위 별이", "3위 구름"을 출력해 보세요.',
      starterCode:
        'ranks = ["파이", "별이", "구름"]\nfor num, name in ____:\n    print(f"{num}위 {name}")',
      missions: [
        { id: 'm1', label: 'enumerate(ranks, 1) 사용하기' },
        { id: 'm2', label: '1위~3위 정확히 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'enumerate\\s*\\(\\s*ranks\\s*,\\s*1\\s*\\)',
          message: 'enumerate(ranks, 1) 로 1번부터 번호를 붙여 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1위 파이\n2위 별이\n3위 구름',
          trim: true,
        },
      ],
      hints: [
        '1부터 번호표를 붙이려면 enumerate(ranks, 1)을 써요.',
        '2번째 줄 빈칸에 enumerate(ranks, 1)을 넣어 주세요.',
        '채운 뒤 실행해 보세요.',
      ],
      solution:
        'ranks = ["파이", "별이", "구름"]\nfor num, name in enumerate(ranks, 1):\n    print(f"{num}위 {name}")',
    },
  },
  {
    id: 'd136',
    day: 136,
    chapter: 5,
    week: 20,
    type: 'learn',
    title: '조건에 맞는 것만 새 리스트에 모으기',
    goal: '빈 리스트와 for+if+append()로 조건에 맞는 값만 골라 담을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 데이터 중 원하는 것만 골라 새 리스트를 만드는 걸 **필터링**이라고 해요. 빈 리스트 `passed = []`를 만든 뒤, `if` 조건에 맞을 때마다 `passed.append(값)`으로 쏙쏙 담아요.',
        },
        {
          kind: 'analogy',
          emoji: '🔍',
          body: '조약돌 바구니에서 반짝이는 보석만 골라 보물 상자에 옮겨 담는 거예요!',
        },
        {
          kind: 'tip',
          body: '빈 리스트 []를 반복문 위쪽에 먼저 만들어 두어야 append()로 계속 모을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'passed = []\nfor s in [65, 90, 82]:\n    if s >= 80:\n        passed.append(s)\nprint(passed)',
      expectedOutput: '[90, 82]',
      notes: [
        { line: 4, text: '80점 이상인 점수만 passed 리스트에 담겨요.' },
      ],
    },
    practice: {
      instruction:
        'nums = [3, 8, 5, 12, 7, 4]에서 짝수만 evens 리스트에 모아 [8, 12, 4]를 출력해 보세요.',
      starterCode:
        'nums = [3, 8, 5, 12, 7, 4]\nevens = []\nfor n in nums:\n    if ____:\n        ____\nprint(evens)',
      missions: [
        { id: 'm1', label: '짝수 조건과 evens.append(n) 작성하기' },
        { id: 'm2', label: '[8, 12, 4] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert evens == [8, 12, 4]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[8, 12, 4]',
          trim: true,
        },
      ],
      hints: [
        '짝수인지 확인하는 조건은 n % 2 == 0이에요.',
        '안쪽 줄에서는 evens.append(n)으로 리스트에 담아요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'nums = [3, 8, 5, 12, 7, 4]\nevens = []\nfor n in nums:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)',
    },
  },
  {
    id: 'd137',
    day: 137,
    chapter: 5,
    week: 20,
    type: 'learn',
    title: '모든 값 한꺼번에 변환하기 (매핑)',
    goal: '반복문과 append()로 리스트의 모든 원소에 같은 계산을 적용한 새 리스트를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트의 모든 숫자를 2배로 만들거나 +5점 보너스를 줄 때는 새 리스트에 `result.append(x * 2)`처럼 변환된 값을 하나씩 담아요. 이를 **매핑**이라고 불러요!',
        },
        {
          kind: 'analogy',
          emoji: '✨',
          body: '마법 터널을 통과한 동전들이 모두 2배 크기의 황금 동전으로 변해 나오는 거예요!',
        },
        {
          kind: 'tip',
          body: '원본 리스트(nums)는 그대로 지켜 두고 새 리스트(doubled)에 결과를 담으면 안전해요.',
        },
      ],
    },
    example: {
      code: 'doubled = []\nfor n in [1, 2, 3]:\n    doubled.append(n * 2)\nprint(doubled)',
      expectedOutput: '[2, 4, 6]',
      notes: [
        { line: 3, text: '각 숫자를 2배로 바꿔 doubled에 담아요.' },
      ],
    },
    practice: {
      instruction:
        'scores = [70, 80, 90]의 모든 점수에 보너스 5점을 더해 bonus_scores 리스트([75, 85, 95])를 출력해 보세요.',
      starterCode:
        'scores = [70, 80, 90]\nbonus_scores = []\nfor s in scores:\n    ____\nprint(bonus_scores)',
      missions: [
        { id: 'm1', label: 'bonus_scores.append(s + 5) 작성하기' },
        { id: 'm2', label: '[75, 85, 95] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert bonus_scores == [75, 85, 95]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[75, 85, 95]',
          trim: true,
        },
      ],
      hints: [
        '각 점수 s에 5를 더한 값은 s + 5예요.',
        'bonus_scores.append(s + 5) 라고 적어 주세요.',
        '4번째 줄 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'scores = [70, 80, 90]\nbonus_scores = []\nfor s in scores:\n    bonus_scores.append(s + 5)\nprint(bonus_scores)',
    },
  },
  {
    id: 'd138',
    day: 138,
    chapter: 5,
    week: 20,
    type: 'learn',
    title: '문장과 리스트 오가기: split과 join',
    goal: 'split()으로 문장을 단어 리스트로 나누고 join()으로 다시 한 문장으로 합칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`split()`은 띄어쓰기 기준으로 문장을 잘라 단어 리스트로 만들어요. 반대로 `join(리스트)`는 리스트의 글자들을 연결 글자로 이어 하나의 문장으로 합쳐 준답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '문장을 단어 조각으로 분해하는 게 split(), 조각들을 풀로 이어 붙이는 게 join()이에요!',
        },
        {
          kind: 'tip',
          body: '"-".join(["A", "B", "C"])처럼 사이에 넣을 연결 글자를 점(.) 앞에 먼저 적어요.',
        },
      ],
    },
    example: {
      code: 'words = "파이 별 하늘".split()\nprint(words)\nprint(" - ".join(words))',
      expectedOutput: "['파이', '별', '하늘']\n파이 - 별 - 하늘",
      notes: [
        { line: 1, text: '띄어쓰기로 나누어 3개 단어 리스트가 돼요.' },
        { line: 3, text: '단어 사이를 " - "로 이어 문장을 만들어요.' },
      ],
    },
    practice: {
      instruction:
        'text = "봄 여름 가을 겨울"을 split()으로 나눈 뒤, " / ".join()으로 이어 "봄 / 여름 / 가을 / 겨울"을 출력해 보세요.',
      starterCode:
        'text = "봄 여름 가을 겨울"\nseasons = ____\nprint(____)',
      missions: [
        { id: 'm1', label: 'split()과 join() 모두 사용하기' },
        { id: 'm2', label: '봄 / 여름 / 가을 / 겨울 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'text\\.split\\s*\\(\\s*\\)[\\s\\S]*\\.join\\s*\\(\\s*seasons\\s*\\)',
          message: 'text.split() 과 " / ".join(seasons) 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '봄 / 여름 / 가을 / 겨울',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄 빈칸에는 text.split()을 넣어요.',
        '3번째 줄 빈칸에는 " / ".join(seasons)를 넣어 주세요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'text = "봄 여름 가을 겨울"\nseasons = text.split()\nprint(" / ".join(seasons))',
    },
  },
  {
    id: 'd139',
    day: 139,
    chapter: 5,
    week: 20,
    type: 'review',
    title: '20주차 복습: 단어 골라 이어 붙이기',
    goal: 'split(), for+if 필터링, join()을 조합해 긴 단어만 골라 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '20주차에 배운 `split()`, 리스트 필터링, `join()`을 한 번에 복습해요! 문장에서 3글자 이상인 단어만 골라 쉼표로 이어 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '✂️',
          body: '단어들을 자르고(split), 긴 단어만 고른 뒤(if), 다시 예쁘게 이어 붙이는(join) 공예 시간이에요!',
        },
        {
          kind: 'tip',
          body: '글자 수는 len(w)로 구할 수 있어요. 3글자 이상은 len(w) >= 3이에요.',
        },
      ],
    },
    example: {
      code: 'long_w = []\nfor w in "해 별 구름 무지개".split():\n    if len(w) >= 2:\n        long_w.append(w)\nprint(", ".join(long_w))',
      expectedOutput: '구름, 무지개',
      notes: [
        { line: 3, text: '2글자 이상인 단어만 골라 long_w에 담아요.' },
      ],
    },
    practice: {
      instruction:
        '"파이 코딩 별 파이썬 탐험대"에서 3글자 이상인 단어만 picked에 모아 "파이썬, 탐험대"를 출력해 보세요.',
      starterCode:
        'picked = []\nfor w in "파이 코딩 별 파이썬 탐험대".split():\n    if ____:\n        picked.append(w)\nprint(", ".join(picked))',
      missions: [
        { id: 'm1', label: 'len(w) >= 3 조건 작성하기' },
        { id: 'm2', label: '파이썬, 탐험대 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'len\\s*\\(\\s*w\\s*\\)\\s*>=\\s*3',
          message: 'len(w) >= 3 으로 3글자 이상 단어를 골라 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이썬, 탐험대',
          trim: true,
        },
      ],
      hints: [
        '단어 w의 글자 수는 len(w)예요.',
        '3글자 이상이므로 len(w) >= 3을 써 주세요.',
        '3번째 줄 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'picked = []\nfor w in "파이 코딩 별 파이썬 탐험대".split():\n    if len(w) >= 3:\n        picked.append(w)\nprint(", ".join(picked))',
    },
  },
  {
    id: 'd140',
    day: 140,
    chapter: 5,
    week: 20,
    type: 'project',
    title: '놀이: 우리 반 점수 리포트 생성기',
    goal: '리스트 반복문과 필터링으로 합격자 명단과 평균 점수를 출력하는 리포트를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '20주차 놀이 데이예요! 우리 반 친구들의 점수를 분석해 평균 점수, 최고점, 그리고 기준 이상 합격자 수까지 멋지게 정리해 주는 **우리 반 점수 리포트**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📋',
          body: '선생님처럼 반 성적표를 한눈에 보기 좋게 뽑아 주는 자동 리포트 기계예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 반 이름이나 합격 기준 점수 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'class_name = "5학년 파이반"\ncutline = 80\nscores = [72, 95, 84, 100, 68]\npassed = []\nfor s in scores:\n    if s >= cutline:\n        passed.append(s)\navg = sum(scores) // len(scores)\nprint(f"📋 {class_name} 점수 리포트")\nprint(f"평균: {avg}점 · 최고: {max(scores)}점")\nprint(f"⭐ {cutline}점 이상 합격({len(passed)}명): {passed}")',
      expectedOutput:
        '📋 5학년 파이반 점수 리포트\n평균: 83점 · 최고: 100점\n⭐ 80점 이상 합격(3명): [95, 84, 100]',
      notes: [
        { line: 1, text: '우리 반 이름을 멋진 이름으로 바꿔 보세요.' },
        { line: 2, text: '합격 기준 점수를 조절해 합격자 변화를 확인해 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 반 이름(class_name)이나 합격 기준(cutline) 중 한 곳 이상을 바꿔 나만의 점수 리포트를 실행해 보세요!',
      starterCode:
        'class_name = "5학년 파이반"\ncutline = 80\nscores = [72, 95, 84, 100, 68]\npassed = []\nfor s in scores:\n    if s >= cutline:\n        passed.append(s)\navg = sum(scores) // len(scores)\nprint(f"📋 {class_name} 점수 리포트")\nprint(f"평균: {avg}점 · 최고: {max(scores)}점")\nprint(f"⭐ {cutline}점 이상 합격({len(passed)}명): {passed}")',
      missions: [
        { id: 'm1', label: '오류 없이 점수 리포트 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 class_name이나 2번째 줄 cutline 숫자를 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 반 이름과 기준 점수를 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'class_name = "4학년 별빛반"\ncutline = 70\nscores = [72, 95, 84, 100, 68]\npassed = []\nfor s in scores:\n    if s >= cutline:\n        passed.append(s)\navg = sum(scores) // len(scores)\nprint(f"📋 {class_name} 점수 리포트")\nprint(f"평균: {avg}점 · 최고: {max(scores)}점")\nprint(f"⭐ {cutline}점 이상 합격({len(passed)}명): {passed}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'class_name = "5학년 파이반"\ncutline = 80\nscores = [72, 95, 84, 100, 68]\npassed = []\nfor s in scores:\n    if s >= cutline:\n        passed.append(s)\navg = sum(scores) // len(scores)\nprint(f"📋 {class_name} 점수 리포트")\nprint(f"평균: {avg}점 · 최고: {max(scores)}점")\nprint(f"⭐ {cutline}점 이상 합격({len(passed)}명): {passed}")',
      remixSlots: [
        {
          line: 1,
          label: '우리 반 이름',
          options: ['4학년 별빛반', '6학년 우주반', '코딩 탐험반'],
        },
        {
          line: 2,
          label: '합격 기준 점수',
          options: ['70', '85', '90'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '📋 우리 반 점수 리포트 생성기',
      },
    },
  },
];
