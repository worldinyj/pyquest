import type { Lesson } from '@/lib/schema';

export const week30Lessons: Lesson[] = [
  {
    id: 'd204',
    day: 204,
    chapter: 7,
    week: 30,
    type: 'learn',
    title: '재료 몇 개든 다 받아! *args 맛보기',
    goal: '*nums 가변 인자를 사용해 개수가 다른 숫자들을 모두 더하는 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '매개변수 앞에 별표(`*`)를 붙여 `def add_all(*nums):`처럼 쓰면 숫자를 2개 넣든 5개 넣든 모두 튜플로 모아 받아요! 개수가 정해지지 않은 재료를 받을 때 아주 편리하답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎒',
          body: '물건이 2개든 10개든 쏙 다 들어가는 마법 확장 가방이에요!',
        },
        {
          kind: 'tip',
          body: '함수 안에서 nums는 튜플이므로 sum(nums), len(nums)를 바로 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def add_all(*nums):\n    return sum(nums)\n\nprint(add_all(1, 2, 3))\nprint(add_all(10, 20, 30, 40))',
      expectedOutput: '6\n100',
      notes: [
        { line: 1, text: '*nums가 전달된 숫자를 모두 묶어 튜플로 받아요.' },
      ],
    },
    practice: {
      instruction:
        '숫자를 몇 개 넣든 그중 가장 큰 값을 돌려주는 find_max(*nums) 함수를 완성해 보세요.',
      starterCode:
        'def find_max(____):\n    return max(nums)\n\nprint(find_max(5, 12, 8))\nprint(find_max(3, 99, 41, 27))',
      missions: [
        { id: 'm1', label: '가변 인자 *nums 정의하기' },
        { id: 'm2', label: '12와 99 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert find_max(5, 12, 8) == 12 and find_max(3, 99, 41, 27) == 99',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '12\n99',
          trim: true,
        },
      ],
      hints: [
        '매개변수 nums 앞에 별표 *를 붙이면 여러 개를 다 받아요.',
        '1번째 줄 빈칸에 *nums를 넣어 주세요.',
        '실행해서 12와 99가 나오는지 확인해요.',
      ],
      solution:
        'def find_max(*nums):\n    return max(nums)\n\nprint(find_max(5, 12, 8))\nprint(find_max(3, 99, 41, 27))',
    },
  },
  {
    id: 'd205',
    day: 205,
    chapter: 7,
    week: 30,
    type: 'learn',
    title: '딕셔너리를 다루는 함수',
    goal: '딕셔너리와 키를 받아 안전하게 값을 조회해 돌려주는 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수에 딕셔너리를 넘기면 메뉴판 가격 찾기나 단어장 검색을 깔끔하게 만들 수 있어요! `get(키, 기본값)`을 함께 쓰면 없는 메뉴를 물어도 오류가 나지 않는답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📖',
          body: '사전을 들고 기다리다가 단어를 물어보면 뜻을 딱 찾아 읽어 주는 도우미예요!',
        },
        {
          kind: 'tip',
          body: '없는 키를 찾을 때 0이나 "없는 메뉴"를 기본값으로 돌려주면 안전해요.',
        },
      ],
    },
    example: {
      code: 'menu = {"김밥": 3000, "라면": 4000}\ndef get_price(board, item):\n    return board.get(item, 0)\n\nprint(get_price(menu, "라면"), get_price(menu, "피자"))',
      expectedOutput: '4000 0',
      notes: [
        { line: 3, text: '없는 메뉴 "피자"를 물어도 0을 안전하게 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '딕셔너리 book에서 단어 word를 찾고, 없으면 "모르는 단어"를 돌려주는 lookup(book, word) 함수를 완성해 보세요.',
      starterCode:
        'words = {"sun": "태양", "moon": "달"}\ndef lookup(book, word):\n    return book.get(____, ____)\n\nprint(lookup(words, "sun"))\nprint(lookup(words, "star"))',
      missions: [
        { id: 'm1', label: 'book.get(word, "모르는 단어") 반환하기' },
        { id: 'm2', label: '태양과 모르는 단어 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert lookup(words, "sun") == "태양" and lookup(words, "star") == "모르는 단어"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '태양\n모르는 단어',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸은 찾을 키 word예요.',
        '두 번째 빈칸은 없을 때 돌려줄 "모르는 단어"예요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'words = {"sun": "태양", "moon": "달"}\ndef lookup(book, word):\n    return book.get(word, "모르는 단어")\n\nprint(lookup(words, "sun"))\nprint(lookup(words, "star"))',
    },
  },
  {
    id: 'd206',
    day: 206,
    chapter: 7,
    week: 30,
    type: 'learn',
    title: '한 줄 꼬마 함수: lambda 맛보기',
    goal: 'lambda로 간단한 한 줄 함수를 만들고 sorted의 정렬 기준으로 활용할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '아주 짧은 한 줄짜리 함수가 잠깐 필요할 때는 `lambda x: x * 2`처럼 **꼬마 함수(람다)**를 쓸 수 있어요! 특히 `sorted(리스트, key=lambda ...)`로 정렬 기준을 정할 때 반짝반짝 빛난답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⚡',
          body: '정식 도구함(def)을 꺼낼 필요 없이 포스트잇에 쓱 적어 바로 쓰는 미니 메모 함수예요!',
        },
        {
          kind: 'tip',
          body: '긴 코드는 def가 훨씬 읽기 좋아요. lambda는 정렬 기준처럼 한 줄일 때만 가볍게 써요.',
        },
      ],
    },
    example: {
      code: 'kids = [("파이", 85), ("별이", 98), ("코코", 90)]\ntop = sorted(kids, key=lambda item: item[1], reverse=True)\nprint(top[0][0])',
      expectedOutput: '별이',
      notes: [
        { line: 2, text: '튜플의 1번 칸(점수)을 기준으로 높은 순 정렬해요.' },
      ],
    },
    practice: {
      instruction:
        'words 리스트를 글자 수(len)가 짧은 순서대로 정렬해 출력해 보세요.',
      starterCode:
        'words = ["파이썬", "별", "탐험대장", "코딩"]\nordered = sorted(words, key=lambda w: ____)\nprint(ordered)',
      missions: [
        { id: 'm1', label: 'lambda w: len(w) 정렬 기준 쓰기' },
        { id: 'm2', label: "['별', '코딩', '파이썬', '탐험대장'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'lambda\\s+w\\s*:\\s*len\\s*\\(\\s*w\\s*\\)',
          message: 'lambda w: len(w) 로 글자 수를 기준으로 정렬해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['별', '코딩', '파이썬', '탐험대장']",
          trim: true,
        },
      ],
      hints: [
        '단어 w의 글자 수는 len(w)로 구해요.',
        '2번째 줄 빈칸에 len(w)를 넣어 주세요.',
        '실행해서 짧은 단어부터 정렬되는지 확인해요.',
      ],
      solution:
        'words = ["파이썬", "별", "탐험대장", "코딩"]\nordered = sorted(words, key=lambda w: len(w))\nprint(ordered)',
    },
  },
  {
    id: 'd207',
    day: 207,
    chapter: 7,
    week: 30,
    type: 'learn',
    title: '함수 디버깅: return 빼먹기 고치기',
    goal: 'return이 없어서 None이 나오는 버그를 찾아 올바른 return 문으로 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수에서 `return`을 깜빡하면 파이썬은 자동으로 **`None`(아무것도 없음)**을 돌려줘요! 결과를 더하려다 오류가 나거나 `None`이 출력되면 `return`이 있는지 가장 먼저 확인하세요.',
        },
        {
          kind: 'analogy',
          emoji: '🕵️',
          body: '심부름을 다녀왔는데 물건을 안 건네줘서 빈손(None)이 된 상황을 찾아 고치는 탐정 놀이예요!',
        },
        {
          kind: 'tip',
          body: 'print(ans) 대신 return ans로 고치면 호출한 곳에서 값을 제대로 받을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def bonus(score):\n    return score + 10\n\nmy_score = bonus(85)\nprint(my_score)',
      expectedOutput: '95',
      notes: [
        { line: 2, text: 'return이 있어야 my_score에 95가 들어가요.' },
      ],
    },
    practice: {
      instruction:
        '아래 함수는 return이 빠져 있어서 None이 출력돼요. return을 써서 30이 출력되도록 고쳐 보세요.',
      starterCode:
        'def multiply(a, b):\n    ans = a * b\n\nresult = multiply(5, 6)\nprint(result)',
      missions: [
        { id: 'm1', label: 'multiply 함수에서 곱셈 결과 return하기' },
        { id: 'm2', label: '30 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert multiply(5, 6) == 30 and multiply(3, 4) == 12',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '30',
          trim: true,
        },
      ],
      hints: [
        'multiply 함수 안에 ans = a * b만 있고 돌려주는 줄이 없어요.',
        '2번째 줄 아래에 들여쓰기 4칸 후 return ans 를 추가해 주세요.',
        '실행해서 None 대신 30이 나오는지 확인해요.',
      ],
      solution:
        'def multiply(a, b):\n    ans = a * b\n    return ans\n\nresult = multiply(5, 6)\nprint(result)',
    },
  },
  {
    id: 'd208',
    day: 208,
    chapter: 7,
    week: 30,
    type: 'learn',
    title: '읽기 좋은 함수 이름과 설명서(독스트링)',
    goal: '역할이 잘 드러나는 동사형 함수 이름과 독스트링으로 깔끔한 함수를 작성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '좋은 함수 이름은 `calc_bmi`, `format_time`처럼 **무슨 일을 하는지** 바로 알 수 있게 지어요! 함수 첫 줄에 따옴표 세 개(`"""설명"""`)를 쓰면 친절한 설명서(독스트링)가 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '버튼에 "버튼1" 대신 "분→초 변환"이라고 적어 두면 한 달 뒤에 봐도 바로 알 수 있어요!',
        },
        {
          kind: 'tip',
          body: 'minutes * 60처럼 계산이 단순해도 함수로 이름을 붙여 두면 코드가 책처럼 읽혀요.',
        },
      ],
    },
    example: {
      code: 'def minutes_to_seconds(m):\n    """분을 초로 바꿉니다."""\n    return m * 60\n\nprint(minutes_to_seconds(3))',
      expectedOutput: '180',
      notes: [
        { line: 2, text: '큰따옴표 3개로 함수 설명서를 적을 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '킬로미터 km를 미터(km * 1000)로 바꿔 주는 km_to_m(km) 함수를 완성해 보세요.',
      starterCode:
        'def km_to_m(km):\n    """킬로미터를 미터로 바꿉니다."""\n    return ____\n\nprint(km_to_m(2))\nprint(km_to_m(5))',
      missions: [
        { id: 'm1', label: 'km * 1000 반환하기' },
        { id: 'm2', label: '2000과 5000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert km_to_m(2) == 2000 and km_to_m(5) == 5000',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '2000\n5000',
          trim: true,
        },
      ],
      hints: [
        '1킬로미터는 1000미터예요.',
        '3번째 줄 빈칸에 km * 1000을 적어 주세요.',
        '실행해서 2000과 5000이 나오는지 확인해요.',
      ],
      solution:
        'def km_to_m(km):\n    """킬로미터를 미터로 바꿉니다."""\n    return km * 1000\n\nprint(km_to_m(2))\nprint(km_to_m(5))',
    },
  },
  {
    id: 'd209',
    day: 209,
    chapter: 7,
    week: 30,
    type: 'review',
    title: '챕터 7 총복습: 미니 계산기 함수',
    goal: '연산 기호와 두 숫자를 받아 알맞은 사칙연산 결과를 return하는 계산기 함수를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 공방(챕터 7)에서 배운 모든 기술을 총동원해요! 두 숫자 `a, b`와 연산 기호 `op`를 받아 덧셈·뺄셈·곱셈 결과를 돌려주는 만능 `calc(a, b, op)` 함수를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🖩',
          body: '숫자 두 개와 기호 버튼을 누르면 딱 맞는 계산 결과를 돌려주는 포켓 계산기예요!',
        },
        {
          kind: 'tip',
          body: 'if op == "+": ... elif op == "-": ... elif op == "*": ... 순서로 분기해 보세요.',
        },
      ],
    },
    example: {
      code: 'def calc(a, b, op="+"):\n    if op == "+": return a + b\n    if op == "-": return a - b\n    return a * b\nprint(calc(6, 4), calc(6, 4, "*"))',
      expectedOutput: '10 24',
      notes: [
        { line: 1, text: 'op를 생략하면 기본값 "+"로 더해요.' },
      ],
    },
    practice: {
      instruction:
        'op가 "+"면 덧셈, "-"면 뺄셈, "*"면 곱셈을 돌려주는 calc(a, b, op) 함수를 완성해 보세요.',
      starterCode:
        'def calc(a, b, op="+"):\n    if op == "+":\n        return a + b\n    elif op == "-":\n        return ____\n    elif op == "*":\n        return ____\n    return 0\n\nprint(calc(9, 4, "+"), calc(9, 4, "-"), calc(9, 4, "*"))',
      missions: [
        { id: 'm1', label: '뺄셈과 곱셈 return 완성하기' },
        { id: 'm2', label: '13 5 36 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert calc(9, 4, "+") == 13 and calc(9, 4, "-") == 5 and calc(9, 4, "*") == 36',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '13 5 36',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸에는 뺄셈 a - b를 넣어요.',
        '두 번째 빈칸에는 곱셈 a * b를 넣어요.',
        '두 빈칸을 채우고 실행해 13 5 36이 나오는지 확인해요.',
      ],
      solution:
        'def calc(a, b, op="+"):\n    if op == "+":\n        return a + b\n    elif op == "-":\n        return a - b\n    elif op == "*":\n        return a * b\n    return 0\n\nprint(calc(9, 4, "+"), calc(9, 4, "-"), calc(9, 4, "*"))',
    },
  },
  {
    id: 'd210',
    day: 210,
    chapter: 7,
    week: 30,
    type: 'project',
    title: '챕터 7 보스: 나만의 만능 단위 변환기',
    goal: '길이·온도·시간 변환 함수 3개를 조합해 만능 단위 변환기 프로그램을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 공방의 **챕터 7 보스 프로젝트**예요! 킬로미터→미터, 섭씨→화씨 온도, 분→시간/분 변환 함수를 한곳에 모아 나만의 **만능 단위 변환기**를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⚙️',
          body: '스위스 만능 칼처럼 상황에 맞는 변환 도구 함수를 쏙쏙 꺼내 쓰는 공방 마스터 작품이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 거리, 온도, 시간 값 중 한 곳만 바꿔 실행해도 보스 클리어 + 챕터 7 배지를 받아요!',
        },
      ],
    },
    example: {
      code: 'km_val = 3\ncelsius = 25\ntotal_min = 135\n\ndef km_to_m(km):\n    return km * 1000\n\ndef c_to_f(c):\n    return round(c * 9 / 5 + 32, 1)\n\ndef split_time(m):\n    return m // 60, m % 60\n\nh, m = split_time(total_min)\nprint("⚙️ 파이 공방 만능 단위 변환기")\nprint(f"📏 거리: {km_val}km = {km_to_m(km_val)}m")\nprint(f"🌡️ 온도: {celsius}°C = {c_to_f(celsius)}°F")\nprint(f"⏰ 시간: {total_min}분 = {h}시간 {m}분")',
      expectedOutput:
        '⚙️ 파이 공방 만능 단위 변환기\n📏 거리: 3km = 3000m\n🌡️ 온도: 25°C = 77.0°F\n⏰ 시간: 135분 = 2시간 15분',
      notes: [
        { line: 5, text: '각 단위 변환을 역할별 함수 3개로 깔끔하게 나눴어요.' },
        { line: 14, text: 'split_time 함수가 시간과 분을 한꺼번에 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '거리(km), 온도(°C), 시간(분)을 내 마음대로 바꿔 만능 단위 변환기를 완성해 보세요!',
      starterCode:
        'km_val = 3\ncelsius = 25\ntotal_min = 135\n\ndef km_to_m(km):\n    return km * 1000\n\ndef c_to_f(c):\n    return round(c * 9 / 5 + 32, 1)\n\ndef split_time(m):\n    return m // 60, m % 60\n\nh, m = split_time(total_min)\nprint("⚙️ 파이 공방 만능 단위 변환기")\nprint(f"📏 거리: {km_val}km = {km_to_m(km_val)}m")\nprint(f"🌡️ 온도: {celsius}°C = {c_to_f(celsius)}°F")\nprint(f"⏰ 시간: {total_min}분 = {h}시간 {m}분")',
      missions: [
        { id: 'm1', label: '만능 단위 변환기 오류 없이 실행하기' },
        { id: 'm2', label: '거리·온도·시간 중 1곳 이상 나만의 값으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 km_val을 5나 10으로 바꿔 보세요.',
        '2번째 줄 celsius를 0이나 30으로 바꾸면 화씨 온도가 바로 계산돼요.',
        '한 곳 이상 바꾸고 실행하면 챕터 7 보스 클리어예요!',
      ],
      solution:
        'km_val = 5\ncelsius = 30\ntotal_min = 190\n\ndef km_to_m(km):\n    return km * 1000\n\ndef c_to_f(c):\n    return round(c * 9 / 5 + 32, 1)\n\ndef split_time(m):\n    return m // 60, m % 60\n\nh, m = split_time(total_min)\nprint("⚙️ 파이 공방 만능 단위 변환기")\nprint(f"📏 거리: {km_val}km = {km_to_m(km_val)}m")\nprint(f"🌡️ 온도: {celsius}°C = {c_to_f(celsius)}°F")\nprint(f"⏰ 시간: {total_min}분 = {h}시간 {m}분")',
    },
    project: {
      level: 'create',
      isBoss: true,
      baseCode:
        'km_val = 3\ncelsius = 25\ntotal_min = 135\n\ndef km_to_m(km):\n    return km * 1000\n\ndef c_to_f(c):\n    return round(c * 9 / 5 + 32, 1)\n\ndef split_time(m):\n    return m // 60, m % 60\n\nh, m = split_time(total_min)\nprint("⚙️ 파이 공방 만능 단위 변환기")\nprint(f"📏 거리: {km_val}km = {km_to_m(km_val)}m")\nprint(f"🌡️ 온도: {celsius}°C = {c_to_f(celsius)}°F")\nprint(f"⏰ 시간: {total_min}분 = {h}시간 {m}분")',
      remixSlots: [
        {
          line: 1,
          label: '거리 (km)',
          options: ['5', '10', '42'],
        },
        {
          line: 2,
          label: '섭씨 온도 (°C)',
          options: ['0', '20', '30'],
        },
        {
          line: 3,
          label: '시간 (분)',
          options: ['90', '190', '250'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '만능 단위 변환기',
      },
    },
    reward: {
      badgeId: 'chapter-7',
      chestTier: 'chapter',
    },
  },
];
