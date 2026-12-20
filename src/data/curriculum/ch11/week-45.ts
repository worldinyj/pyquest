import type { Lesson } from '@/lib/schema';

export const week45Lessons: Lesson[] = [
  {
    id: 'd309',
    day: 309,
    chapter: 11,
    week: 45,
    type: 'learn',
    title: '디버깅 ①: 문법·들여쓰기 오류 잡기',
    goal: '빠진 콜론(:)과 어긋난 들여쓰기(SyntaxError, IndentationError)를 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서 가장 자주 만나는 **문법 오류(`SyntaxError`)**는 `if`, `for`, `def`, `class` 끝의 콜론(`:`)이나 괄호를 빠뜨렸을 때 생겨요! 오류 메시지의 줄 번호를 보면 범인을 바로 잡을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🕵️',
          body: '오류 메시지가 "3번째 줄을 확인해 봐!"라고 알려 주는 힌트 쪽지를 따라가는 탐정 놀이예요!',
        },
        {
          kind: 'tip',
          body: '콜론(:)을 적은 다음 줄은 항상 스페이스 4칸 들여쓰기로 줄을 맞춰 주세요.',
        },
      ],
    },
    example: {
      code: 'score = 95\nif score >= 90:\n    print("합격!")',
      expectedOutput: '합격!',
      notes: [
        { line: 2, text: 'if 조건 끝에 콜론(:)을 꼭 붙여야 해요.' },
        { line: 3, text: '안쪽 코드는 4칸 들여쓰기해요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드에는 콜론(:)이 빠진 문법 오류가 있어요. 바르게 고쳐 "짝수!"가 출력되게 해 보세요.',
      starterCode: 'n = 8\nif n % 2 == 0\n    print("짝수!")',
      missions: [
        { id: 'm1', label: 'if 문 끝에 콜론(:) 붙이기' },
        { id: 'm2', label: '짝수! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+n\\s*%\\s*2\\s*==\\s*0\\s*:',
          message: 'if n % 2 == 0 끝에 콜론(:)을 붙여 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '짝수!',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄 if 조건 맨 끝을 살펴보세요.',
        'if n % 2 == 0: 처럼 콜론(:)을 붙여 주세요.',
        '실행해서 짝수!가 나오는지 확인해요!',
      ],
      solution: 'n = 8\nif n % 2 == 0:\n    print("짝수!")',
    },
  },
  {
    id: 'd310',
    day: 310,
    chapter: 11,
    week: 45,
    type: 'learn',
    title: '디버깅 ②: NameError와 TypeError 잡기',
    goal: '변수 이름 오타(NameError)와 문자열+숫자 덧셈(TypeError) 오류를 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`NameError`는 변수 이름 철자를 틀렸을 때, `TypeError`는 `"점수: " + 100`처럼 글자와 숫자를 바로 더할 때 생겨요! 변수 이름을 확인하고 `f-문자열`이나 `str()`을 쓰면 깔끔하게 해결된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '없는 친구 이름을 부른 게 NameError, 사과(글자)와 숫자 블록을 억지로 붙이려 한 게 TypeError예요!',
        },
        {
          kind: 'tip',
          body: 'f"{name}: {score}점"을 쓰면 숫자를 자동으로 글자로 바꿔 줘서 TypeError가 안 나요.',
        },
      ],
    },
    example: {
      code: 'coins = 50\nprint("보유 코인: " + str(coins))',
      expectedOutput: '보유 코인: 50',
      notes: [
        { line: 2, text: '숫자 coins를 str(coins)로 바꿔야 문자열과 더할 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 TypeError가 나요. str() 또는 f-문자열로 고쳐 "레벨: 10"이 출력되게 해 보세요.',
      starterCode: 'level = 10\nprint("레벨: " + level)',
      missions: [
        { id: 'm1', label: 'TypeError 없이 문자열과 숫자 조합하기' },
        { id: 'm2', label: '레벨: 10 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'str\\s*\\(\\s*level\\s*\\)|f["\']레벨:\\s*\\{level\\}["\']',
          message: 'str(level) 또는 f"레벨: {level}"로 고쳐 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '레벨: 10',
          trim: true,
        },
      ],
      hints: [
        '"레벨: "은 문자열이고 level은 숫자라서 +로 바로 못 더해요.',
        'print("레벨: " + str(level)) 또는 print(f"레벨: {level}")로 고쳐 주세요.',
        '실행해서 레벨: 10을 확인해요!',
      ],
      solution: 'level = 10\nprint("레벨: " + str(level))',
    },
  },
  {
    id: 'd311',
    day: 311,
    chapter: 11,
    week: 45,
    type: 'learn',
    title: '디버깅 ③: IndexError와 KeyError 방어하기',
    goal: '리스트 마지막 인덱스(len - 1)와 딕셔너리 get()으로 범위를 벗어나는 오류를 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트 길이가 3이면 인덱스는 `0, 1, 2`뿐이라 `items[3]`은 `IndexError`가 나요! 딕셔너리에 없는 키를 찾을 때 나는 `KeyError`는 `get(키, 기본값)`으로 안전하게 방어할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🚪',
          body: '3층 건물에서 4층 버튼을 누르면 IndexError, 없는 방 번호를 두드리면 KeyError가 나는 거예요!',
        },
        {
          kind: 'tip',
          body: '리스트 마지막 항목은 언제나 items[-1]을 쓰면 길이를 착각할 일이 없어요.',
        },
      ],
    },
    example: {
      code: 'items = ["검", "방패", "물약"]\ninfo = {"파이": 100}\nprint(items[-1], info.get("별이", 0))',
      expectedOutput: '물약 0',
      notes: [
        { line: 3, text: 'items[-1]과 get()으로 두 오류를 모두 예방했어요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 IndexError가 나요. 마지막 원소 "별"이 출력되도록 인덱스를 고쳐 보세요.',
      starterCode: 'stars = ["해", "달", "별"]\nprint(stars[3])',
      missions: [
        { id: 'm1', label: '올바른 마지막 인덱스(2 또는 -1) 사용하기' },
        { id: 'm2', label: '별 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'stars\\[(2|-1)\\]',
          message: 'stars[2] 또는 stars[-1]로 마지막 원소를 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별',
          trim: true,
        },
      ],
      hints: [
        '원소가 3개면 번호는 0, 1, 2까지예요.',
        'stars[3]을 stars[2] 또는 stars[-1]로 고쳐 주세요.',
        '실행해서 별이 나오는지 확인해요!',
      ],
      solution: 'stars = ["해", "달", "별"]\nprint(stars[-1])',
    },
  },
  {
    id: 'd312',
    day: 312,
    chapter: 11,
    week: 45,
    type: 'learn',
    title: '디버깅 ④: 오류 없이 답이 틀린 논리 버그',
    goal: '실행은 되지만 결과가 틀린 논리 오류(부등호·초깃값 실수)를 찾아 바르게 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '빨간 오류 메시지 없이 멀쩡히 실행되는데 답이 틀린 것을 **논리 버그**라고 해요! `>`를 `<`로 거꾸로 쓰거나 반복문 범위를 하나 덜 돌린 경우가 많으니 값을 하나씩 따라가며 찾아요.',
        },
        {
          kind: 'analogy',
          emoji: '🧭',
          body: '자동차는 잘 굴러가는데 내비게이션 방향을 반대로 입력해 엉뚱한 곳에 도착한 상황이에요!',
        },
        {
          kind: 'tip',
          body: '논리 버그가 의심될 땐 중간 변수 값을 print()로 찍어 보면 어느 줄에서 틀어졌는지 바로 보여요.',
        },
      ],
    },
    example: {
      code: 'def find_min(nums):\n    low = nums[0]\n    for n in nums:\n        if n < low: low = n\n    return low',
      expectedOutput: '',
      notes: [
        { line: 4, text: '최솟값은 n < low 일 때 갱신해야 해요.' },
      ],
    },
    practice: {
      instruction:
        '아래 함수는 최댓값을 찾아야 하는데 부등호가 거꾸로 되어 최솟값이 나와요. 올바른 최댓값 95가 나오도록 고쳐 보세요.',
      starterCode:
        'def find_max(nums):\n    best = nums[0]\n    for n in nums:\n        if n < best:\n            best = n\n    return best\n\nprint(find_max([40, 95, 20, 70]))',
      missions: [
        { id: 'm1', label: '부등호를 n > best 로 고치기' },
        { id: 'm2', label: '95 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert find_max([40, 95, 20, 70]) == 95 and find_max([3, 1, 9]) == 9',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '95',
          trim: true,
        },
      ],
      hints: [
        '4번째 줄 if n < best: 는 더 작은 수를 고르고 있어요.',
        '최댓값을 찾으려면 if n > best: 로 바꿔야 해요.',
        '고친 뒤 실행해서 95가 나오는지 확인해요!',
      ],
      solution:
        'def find_max(nums):\n    best = nums[0]\n    for n in nums:\n        if n > best:\n            best = n\n    return best\n\nprint(find_max([40, 95, 20, 70]))',
    },
  },
  {
    id: 'd313',
    day: 313,
    chapter: 11,
    week: 45,
    type: 'learn',
    title: '스스로 검사하는 코드: assert 테스트 입문',
    goal: 'assert 문으로 함수가 경계값과 정상값에서 기대한 결과를 돌려주는지 자동 검사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '프로 개발자는 코드를 고칠 때마다 버그가 안 생겼는지 `assert 조건`으로 자동 검사를 돌려요! 조건이 참이면 조용히 통과하고, 거짓이면 즉시 `AssertionError`로 알려 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '✅',
          body: '장난감 공장에서 출고 전에 모든 버튼이 잘 눌리는지 자동으로 눌러 보는 품질 검사 로봇이에요!',
        },
        {
          kind: 'tip',
          body: 'assert add(2, 3) == 5 처럼 대표 예시 2~3개를 적어 두면 수정할 때마다 안심할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def double(x): return x * 2\nassert double(0) == 0\nassert double(5) == 10\nprint("모든 테스트 통과!")',
      expectedOutput: '모든 테스트 통과!',
      notes: [
        { line: 2, text: '0과 5를 자동으로 넣어 맞는지 검증해요.' },
      ],
    },
    practice: {
      instruction:
        'is_adult(age)가 20 이상일 때만 True가 되도록 고쳐서 아래 3개의 assert 테스트를 모두 통과시켜 보세요.',
      starterCode:
        'def is_adult(age):\n    return age > 20\n\nassert is_adult(20) is True\nassert is_adult(25) is True\nassert is_adult(12) is False\nprint("테스트 통과!")',
      missions: [
        { id: 'm1', label: 'age >= 20으로 경계값 버그 고치기' },
        { id: 'm2', label: '테스트 통과! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert is_adult(20) is True and is_adult(19) is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '테스트 통과!',
          trim: true,
        },
      ],
      hints: [
        'assert is_adult(20) is True 에서 실패하고 있어요.',
        '20살도 포함하려면 age > 20 대신 age >= 20으로 고쳐 주세요.',
        '실행해서 테스트 통과!가 나오는지 확인해요!',
      ],
      solution:
        'def is_adult(age):\n    return age >= 20\n\nassert is_adult(20) is True\nassert is_adult(25) is True\nassert is_adult(12) is False\nprint("테스트 통과!")',
    },
  },
  {
    id: 'd314',
    day: 314,
    chapter: 11,
    week: 45,
    type: 'review',
    title: '45주차 복습: 숨은 버그 2개 잡기',
    goal: '빈 리스트 처리와 return 누락 버그 2개를 모두 고쳐 assert 테스트를 통과시킬 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '45주차에 배운 디버깅과 `assert` 테스트를 복습해요! 아래 평균 함수에 숨은 버그 2개(빈 리스트 0 반환 + `return` 누락)를 모두 찾아 고쳐 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🐞',
          body: '숨은그림찾기처럼 코드 안에 숨어 있는 버그 2마리를 assert 탐지기로 잡아내는 훈련이에요!',
        },
        {
          kind: 'tip',
          body: 'len(nums) == 0 일 때 0을 먼저 return하고, 마지막에도 평균을 꼭 return해 주세요.',
        },
      ],
    },
    example: {
      code: 'def safe_avg(nums):\n    if not nums: return 0\n    return sum(nums) // len(nums)\nassert safe_avg([]) == 0 and safe_avg([80, 100]) == 90\nprint("버그 0개!")',
      expectedOutput: '버그 0개!',
      notes: [
        { line: 2, text: '빈 리스트 안전장치와 return을 모두 챙겼어요.' },
      ],
    },
    practice: {
      instruction:
        'safe_avg 함수의 빈 리스트 처리와 return 누락을 고쳐 모든 assert를 통과시키고 "디버깅 성공!"을 출력해 보세요.',
      starterCode:
        'def safe_avg(nums):\n    if len(nums) == 0:\n        return 0\n    avg = sum(nums) // len(nums)\n\nassert safe_avg([]) == 0\nassert safe_avg([70, 90, 80]) == 80\nprint("디버깅 성공!")',
      missions: [
        { id: 'm1', label: 'avg 값을 return하도록 고치기' },
        { id: 'm2', label: '디버깅 성공! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert safe_avg([]) == 0 and safe_avg([70, 90, 80]) == 80',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '디버깅 성공!',
          trim: true,
        },
      ],
      hints: [
        '4번째 줄에서 avg를 계산만 하고 돌려주지 않았어요.',
        '4번째 줄 아래에 들여쓰기 4칸 후 return avg 를 추가해 주세요.',
        '실행해서 디버깅 성공!을 확인해요!',
      ],
      solution:
        'def safe_avg(nums):\n    if len(nums) == 0:\n        return 0\n    avg = sum(nums) // len(nums)\n    return avg\n\nassert safe_avg([]) == 0\nassert safe_avg([70, 90, 80]) == 80\nprint("디버깅 성공!")',
    },
  },
  {
    id: 'd315',
    day: 315,
    chapter: 11,
    week: 45,
    type: 'project',
    title: '놀이: 파이 버그 헌터 진단기',
    goal: 'assert 테스트 모음으로 여러 도우미 함수의 정상 동작을 자동 검증하는 진단 리포트를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '45주차 놀이 데이예요! 내가 만든 핵심 함수들을 자동으로 검사해 몇 개가 통과했는지 보여 주는 **버그 헌터 진단기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🩺',
          body: '병원 건강검진처럼 내 파이썬 함수들이 건강한지 항목별로 자동 체크해 주는 코드 청진기예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 검사관 이름이나 테스트할 숫자 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'hunter = "파이"\ntest_num = 12\n\ndef is_even(n): return n % 2 == 0\ndef clamp(v, lo, hi): return max(lo, min(hi, v))\ndef safe_div(a, b): return 0 if b == 0 else a // b\n\nchecks = [\n    ("짝수 판별", is_even(test_num) == (test_num % 2 == 0)),\n    ("범위 고정", clamp(150, 0, 100) == 100),\n    ("0 나눗셈 방어", safe_div(10, 0) == 0),\n]\npassed = sum(1 for _, ok in checks if ok)\nprint(f"🔍 버그 헌터 [{hunter}] 진단 결과: {passed}/{len(checks)} 통과!")\nfor label, ok in checks:\n    print(f"  {\'✅\' if ok else \'❌\'} {label}")',
      expectedOutput:
        '🔍 버그 헌터 [파이] 진단 결과: 3/3 통과!\n  ✅ 짝수 판별\n  ✅ 범위 고정\n  ✅ 0 나눗셈 방어',
      notes: [
        { line: 8, text: '각 테스트 이름과 통과 여부(True/False)를 목록으로 모았어요.' },
      ],
    },
    practice: {
      instruction:
        '버그 헌터 이름이나 테스트 숫자를 바꿔 진단 리포트를 실행해 보세요.',
      starterCode:
        'hunter = "파이"\ntest_num = 12\n\ndef is_even(n): return n % 2 == 0\ndef clamp(v, lo, hi): return max(lo, min(hi, v))\ndef safe_div(a, b): return 0 if b == 0 else a // b\n\nchecks = [\n    ("짝수 판별", is_even(test_num) == (test_num % 2 == 0)),\n    ("범위 고정", clamp(150, 0, 100) == 100),\n    ("0 나눗셈 방어", safe_div(10, 0) == 0),\n]\npassed = sum(1 for _, ok in checks if ok)\nprint(f"🔍 버그 헌터 [{hunter}] 진단 결과: {passed}/{len(checks)} 통과!")\nfor label, ok in checks:\n    print(f"  {\'✅\' if ok else \'❌\'} {label}")',
      missions: [
        { id: 'm1', label: '버그 헌터 진단기 오류 없이 실행하기' },
        { id: 'm2', label: '검사관 이름이나 테스트 숫자를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 hunter를 내 이름으로 바꿔 보세요.',
        '2번째 줄 test_num을 7이나 24로 바꿔 보아도 좋아요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'hunter = "지민"\ntest_num = 24\n\ndef is_even(n): return n % 2 == 0\ndef clamp(v, lo, hi): return max(lo, min(hi, v))\ndef safe_div(a, b): return 0 if b == 0 else a // b\n\nchecks = [\n    ("짝수 판별", is_even(test_num) == (test_num % 2 == 0)),\n    ("범위 고정", clamp(150, 0, 100) == 100),\n    ("0 나눗셈 방어", safe_div(10, 0) == 0),\n]\npassed = sum(1 for _, ok in checks if ok)\nprint(f"🔍 버그 헌터 [{hunter}] 진단 결과: {passed}/{len(checks)} 통과!")\nfor label, ok in checks:\n    print(f"  {\'✅\' if ok else \'❌\'} {label}")',
    },
    project: {
      level: 'extend',
      baseCode:
        'hunter = "파이"\ntest_num = 12\n\ndef is_even(n): return n % 2 == 0\ndef clamp(v, lo, hi): return max(lo, min(hi, v))\ndef safe_div(a, b): return 0 if b == 0 else a // b\n\nchecks = [\n    ("짝수 판별", is_even(test_num) == (test_num % 2 == 0)),\n    ("범위 고정", clamp(150, 0, 100) == 100),\n    ("0 나눗셈 방어", safe_div(10, 0) == 0),\n]\npassed = sum(1 for _, ok in checks if ok)\nprint(f"🔍 버그 헌터 [{hunter}] 진단 결과: {passed}/{len(checks)} 통과!")\nfor label, ok in checks:\n    print(f"  {\'✅\' if ok else \'❌\'} {label}")',
      remixSlots: [
        {
          line: 1,
          label: '버그 헌터 이름',
          options: ['지민', '루나', '코코'],
        },
        {
          line: 2,
          label: '테스트 숫자',
          options: ['7', '24', '99'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '버그 헌터 진단기',
      },
    },
  },
];
