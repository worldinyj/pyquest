import type { Lesson } from '@/lib/schema';

export const week51Lessons: Lesson[] = [
  {
    id: 'd351',
    day: 351,
    chapter: 12,
    week: 51,
    type: 'learn',
    title: '알고리즘 ①: 반씩 쪼개 찾는 이진 탐색',
    goal: '정렬된 리스트에서 가운데 값과 비교하며 절반씩 범위를 좁히는 이진 탐색을 구현할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '다섯 번째 종합 프로젝트는 **알고리즘 챌린지**예요! 순서대로 정렬된 리스트에서 가운데 값을 확인해 탐색 범위를 매번 절반으로 줄이는 **이진 탐색**은 100만 개 데이터도 20번 만에 찾아낸답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📖',
          body: '두꺼운 국어사전을 찾을 때 첫 장부터 넘기지 않고 딱 절반을 펼쳐 앞뒤를 고르는 업다운 놀이와 같아요!',
        },
        {
          kind: 'tip',
          body: '가운데 위치는 mid = (lo + hi) // 2로 구해요.',
        },
      ],
    },
    example: {
      code: 'nums, lo, hi = [10, 20, 30, 40, 50, 60, 70], 0, 6\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == 50: print("위치:", mid); break\n    lo, hi = (mid + 1, hi) if nums[mid] < 50 else (lo, mid - 1)',
      expectedOutput: '위치: 4',
      notes: [
        { line: 3, text: 'lo와 hi의 정중앙 인덱스를 계산해요.' },
      ],
    },
    practice: {
      instruction:
        '정렬된 리스트 nums에서 숫자 42의 인덱스를 이진 탐색으로 찾아 출력해 보세요.',
      starterCode:
        'def bsearch(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // ____\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nnums = [5, 12, 23, 31, 42, 58, 77]\nprint("42의 위치:", bsearch(nums, 42))',
      missions: [
        { id: 'm1', label: '(lo + hi) // 2로 중앙 인덱스 계산하기' },
        { id: 'm2', label: '42의 위치: 4 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert bsearch(nums, 42) == 4 and bsearch(nums, 5) == 0 and bsearch(nums, 99) == -1',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '42의 위치: 4',
          trim: true,
        },
      ],
      hints: [
        '범위의 가운데를 구하려면 2로 나눈 몫을 써요.',
        '4번째 줄 빈칸에 2를 넣어 주세요.',
        '실행해서 "42의 위치: 4"가 나오는지 확인해요!',
      ],
      solution:
        'def bsearch(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nnums = [5, 12, 23, 31, 42, 58, 77]\nprint("42의 위치:", bsearch(nums, 42))',
    },
  },
  {
    id: 'd352',
    day: 352,
    chapter: 12,
    week: 51,
    type: 'learn',
    title: '알고리즘 ②: 이웃과 자리 바꾸는 버블 정렬',
    goal: '이웃한 두 수를 비교해 큰 수를 뒤로 밀어 올리는 버블 정렬 원리를 직접 구현할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬의 `sort()` 안에서는 어떤 일이 벌어질까요? 이웃한 두 숫자 중 왼쪽이 더 크면 자리를 맞바꾸며 큰 숫자를 끝으로 보글보글 밀어 올리는 **버블 정렬**을 직접 짜 보며 정렬의 원리를 이해해 봐요!',
        },
        {
          kind: 'analogy',
          emoji: '🫧',
          body: '키 순서로 줄 설 때 바로 옆 친구와 키를 재 보고 큰 사람이 뒤로 한 칸씩 이동하는 거예요!',
        },
        {
          kind: 'tip',
          body: '파이썬에서는 a[j], a[j+1] = a[j+1], a[j] 한 줄로 두 자리를 깔끔하게 맞바꿔요.',
        },
      ],
    },
    example: {
      code: 'a = [4, 2, 5, 1, 3]\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j + 1]: a[j], a[j + 1] = a[j + 1], a[j]\nprint(a)',
      expectedOutput: '[1, 2, 3, 4, 5]',
      notes: [
        { line: 4, text: '왼쪽 값이 더 크면 이웃한 두 원소의 자리를 맞바꿔요.' },
      ],
    },
    practice: {
      instruction:
        '버블 정렬 함수 bubble_sort를 완성해 [35, 10, 42, 18, 27]을 오름차순으로 정렬해 출력해 보세요.',
      starterCode:
        'def bubble_sort(arr):\n    a = list(arr)\n    for i in range(len(a)):\n        for j in range(len(a) - 1 - i):\n            if a[j] ____ a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n    return a\n\nprint(bubble_sort([35, 10, 42, 18, 27]))',
      missions: [
        { id: 'm1', label: 'a[j] > a[j + 1] 조건으로 자리 바꾸기' },
        { id: 'm2', label: '[10, 18, 27, 35, 42] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert bubble_sort([3, 1, 2]) == [1, 2, 3]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[10, 18, 27, 35, 42]',
          trim: true,
        },
      ],
      hints: [
        '오름차순 정렬은 왼쪽 값이 오른쪽 값보다 클 때(>) 자리를 바꿔요.',
        '5번째 줄 빈칸에 > 를 넣어 주세요.',
        '실행해서 깔끔하게 정렬된 리스트를 확인해요!',
      ],
      solution:
        'def bubble_sort(arr):\n    a = list(arr)\n    for i in range(len(a)):\n        for j in range(len(a) - 1 - i):\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n    return a\n\nprint(bubble_sort([35, 10, 42, 18, 27]))',
    },
  },
  {
    id: 'd353',
    day: 353,
    chapter: 12,
    week: 51,
    type: 'learn',
    title: '알고리즘 ③: 자기 자신을 부르는 재귀 함수',
    goal: '종료 조건과 자기 호출을 조합한 재귀 함수로 팩토리얼(n!)을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 안에서 자기 자신을 다시 부르는 기법을 **재귀(Recursion)**라고 해요! `fact(5)`는 `5 × fact(4)`이고 `fact(1)`은 `1`이라는 규칙처럼, 반드시 멈추는 **종료 조건**을 먼저 써 주어야 무한 반복을 막을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🪆',
          body: '러시아 마트료시카 인형을 열면 똑같은 작은 인형이 나오고, 제일 작은 인형에서 멈추는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '재귀 함수의 첫 줄에는 항상 if n <= 1: return 1 같은 종료 조건을 적어요.',
        },
      ],
    },
    example: {
      code: 'def fact(n):\n    if n <= 1: return 1\n    return n * fact(n - 1)\nprint("5! =", fact(5))',
      expectedOutput: '5! = 120',
      notes: [
        { line: 3, text: 'n이 1이 될 때까지 fact(n - 1)을 차곡차곡 곱해요.' },
      ],
    },
    practice: {
      instruction:
        '재귀 함수 fact(n)을 완성해 6!(= 720)을 계산하고 출력해 보세요.',
      starterCode:
        'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(____)\n\nprint("6! =", fact(6))',
      missions: [
        { id: 'm1', label: 'fact(n - 1) 재귀 호출 완성하기' },
        { id: 'm2', label: '6! = 720 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert fact(1) == 1 and fact(4) == 24 and fact(6) == 720',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '6! = 720',
          trim: true,
        },
      ],
      hints: [
        'n보다 1 작은 값으로 자기 자신을 불러야 해요.',
        '4번째 줄 빈칸에 n - 1을 넣어 주세요.',
        '실행해서 "6! = 720"이 나오는지 확인해요!',
      ],
      solution:
        'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint("6! =", fact(6))',
    },
  },
  {
    id: 'd354',
    day: 354,
    chapter: 12,
    week: 51,
    type: 'learn',
    title: '알고리즘 ④: 메모하며 빠르게 푸는 피보나치',
    goal: '딕셔너리 메모이제이션으로 이미 계산한 피보나치 수를 재사용해 빠르게 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '앞의 두 수를 더해 다음 수를 만드는 **피보나치 수열**(`1, 1, 2, 3, 5, 8`)을 그냥 재귀로 풀면 똑같은 계산을 수천 번 반복해요! 계산 결과를 딕셔너리 `memo`에 적어 두는 **메모이제이션**을 쓰면 번개처럼 빨라진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗒️',
          body: '어려운 구구단 문제를 한 번 풀고 노트에 적어 두면, 다음에 또 나올 때 계산 없이 바로 읽는 거예요!',
        },
        {
          kind: 'tip',
          body: 'if n in memo: return memo[n] 한 줄로 중복 계산을 완전히 없앨 수 있어요.',
        },
      ],
    },
    example: {
      code: 'memo = {1: 1, 2: 1}\ndef fib(n):\n    if n not in memo: memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\nprint("10번째:", fib(10))',
      expectedOutput: '10번째: 55',
      notes: [
        { line: 3, text: '노트에 없는 숫자만 새로 계산해서 memo에 기록해요.' },
      ],
    },
    practice: {
      instruction:
        '메모이제이션 피보나치 함수 fib(n)을 완성해 12번째 피보나치 수(144)를 구해 보세요.',
      starterCode:
        'memo = {1: 1, 2: 1}\ndef fib(n):\n    if n not in memo:\n        memo[n] = fib(n - 1) + fib(____)\n    return memo[n]\n\nprint("12번째 피보나치:", fib(12))',
      missions: [
        { id: 'm1', label: 'fib(n - 2)를 더해 피보나치 점화식 완성하기' },
        { id: 'm2', label: '12번째 피보나치: 144 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert fib(10) == 55 and fib(12) == 144',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '12번째 피보나치: 144',
          trim: true,
        },
      ],
      hints: [
        '피보나치 수는 바로 앞 수(n - 1)와 그 앞 수(n - 2)의 합이에요.',
        '4번째 줄 빈칸에 n - 2를 넣어 주세요.',
        '실행해서 144가 순식간에 계산되는지 확인해요!',
      ],
      solution:
        'memo = {1: 1, 2: 1}\ndef fib(n):\n    if n not in memo:\n        memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint("12번째 피보나치:", fib(12))',
    },
  },
  {
    id: 'd355',
    day: 355,
    chapter: 12,
    week: 51,
    type: 'learn',
    title: '알고리즘 ⑤: 스택으로 괄호 짝 검사하기',
    goal: '리스트의 append와 pop을 스택처럼 활용해 수식의 괄호 짝이 맞는지 판별할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '가장 마지막에 넣은 것을 가장 먼저 꺼내는 자료구조를 **스택(Stack)**이라고 해요! 여는 괄호 `(`가 나오면 스택에 쌓고, 닫는 괄호 `)`가 나오면 하나씩 꺼내면 수식의 괄호가 올바른지 정확히 검사할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🥞',
          body: '접시를 위로 차곡차곡 쌓아 두었다가 맨 위 접시부터 꺼내 쓰는 팬케이크 탑과 똑같아요!',
        },
        {
          kind: 'tip',
          body: '닫는 괄호가 나왔는데 스택이 비어 있거나, 끝났을 때 스택에 남은 괄호가 있으면 짝이 틀린 거예요.',
        },
      ],
    },
    example: {
      code: 'st = []\nfor ch in "(())":\n    if ch == "(": st.append(ch)\n    elif st: st.pop()\nprint("짝 맞음:", len(st) == 0)',
      expectedOutput: '짝 맞음: True',
      notes: [
        { line: 4, text: '가장 최근에 연 괄호를 pop()으로 꺼내 짝을 맞춰요.' },
      ],
    },
    practice: {
      instruction:
        '스택으로 괄호 짝을 검사하는 is_valid 함수를 완성해 "(())()"와 "(()" 결과를 출력해 보세요.',
      starterCode:
        'def is_valid(s):\n    stack = []\n    for ch in s:\n        if ch == "(":\n            stack.append(ch)\n        elif ch == ")":\n            if not stack:\n                return False\n            stack.____()\n    return len(stack) == 0\n\nprint(is_valid("(())()"), is_valid("(()"))',
      missions: [
        { id: 'm1', label: 'stack.pop()으로 닫는 괄호 짝 맞추기' },
        { id: 'm2', label: 'True False 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert is_valid("(())()") is True and is_valid("(()") is False and is_valid(")(") is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True False',
          trim: true,
        },
      ],
      hints: [
        '리스트 맨 마지막 원소를 꺼내는 메서드는 pop이에요.',
        '9번째 줄 빈칸에 pop을 넣어 주세요.',
        '실행해서 "True False"가 나오는지 확인해요!',
      ],
      solution:
        'def is_valid(s):\n    stack = []\n    for ch in s:\n        if ch == "(":\n            stack.append(ch)\n        elif ch == ")":\n            if not stack:\n                return False\n            stack.pop()\n    return len(stack) == 0\n\nprint(is_valid("(())()"), is_valid("(()"))',
    },
  },
  {
    id: 'd356',
    day: 356,
    chapter: 12,
    week: 51,
    type: 'review',
    title: '51주차 복습: 정렬 후 이진 탐색 콤보',
    goal: '뒤섞인 리스트를 먼저 정렬한 뒤 이진 탐색으로 목표 숫자를 찾아낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '51주차에 배운 알고리즘 두 개를 연결해 봐요! 뒤죽박죽 섞인 숫자 목록을 먼저 오름차순으로 정렬한 다음, 이진 탐색으로 목표 숫자의 위치를 찾는 황금 콤보를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⚡',
          body: '도서관 책을 먼저 가나다순으로 정리해 두면, 그다음부터는 어떤 책이든 눈 깜짝할 새 찾을 수 있어요!',
        },
        {
          kind: 'tip',
          body: '이진 탐색은 반드시 정렬된 리스트에서만 정확하게 작동한다는 점을 기억해요.',
        },
      ],
    },
    example: {
      code: 'nums, lo, hi = sorted([40, 10, 50, 20, 30]), 0, 4\nwhile lo <= hi:\n    m = (lo + hi) // 2\n    if nums[m] == 30: print("위치:", m); break\n    lo, hi = (m + 1, hi) if nums[m] < 30 else (lo, m - 1)',
      expectedOutput: '위치: 2',
      notes: [
        { line: 1, text: 'sorted()로 먼저 오름차순 정렬했어요.' },
      ],
    },
    practice: {
      instruction:
        'raw 리스트를 먼저 sorted()로 정렬한 뒤 이진 탐색으로 60의 위치(인덱스 3)를 찾아 출력해 보세요.',
      starterCode:
        'raw = [80, 20, 60, 40, 100]\nnums = ____(raw)\nlo, hi = 0, len(nums) - 1\nans = -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == 60:\n        ans = mid\n        break\n    elif nums[mid] < 60:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(f"정렬 완료: {nums} / 60 위치: {ans}")',
      missions: [
        { id: 'm1', label: 'sorted(raw)로 리스트 정렬하기' },
        { id: 'm2', label: '정렬 완료: [20, 40, 60, 80, 100] / 60 위치: 2 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert nums == [20, 40, 60, 80, 100] and ans == 2',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '정렬 완료: [20, 40, 60, 80, 100] / 60 위치: 2',
          trim: true,
        },
      ],
      hints: [
        '리스트를 오름차순으로 정렬한 새 리스트를 만드는 함수는 sorted예요.',
        '2번째 줄 빈칸에 sorted를 넣어 주세요.',
        '실행해서 정렬 결과와 60의 위치(2)를 확인해요!',
      ],
      solution:
        'raw = [80, 20, 60, 40, 100]\nnums = sorted(raw)\nlo, hi = 0, len(nums) - 1\nans = -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == 60:\n        ans = mid\n        break\n    elif nums[mid] < 60:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(f"정렬 완료: {nums} / 60 위치: {ans}")',
    },
  },
  {
    id: 'd357',
    day: 357,
    chapter: 12,
    week: 51,
    type: 'project',
    title: '프로젝트 5: 파이 알고리즘 챌린지 경기장',
    goal: '버블 정렬·이진 탐색·메모 피보나치·스택 괄호 검사를 한꺼번에 실행하는 종합 알고리즘 키트를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '51주차 종합 프로젝트 5이에요! 버블 정렬, 이진 탐색, 피보나치, 괄호 스택 검사까지 4대 핵심 알고리즘을 한 번에 시험해 보는 **파이 알고리즘 챌린지 경기장**을 내 숫자 입력으로 돌려 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🧠',
          body: '4가지 두뇌 퍼즐 기계를 한곳에 모아 두고 원하는 문제를 넣을 때마다 정답을 뚝딱 계산해 주는 연구소예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 탐색 목표 숫자, 피보나치 순번, 검사할 괄호 수식 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'target = 42\nfib_n = 10\nexpr = "(())()"\na = [58, 12, 42, 7, 31, 90]\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j + 1]: a[j], a[j + 1] = a[j + 1], a[j]\nlo, hi, pos = 0, len(a) - 1, -1\nwhile lo <= hi:\n    m = (lo + hi) // 2\n    if a[m] == target: pos = m; break\n    elif a[m] < target: lo = m + 1\n    else: hi = m - 1\nmemo = {1: 1, 2: 1}\nfor k in range(3, fib_n + 1): memo[k] = memo[k - 1] + memo[k - 2]\nst, ok = [], True\nfor ch in expr:\n    if ch == "(": st.append(ch)\n    elif ch == ")":\n        if not st: ok = False; break\n        st.pop()\nok = ok and len(st) == 0\nprint(f"🧠 정렬: {a} / {target} 위치: {pos}")\nprint(f"✨ 피보나치({fib_n})={memo[fib_n]} / 괄호 \'{expr}\' 유효={ok}")',
      expectedOutput:
        "🧠 정렬: [7, 12, 31, 42, 58, 90] / 42 위치: 3\n✨ 피보나치(10)=55 / 괄호 '(())()' 유효=True",
      notes: [
        { line: 5, text: '버블 정렬과 이진 탐색으로 숫자를 빠르게 찾아요.' },
        { line: 15, text: '피보나치와 괄호 스택 검사 결과까지 한눈에 보고해요.' },
      ],
    },
    practice: {
      instruction:
        '탐색 목표 숫자, 피보나치 번호, 괄호 수식을 바꿔 나만의 알고리즘 챌린지를 실행해 보세요.',
      starterCode:
        'target = 42\nfib_n = 10\nexpr = "(())()"\na = [58, 12, 42, 7, 31, 90]\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j + 1]: a[j], a[j + 1] = a[j + 1], a[j]\nlo, hi, pos = 0, len(a) - 1, -1\nwhile lo <= hi:\n    m = (lo + hi) // 2\n    if a[m] == target: pos = m; break\n    elif a[m] < target: lo = m + 1\n    else: hi = m - 1\nmemo = {1: 1, 2: 1}\nfor k in range(3, fib_n + 1): memo[k] = memo[k - 1] + memo[k - 2]\nst, ok = [], True\nfor ch in expr:\n    if ch == "(": st.append(ch)\n    elif ch == ")":\n        if not st: ok = False; break\n        st.pop()\nok = ok and len(st) == 0\nprint(f"🧠 정렬: {a} / {target} 위치: {pos}")\nprint(f"✨ 피보나치({fib_n})={memo[fib_n]} / 괄호 \'{expr}\' 유효={ok}")',
      missions: [
        { id: 'm1', label: '4대 알고리즘 챌린지 오류 없이 실행하기' },
        { id: 'm2', label: '입력 설정을 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 target을 31이나 90으로 바꿔 위치를 확인해 보세요.',
        '2~3번째 줄 fib_n이나 expr을 바꿔 다양한 테스트를 돌려 보세요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'target = 58\nfib_n = 12\nexpr = "((()))"\na = [58, 12, 42, 7, 31, 90]\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j + 1]: a[j], a[j + 1] = a[j + 1], a[j]\nlo, hi, pos = 0, len(a) - 1, -1\nwhile lo <= hi:\n    m = (lo + hi) // 2\n    if a[m] == target: pos = m; break\n    elif a[m] < target: lo = m + 1\n    else: hi = m - 1\nmemo = {1: 1, 2: 1}\nfor k in range(3, fib_n + 1): memo[k] = memo[k - 1] + memo[k - 2]\nst, ok = [], True\nfor ch in expr:\n    if ch == "(": st.append(ch)\n    elif ch == ")":\n        if not st: ok = False; break\n        st.pop()\nok = ok and len(st) == 0\nprint(f"🧠 정렬: {a} / {target} 위치: {pos}")\nprint(f"✨ 피보나치({fib_n})={memo[fib_n]} / 괄호 \'{expr}\' 유효={ok}")',
    },
    project: {
      level: 'extend',
      baseCode:
        'target = 42\nfib_n = 10\nexpr = "(())()"\na = [58, 12, 42, 7, 31, 90]\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j + 1]: a[j], a[j + 1] = a[j + 1], a[j]\nlo, hi, pos = 0, len(a) - 1, -1\nwhile lo <= hi:\n    m = (lo + hi) // 2\n    if a[m] == target: pos = m; break\n    elif a[m] < target: lo = m + 1\n    else: hi = m - 1\nmemo = {1: 1, 2: 1}\nfor k in range(3, fib_n + 1): memo[k] = memo[k - 1] + memo[k - 2]\nst, ok = [], True\nfor ch in expr:\n    if ch == "(": st.append(ch)\n    elif ch == ")":\n        if not st: ok = False; break\n        st.pop()\nok = ok and len(st) == 0\nprint(f"🧠 정렬: {a} / {target} 위치: {pos}")\nprint(f"✨ 피보나치({fib_n})={memo[fib_n]} / 괄호 \'{expr}\' 유효={ok}")',
      remixSlots: [
        {
          line: 1,
          label: '찾을 숫자',
          options: ['12', '58', '90'],
        },
        {
          line: 2,
          label: '피보나치 순번',
          options: ['8', '12', '15'],
        },
        {
          line: 3,
          label: '괄호 테스트 식',
          options: ['((()))', '()()()', '(()'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '파이 알고리즘 챌린지',
      },
    },
  },
];
