import type { Lesson } from '@/lib/schema';

export const week38Lessons: Lesson[] = [
  {
    id: 'd260',
    day: 260,
    chapter: 9,
    week: 38,
    type: 'learn',
    title: '두 리스트를 지퍼처럼 짝짓기: zip()',
    goal: 'zip()으로 이름 리스트와 점수 리스트를 한 쌍씩 짝지어 순회하거나 딕셔너리로 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`zip(리스트1, 리스트2)`는 두 리스트의 같은 위치 항목을 지퍼처럼 짝지어 줘요! `for name, score in zip(names, scores):`로 나란히 꺼내거나 `dict(zip(...))`으로 바로 딕셔너리를 만들 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🤐',
          body: '왼쪽 지퍼 이빨(이름)과 오른쪽 지퍼 이빨(점수)을 스르륵 올려 짝을 맞춰 주는 거예요!',
        },
        {
          kind: 'tip',
          body: '두 리스트의 길이가 다르면 zip()은 더 짧은 쪽 길이에 맞춰 안전하게 멈춰요.',
        },
      ],
    },
    example: {
      code: 'names = ["파이", "별이"]\nscores = [95, 100]\nfor n, s in zip(names, scores):\n    print(f"{n}: {s}점")',
      expectedOutput: '파이: 95점\n별이: 100점',
      notes: [
        { line: 3, text: '("파이", 95), ("별이", 100) 순서로 짝지어 꺼내요.' },
      ],
    },
    practice: {
      instruction:
        '과목 리스트 subjects와 점수 리스트 points를 zip()으로 묶어 딕셔너리 table을 만들어 출력해 보세요.',
      starterCode:
        'subjects = ["국어", "수학", "코딩"]\npoints = [90, 95, 100]\ntable = dict(____(subjects, points))\nprint(table)',
      missions: [
        { id: 'm1', label: 'dict(zip(subjects, points)) 만들기' },
        { id: 'm2', label: "{'국어': 90, '수학': 95, '코딩': 100} 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'zip\\s*\\(\\s*subjects\\s*,\\s*points\\s*\\)',
          message: 'zip(subjects, points)로 두 리스트를 짝지어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "{'국어': 90, '수학': 95, '코딩': 100}",
          trim: true,
        },
      ],
      hints: [
        '두 리스트를 짝지어 주는 내장 함수는 zip이에요.',
        '3번째 줄 빈칸에 zip을 넣어 주세요.',
        '실행해서 딕셔너리가 완성되는지 확인해요.',
      ],
      solution:
        'subjects = ["국어", "수학", "코딩"]\npoints = [90, 95, 100]\ntable = dict(zip(subjects, points))\nprint(table)',
    },
  },
  {
    id: 'd261',
    day: 261,
    chapter: 9,
    week: 38,
    type: 'learn',
    title: '하나만 맞아도? 전부 맞아야? any와 all',
    goal: 'any()와 all()로 리스트 전체가 조건을 만족하는지 한 줄로 검사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`all()`은 **모두** 참일 때만 `True`, `any()`는 **하나라도** 참이면 `True`를 돌려줘요! 비밀번호에 숫자가 하나라도 있는지, 전 과목이 60점 이상인지 검사할 때 최고랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🚥',
          body: 'all은 "전원 안전벨트 매야 출발!", any는 "한 명이라도 손들면 질문 시간!" 규칙과 같아요!',
        },
        {
          kind: 'tip',
          body: 'any(c.isdigit() for c in pw)처럼 제너레이터 식을 넣으면 아주 깔끔하게 검사돼요.',
        },
      ],
    },
    example: {
      code: 'scores = [80, 95, 70]\nprint(all(s >= 60 for s in scores))\nprint(any(s >= 90 for s in scores))',
      expectedOutput: 'True\nTrue',
      notes: [
        { line: 2, text: '세 점수 모두 60점 이상이므로 True예요.' },
        { line: 3, text: '95점이 90점 이상이라 하나라도 참 → True예요.' },
      ],
    },
    practice: {
      instruction:
        '비밀번호 pw에 숫자가 하나라도 들어 있는지 any()로 검사하는 has_digit(pw) 함수를 완성해 보세요.',
      starterCode:
        'def has_digit(pw):\n    return ____(ch.isdigit() for ch in pw)\n\nprint(has_digit("py2026"), has_digit("python"))',
      missions: [
        { id: 'm1', label: 'any()로 숫자 포함 여부 반환하기' },
        { id: 'm2', label: 'True False 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert has_digit("py2026") is True and has_digit("python") is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True False',
          trim: true,
        },
      ],
      hints: [
        '글자 중 하나라도 숫자면 True가 되어야 해요.',
        '2번째 줄 빈칸에 any를 넣어 주세요.',
        '실행해서 True False가 나오는지 확인해요.',
      ],
      solution:
        'def has_digit(pw):\n    return any(ch.isdigit() for ch in pw)\n\nprint(has_digit("py2026"), has_digit("python"))',
    },
  },
  {
    id: 'd262',
    day: 262,
    chapter: 9,
    week: 38,
    type: 'learn',
    title: '데이터 표 정렬하기: 딕셔너리 리스트 정렬',
    goal: 'sorted(..., key=lambda ..., reverse=True)로 딕셔너리 리스트를 점수순으로 정렬할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리들이 모인 리스트는 `sorted(items, key=lambda x: x["score"], reverse=True)`로 원하는 칸 기준 정렬할 수 있어요! 게임 리더보드 1~3등을 뽑을 때 꼭 쓰는 기술이랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏆',
          body: '선수 카드 더미를 "점수 높은 순"으로 촤르륵 줄 세워 1등부터 발표하는 시상대예요!',
        },
        {
          kind: 'tip',
          body: 'reverse=True를 넣으면 큰 값부터(내림차순), 생략하면 작은 값부터(오름차순) 정렬돼요.',
        },
      ],
    },
    example: {
      code: 'board = [{"n": "파이", "s": 88}, {"n": "별이", "s": 99}, {"n": "코코", "s": 92}]\nrank = sorted(board, key=lambda x: x["s"], reverse=True)\nprint([p["n"] for p in rank])',
      expectedOutput: "['별이', '코코', '파이']",
      notes: [
        { line: 2, text: '각 딕셔너리의 "s" 점수 기준으로 높은 순 정렬해요.' },
      ],
    },
    practice: {
      instruction:
        'items 리스트를 가격("price")이 싼 순서대로 정렬해 상품 이름 리스트를 출력해 보세요.',
      starterCode:
        'items = [{"name": "연필", "price": 500}, {"name": "가방", "price": 9000}, {"name": "공책", "price": 1500}]\ncheapest = sorted(items, key=lambda x: ____)\nprint([i["name"] for i in cheapest])',
      missions: [
        { id: 'm1', label: 'x["price"] 기준으로 오름차순 정렬하기' },
        { id: 'm2', label: "['연필', '공책', '가방'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'x\\["price"\\]',
          message: 'x["price"]를 정렬 기준으로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['연필', '공책', '가방']",
          trim: true,
        },
      ],
      hints: [
        '각 상품 딕셔너리 x에서 가격을 꺼내려면 x["price"]예요.',
        '2번째 줄 빈칸에 x["price"]를 넣어 주세요.',
        '실행해서 연필, 공책, 가방 순서로 나오는지 확인해요.',
      ],
      solution:
        'items = [{"name": "연필", "price": 500}, {"name": "가방", "price": 9000}, {"name": "공책", "price": 1500}]\ncheapest = sorted(items, key=lambda x: x["price"])\nprint([i["name"] for i in cheapest])',
    },
  },
  {
    id: 'd263',
    day: 263,
    chapter: 9,
    week: 38,
    type: 'learn',
    title: '텍스트 막대그래프 그리기',
    goal: '문자열 곱셈과 반복문으로 숫자 데이터를 한눈에 보이는 텍스트 막대그래프로 시각화할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '숫자만 보면 비교하기 어렵지만 `"█" * 개수`로 막대를 그리면 크기가 한눈에 쏙 들어와요! 이것이 바로 데이터 시각화의 첫걸음인 **텍스트 막대그래프**랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '📊',
          body: '투표 결과를 블록 쌓기처럼 네모 칸으로 쌓아 누가 제일 많은지 한눈에 보여 주는 그래프예요!',
        },
        {
          kind: 'tip',
          body: '점수가 80처럼 크면 score // 10으로 8칸짜리 막대로 줄여 그리면 화면에 딱 맞아요.',
        },
      ],
    },
    example: {
      code: 'votes = {"피자": 4, "치킨": 6}\nfor k, v in votes.items():\n    print(f"{k}: {\'■\' * v} ({v})")',
      expectedOutput: '피자: ■■■■ (4)\n치킨: ■■■■■■ (6)',
      notes: [
        { line: 3, text: '표 수 v만큼 네모(■)를 반복해 막대를 그려요.' },
      ],
    },
    practice: {
      instruction:
        '각 과목 점수를 10으로 나눈 몫만큼 "★"를 그려 텍스트 그래프를 출력해 보세요.',
      starterCode:
        'scores = {"국어": 30, "수학": 50}\nfor sub, sc in scores.items():\n    bar = "★" * (____)\n    print(f"{sub}: {bar}")',
      missions: [
        { id: 'm1', label: 'sc // 10 만큼 별 막대 만들기' },
        { id: 'm2', label: '국어: ★★★ 와 수학: ★★★★★ 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'sc\\s*//\\s*10',
          message: 'sc // 10 으로 10점당 별 1개를 그려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '국어: ★★★\n수학: ★★★★★',
          trim: true,
        },
      ],
      hints: [
        '30점은 별 3개, 50점은 별 5개가 되어야 해요.',
        '3번째 줄 빈칸에 sc // 10을 넣어 주세요.',
        '실행해서 별 막대그래프를 확인해요!',
      ],
      solution:
        'scores = {"국어": 30, "수학": 50}\nfor sub, sc in scores.items():\n    bar = "★" * (sc // 10)\n    print(f"{sub}: {bar}")',
    },
  },
  {
    id: 'd264',
    day: 264,
    chapter: 9,
    week: 38,
    type: 'learn',
    title: '문자열 디버깅: 원래 문자열은 안 바뀌어요!',
    goal: '문자열 메서드가 새 문자열을 돌려준다는 성질(불변성)을 이해하고 대입 누락 버그를 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬 문자열은 한 번 만들면 원본이 직접 바뀌지 않는 **불변** 성질이 있어요! 그래서 `upper()`나 `replace()`를 부른 뒤에는 꼭 변수에 다시 저장해야 바뀐 값이 유지된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🖨️',
          body: '복사기로 대문자 복사본을 뽑았는데, 손에 들고 있던 원본 종이를 새 복사본으로 바꿔 쥐지 않은 실수예요!',
        },
        {
          kind: 'tip',
          body: 'strip(), replace(), lower() 모두 새 문자열을 돌려주니 항상 변수에 대입해 주세요.',
        },
      ],
    },
    example: {
      code: 'msg = "  hello  "\nmsg = msg.strip().upper()\nprint(msg)',
      expectedOutput: 'HELLO',
      notes: [
        { line: 2, text: '반드시 msg = ... 로 다시 담아야 반영돼요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 replace 결과를 다시 저장하지 않아 "cat"이 그대로 출력돼요. "dog"가 출력되도록 고쳐 보세요.',
      starterCode: 'pet = "my cat"\npet.replace("cat", "dog")\nprint(pet)',
      missions: [
        { id: 'm1', label: 'pet = pet.replace(...)로 결과 다시 저장하기' },
        { id: 'm2', label: 'my dog 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'pet\\s*=\\s*pet\\.replace',
          message: 'pet = pet.replace("cat", "dog")처럼 다시 저장해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'my dog',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에서 pet.replace(...)가 새 문자열을 만들었지만 버려졌어요.',
        '2번째 줄을 pet = pet.replace("cat", "dog")로 고쳐 주세요.',
        '실행해서 my dog가 나오는지 확인해요!',
      ],
      solution: 'pet = "my cat"\npet = pet.replace("cat", "dog")\nprint(pet)',
    },
  },
  {
    id: 'd265',
    day: 265,
    chapter: 9,
    week: 38,
    type: 'review',
    title: '챕터 9 총복습: 비밀 요원 비밀번호 검사기',
    goal: '길이, 대문자·숫자 포함 여부를 any()와 문자열 메서드로 검사하는 함수를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '글자 암호소(챕터 9)에서 배운 문자열 검사 기술을 총복습해요! 길이가 6글자 이상이고 숫자를 하나 이상 포함한 튼튼한 비밀번호인지 판별하는 `is_strong(pw)` 함수를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: '비밀 기지 문 앞에서 비밀번호가 안전 규칙을 모두 통과했는지 확인하는 보안 로봇이에요!',
        },
        {
          kind: 'tip',
          body: 'len(pw) >= 6 and any(c.isdigit() for c in pw) 두 조건을 and로 연결해요.',
        },
      ],
    },
    example: {
      code: 'def is_strong(pw):\n    return len(pw) >= 6 and any(c.isdigit() for c in pw)\n\nprint(is_strong("star99"), is_strong("star"))',
      expectedOutput: 'True False',
      notes: [
        { line: 2, text: '길이와 숫자 포함 조건을 모두 만족해야 True예요.' },
      ],
    },
    practice: {
      instruction:
        '비밀번호가 공백을 제거했을 때 6글자 이상이고 숫자가 하나 이상이면 True를 돌려주는 check_pw(pw) 함수를 완성해 보세요.',
      starterCode:
        'def check_pw(pw):\n    s = pw.strip()\n    return len(s) >= 6 and ____(c.isdigit() for c in s)\n\nprint(check_pw(" py2026 "), check_pw("hello!"))',
      missions: [
        { id: 'm1', label: 'any()로 숫자 포함 조건 완성하기' },
        { id: 'm2', label: 'True False 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert check_pw(" py2026 ") is True and check_pw("hello!") is False and check_pw("a1") is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True False',
          trim: true,
        },
      ],
      hints: [
        '글자 중 하나라도 숫자인지 검사하려면 any를 써요.',
        '3번째 줄 빈칸에 any를 넣어 주세요.',
        '실행해서 True False가 나오는지 확인해요.',
      ],
      solution:
        'def check_pw(pw):\n    s = pw.strip()\n    return len(s) >= 6 and any(c.isdigit() for c in s)\n\nprint(check_pw(" py2026 "), check_pw("hello!"))',
    },
  },
  {
    id: 'd266',
    day: 266,
    chapter: 9,
    week: 38,
    type: 'project',
    title: '챕터 9 보스: 파이 암호소 비밀 보고서 해독기',
    goal: '시저 암호 해독, JSON 파싱, 데이터 정렬과 막대그래프를 모두 조합해 비밀 보고서를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '글자 암호소의 **챕터 9 보스 프로젝트**예요! 암호화된 작전명을 시저 해독기로 풀고, JSON 팀원 점수 데이터를 순위표와 별 막대그래프로 출력하는 **비밀 보고서 해독기**를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🔐',
          body: '비밀 요원 본부에 도착한 암호 파일과 JSON 데이터를 해독해 작전 리포트로 출력하는 최고급 해독 장치예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 작전명, 암호 열쇠, 요원 보너스 중 한 곳만 바꿔 실행해도 보스 클리어 + 챕터 9 배지를 받아요!',
        },
      ],
    },
    example: {
      code: 'mission_plain = "STAR QUEST"\nshift_key = 3\nbonus = 10\nimport json\n\ndef caesar(text, k):\n    return "".join(chr((ord(c) - 65 + k) % 26 + 65) if "A" <= c <= "Z" else c for c in text.upper())\n\nencrypted = caesar(mission_plain, shift_key)\ndecoded = caesar(encrypted, -shift_key)\nraw = \'[{"name": "파이", "score": 80}, {"name": "별이", "score": 90}, {"name": "코코", "score": 70}]\'\nteam = json.loads(raw)\nfor m in team:\n    m["score"] += bonus\ntop = sorted(team, key=lambda x: x["score"], reverse=True)\nprint(f"🔐 암호 작전명: {encrypted} -> 🔓 {decoded}")\nfor p in top:\n    print(f"  {p[\'name\']}: {\'■\' * (p[\'score\'] // 10)} ({p[\'score\']}점)")',
      expectedOutput:
        '🔐 암호 작전명: VWDU TXHVW -> 🔓 STAR QUEST\n  별이: ■■■■■■■■■■ (100점)\n  파이: ■■■■■■■■■ (90점)\n  코코: ■■■■■■■■ (80점)',
      notes: [
        { line: 6, text: '암호화와 해독을 동시에 처리하는 시저 함수예요.' },
        { line: 12, text: 'JSON 팀 데이터를 불러와 보너스를 더하고 순위 정렬해요.' },
      ],
    },
    practice: {
      instruction:
        '작전명, 암호 열쇠, 보너스 점수를 내 마음대로 바꿔 비밀 보고서 해독기를 완성해 보세요!',
      starterCode:
        'mission_plain = "STAR QUEST"\nshift_key = 3\nbonus = 10\nimport json\n\ndef caesar(text, k):\n    return "".join(chr((ord(c) - 65 + k) % 26 + 65) if "A" <= c <= "Z" else c for c in text.upper())\n\nencrypted = caesar(mission_plain, shift_key)\ndecoded = caesar(encrypted, -shift_key)\nraw = \'[{"name": "파이", "score": 80}, {"name": "별이", "score": 90}, {"name": "코코", "score": 70}]\'\nteam = json.loads(raw)\nfor m in team:\n    m["score"] += bonus\ntop = sorted(team, key=lambda x: x["score"], reverse=True)\nprint(f"🔐 암호 작전명: {encrypted} -> 🔓 {decoded}")\nfor p in top:\n    print(f"  {p[\'name\']}: {\'■\' * (p[\'score\'] // 10)} ({p[\'score\']}점)")',
      missions: [
        { id: 'm1', label: '비밀 보고서 해독기 오류 없이 실행하기' },
        { id: 'm2', label: '작전명·열쇠·보너스 중 1곳 이상 나만의 값으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 mission_plain을 다른 영어 작전명으로 바꿔 보세요.',
        '2번째 줄 shift_key를 5나 7로 바꾸면 암호문이 달라져요.',
        '한 곳 이상 바꾸고 실행하면 챕터 9 보스 클리어예요!',
      ],
      solution:
        'mission_plain = "MOON CODE"\nshift_key = 5\nbonus = 5\nimport json\n\ndef caesar(text, k):\n    return "".join(chr((ord(c) - 65 + k) % 26 + 65) if "A" <= c <= "Z" else c for c in text.upper())\n\nencrypted = caesar(mission_plain, shift_key)\ndecoded = caesar(encrypted, -shift_key)\nraw = \'[{"name": "파이", "score": 80}, {"name": "별이", "score": 90}, {"name": "코코", "score": 70}]\'\nteam = json.loads(raw)\nfor m in team:\n    m["score"] += bonus\ntop = sorted(team, key=lambda x: x["score"], reverse=True)\nprint(f"🔐 암호 작전명: {encrypted} -> 🔓 {decoded}")\nfor p in top:\n    print(f"  {p[\'name\']}: {\'■\' * (p[\'score\'] // 10)} ({p[\'score\']}점)")',
    },
    project: {
      level: 'create',
      isBoss: true,
      baseCode:
        'mission_plain = "STAR QUEST"\nshift_key = 3\nbonus = 10\nimport json\n\ndef caesar(text, k):\n    return "".join(chr((ord(c) - 65 + k) % 26 + 65) if "A" <= c <= "Z" else c for c in text.upper())\n\nencrypted = caesar(mission_plain, shift_key)\ndecoded = caesar(encrypted, -shift_key)\nraw = \'[{"name": "파이", "score": 80}, {"name": "별이", "score": 90}, {"name": "코코", "score": 70}]\'\nteam = json.loads(raw)\nfor m in team:\n    m["score"] += bonus\ntop = sorted(team, key=lambda x: x["score"], reverse=True)\nprint(f"🔐 암호 작전명: {encrypted} -> 🔓 {decoded}")\nfor p in top:\n    print(f"  {p[\'name\']}: {\'■\' * (p[\'score\'] // 10)} ({p[\'score\']}점)")',
      remixSlots: [
        {
          line: 1,
          label: '비밀 작전명',
          options: ['MOON CODE', 'SKY HERO', 'BLUE GEM'],
        },
        {
          line: 2,
          label: '암호 열쇠 숫자',
          options: ['1', '5', '7'],
        },
        {
          line: 3,
          label: '팀 보너스 점수',
          options: ['5', '15', '20'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '비밀 보고서 해독기',
      },
    },
    reward: {
      badgeId: 'chapter-9',
      chestTier: 'chapter',
    },
  },
];
