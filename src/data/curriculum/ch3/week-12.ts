import type { Lesson } from '@/lib/schema';

/**
 * Chapter 3 · Week 12 (Day 78~84)
 * 개념 계획: 중첩 if → in 포함 검사 → 조건문 오류 탐정 → 가위바위보 → 할인 티켓 / Ch3 총복습 / Ch3 보스: 모험 선택 이야기 게임
 */
export const ch3Week12Lessons: Lesson[] = [
  {
    id: 'd078',
    day: 78,
    chapter: 3,
    week: 12,
    type: 'learn',
    title: 'if 안에 또 if 넣기 (중첩 조건문)',
    goal: '첫 번째 조건을 통과한 뒤 안에서 한 번 더 조건을 검사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '첫 관문을 통과한 사람만 두 번째 조건을 검사하고 싶을 때 `if` 안에 또 `if`를 넣어요. 안쪽 `if`의 실행 줄은 들여쓰기를 두 번(8칸) 한답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏰',
          body: '성문을 통과한 뒤, 왕실 보물 방 앞에서 열쇠를 한 번 더 확인하는 2단계 관문이에요!',
        },
        {
          kind: 'tip',
          body: '들여쓰기 칸 수가 어긋나면 IndentationError가 나니 4칸·8칸을 차분히 맞춰요.',
        },
      ],
    },
    example: {
      code: 'is_member = True\npoints = 120\nif is_member:\n    if points >= 100:\n        print("황금 배지 지급!")',
      expectedOutput: '황금 배지 지급!',
      notes: [
        { line: 4, text: 'is_member가 참일 때만 안쪽 if를 검사해요.' },
        { line: 5, text: '안쪽 if의 실행 줄은 8칸 들여쓰기해요.' },
      ],
    },
    practice: {
      instruction:
        'has_map = True, compass = True일 때 지도가 있고 나침반도 있으면 "보물섬 도착!"을 출력하는 중첩 if를 완성해 보세요.',
      starterCode:
        'has_map = True\ncompass = True\nif has_map:\n    if ____:\n        print("보물섬 도착!")',
      missions: [
        { id: 'm1', label: '안쪽 if 조건에 compass 검사하기' },
        { id: 'm2', label: '보물섬 도착! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+compass\\s*:',
          message: '안쪽 if 조건에 compass를 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '보물섬 도착!',
          trim: true,
        },
      ],
      hints: [
        '4번째 줄 빈칸에 나침반 변수 이름인 compass를 써 주세요.',
        'compass 자체가 True이므로 if compass: 로 바로 쓸 수 있어요.',
        'if compass: 로 완성하고 실행해 보세요.',
      ],
      solution:
        'has_map = True\ncompass = True\nif has_map:\n    if compass:\n        print("보물섬 도착!")',
    },
  },
  {
    id: 'd079',
    day: 79,
    chapter: 3,
    week: 12,
    type: 'learn',
    title: '글자 안에 들어 있니? in 연산자',
    goal: 'in 연산자로 특정 단어가 문장에 들어 있는지 검사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`"파이" in text`처럼 `in`을 쓰면 오른쪽 문장 속에 왼쪽 글자가 들어 있는지 `True` 또는 `False`로 알려 줘요. 챗봇이 키워드를 찾을 때 아주 자주 써요!',
        },
        {
          kind: 'analogy',
          emoji: '🔎',
          body: '긴 편지 속에서 "보물"이라는 단어가 숨어 있는지 돋보기로 쏙 찾아내는 거예요!',
        },
        {
          kind: 'tip',
          body: '반대로 들어 있지 않은지 확인할 때는 not in을 쓰면 돼요.',
        },
      ],
    },
    example: {
      code: 'msg = "파이썬은 정말 재미있어요"\nif "파이썬" in msg:\n    print("파이썬 키워드 발견!")',
      expectedOutput: '파이썬 키워드 발견!',
      notes: [
        { line: 2, text: 'msg 안에 "파이썬"이 들어 있어서 True예요.' },
      ],
    },
    practice: {
      instruction:
        'memo = "오늘 간식은 딸기 케이크" 안에 "딸기"가 들어 있으면 "달콤한 딸기 발견!"을 출력해 보세요.',
      starterCode:
        'memo = "오늘 간식은 딸기 케이크"\nif ____:\n    print("달콤한 딸기 발견!")',
      missions: [
        { id: 'm1', label: '"딸기" in memo 조건 작성하기' },
        { id: 'm2', label: '달콤한 딸기 발견! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '["\']딸기["\']\\s+in\\s+memo',
          message: '"딸기" in memo 형태로 작성해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '달콤한 딸기 발견!',
          trim: true,
        },
      ],
      hints: [
        '찾을 글자를 왼쪽, 문장 변수를 오른쪽에 두고 사이에 in을 써요.',
        '"딸기" in memo 라고 적어 주세요.',
        'if "딸기" in memo: 로 완성해 보세요.',
      ],
      solution:
        'memo = "오늘 간식은 딸기 케이크"\nif "딸기" in memo:\n    print("달콤한 딸기 발견!")',
    },
  },
  {
    id: 'd080',
    day: 80,
    chapter: 3,
    week: 12,
    type: 'learn',
    title: '조건문 순서 버그 잡기',
    goal: 'elif 조건 순서가 잘못되어 생기는 논리 버그를 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오류 메시지 없이 실행되지만 결과가 이상한 걸 **논리 버그**라고 해요. `score >= 60`을 `score >= 90`보다 위에 적으면 95점도 60점 이상에 먼저 걸려 버리니, 큰 기준을 꼭 위에 두어야 해요.',
        },
        {
          kind: 'analogy',
          emoji: '🐞',
          body: '작은 구멍 체를 위에 놓으면 큰 보석까지 다 걸려 버리는 것과 같아요! 큰 기준부터 위에서 내려와요.',
        },
        {
          kind: 'tip',
          body: '테스트할 때는 95점, 75점, 50점처럼 여러 숫자를 넣어 보며 확인하는 습관이 좋아요.',
        },
      ],
    },
    example: {
      code: 'score = 95\nif score >= 90:\n    print("최고 등급!")\nelif score >= 60:\n    print("합격!")',
      expectedOutput: '최고 등급!',
      notes: [
        { line: 2, text: '90 이상을 먼저 검사해야 95점이 최고 등급을 받아요.' },
      ],
    },
    practice: {
      instruction:
        'score = 96일 때 "최우수"가 나와야 하는데 지금은 "우수"가 나와요. 조건 순서를 올바르게 고쳐 보세요.',
      starterCode:
        'score = 96\nif score >= 70:\n    print("우수")\nelif score >= 90:\n    print("최우수")',
      missions: [
        { id: 'm1', label: '90 이상 조건을 먼저 검사하도록 고치기' },
        { id: 'm2', label: '최우수 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+score\\s*>=\\s*90[\\s\\S]*elif\\s+score\\s*>=\\s*70',
          message: 'if score >= 90 을 elif score >= 70 보다 위에 두어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '최우수',
          trim: true,
        },
      ],
      hints: [
        '지금은 score >= 70이 위에 있어서 96점도 첫 줄에서 바로 걸려요.',
        'if score >= 90: print("최우수")를 위로, elif score >= 70: print("우수")를 아래로 바꿔 주세요.',
        '두 블록의 위치를 서로 바꾼 뒤 실행해 보세요.',
      ],
      solution:
        'score = 96\nif score >= 90:\n    print("최우수")\nelif score >= 70:\n    print("우수")',
    },
  },
  {
    id: 'd081',
    day: 81,
    chapter: 3,
    week: 12,
    type: 'learn',
    title: '가위바위보 승패 판정기',
    goal: 'if, elif, else와 or를 활용해 가위바위보 결과를 판정할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 사람이 낸 손 모양이 같으면 비기고, 내가 이기는 3가지 경우를 `or`로 묶으면 가위바위보 판정기를 금방 만들 수 있어요!',
        },
        {
          kind: 'analogy',
          emoji: '✊',
          body: '운동장에서 친구와 가위바위보를 할 때 누가 이겼는지 0.1초 만에 알려 주는 심판 로봇이에요!',
        },
        {
          kind: 'tip',
          body: '조건이 길어질 때는 괄호 ( )로 묶어 주면 읽기도 쉽고 실수도 줄어요.',
        },
      ],
    },
    example: {
      code: 'me, com = "바위", "가위"\nif me == com:\n    print("비겼어요!")\nelif me == "바위" and com == "가위":\n    print("내가 이겼어요!")',
      expectedOutput: '내가 이겼어요!',
      notes: [
        { line: 2, text: '둘이 같으면 먼저 비겼다고 판정해요.' },
        { line: 4, text: '바위는 가위를 이겨요!' },
      ],
    },
    practice: {
      instruction:
        'me = "보", com = "바위"일 때 비김·승리·패배를 판정해 "내가 이겼어요!"를 출력하도록 완성해 보세요.',
      starterCode:
        'me = "보"\ncom = "바위"\nif me == com:\n    print("비겼어요!")\nelif ____:\n    print("내가 이겼어요!")\nelse:\n    print("아쉬워요!")',
      missions: [
        { id: 'm1', label: '보가 바위를 이기는 조건 작성하기' },
        { id: 'm2', label: '내가 이겼어요! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'me\\s*==\\s*["\']보["\']\\s+and\\s+com\\s*==\\s*["\']바위["\']',
          message: 'me == "보" and com == "바위" 조건을 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '내가 이겼어요!',
          trim: true,
        },
      ],
      hints: [
        '내가 "보"이고 컴퓨터가 "바위"이면 내가 이겨요.',
        '두 조건을 and로 이어 me == "보" and com == "바위"라고 써 주세요.',
        'elif me == "보" and com == "바위": 로 완성해 보세요.',
      ],
      solution:
        'me = "보"\ncom = "바위"\nif me == com:\n    print("비겼어요!")\nelif me == "보" and com == "바위":\n    print("내가 이겼어요!")\nelse:\n    print("아쉬워요!")',
    },
  },
  {
    id: 'd082',
    day: 82,
    chapter: 3,
    week: 12,
    type: 'learn',
    title: '조건문 종합: 할인 티켓 계산기',
    goal: '나이에 따라 입장료를 다르게 정하고 최종 금액을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '조건문 안에서 변수에 값을 저장해 두면, 조건문이 끝난 뒤 한 번의 `print()`로 깔끔하게 결과를 보여 줄 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '🎫',
          body: '어린이·청소년·어른 표 가격을 자동으로 골라 영수증을 뽑아 주는 영화관 키오스크예요!',
        },
        {
          kind: 'tip',
          body: 'if/elif/else 모든 갈래에서 같은 변수(price)에 값을 넣어 주면 아래에서 안전하게 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'age = 11\nprice = 10000\nif age <= 12:\n    price = 5000\nprint(f"입장료: {price}원")',
      expectedOutput: '입장료: 5000원',
      notes: [
        { line: 4, text: '12세 이하이므로 어린이 요금 5000원으로 바뀌어요.' },
      ],
    },
    practice: {
      instruction:
        'age = 10, count = 2일 때 12세 이하면 1장당 price = 4000, 아니면 8000으로 정해 총액(price * count)을 "총 8000원"으로 출력해 보세요.',
      starterCode:
        'age = 10\ncount = 2\nif ____:\n    price = 4000\nelse:\n    price = 8000\nprint(f"총 {price * count}원")',
      missions: [
        { id: 'm1', label: 'age <= 12 조건 작성하기' },
        { id: 'm2', label: '총 8000원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+age\\s*<=\\s*12\\s*:',
          message: 'if age <= 12: 로 어린이 기준을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '총 8000원',
          trim: true,
        },
      ],
      hints: [
        '12세 이하는 age <= 12예요.',
        '3번째 줄 빈칸에 age <= 12를 넣어 주세요.',
        'if age <= 12: 로 완성하면 price가 4000이 되어 총 8000원이 나와요.',
      ],
      solution:
        'age = 10\ncount = 2\nif age <= 12:\n    price = 4000\nelse:\n    price = 8000\nprint(f"총 {price * count}원")',
    },
  },
  {
    id: 'd083',
    day: 83,
    chapter: 3,
    week: 12,
    type: 'review',
    title: '챕터 3 총복습 퀴즈',
    goal: '비교 연산자, elif, and/or, input()을 종합해 최종 관문 퀴즈를 풀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '드디어 갈림길 협곡의 보스 프로젝트 바로 앞까지 왔어요! 입력받은 점수와 출석 여부에 따라 보상을 판정하는 총복습 문제를 풀어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🧭',
          body: '갈림길 협곡의 모든 표지판을 완벽히 읽을 수 있는지 확인하는 최종 시험이에요!',
        },
        {
          kind: 'tip',
          body: 'input() 숫자는 int()로 바꾸고, 두 조건을 모두 만족해야 할 때는 and를 써요.',
        },
      ],
    },
    example: {
      code: 'score = int(input())\nif score >= 80 and score % 2 == 0:\n    print("황금 열쇠 획득!")\nelse:\n    print("은빛 열쇠 획득!")',
      expectedOutput: '황금 열쇠 획득!',
      notes: [
        { line: 2, text: '80 이상이면서 짝수인 두 조건을 모두 검사해요.' },
      ],
    },
    practice: {
      instruction:
        '입력받은 점수(score)가 90 이상이고 짝수(score % 2 == 0)이면 "보스 열쇠 획득!", 70 이상이면 "일반 열쇠 획득!", 나머지는 "열쇠 조각 획득!"을 출력해 보세요.',
      starterCode:
        'score = int(input())\nif ____:\n    print("보스 열쇠 획득!")\nelif score >= 70:\n    print("일반 열쇠 획득!")\nelse:\n    print("열쇠 조각 획득!")',
      stdinSample: ['94'],
      missions: [
        { id: 'm1', label: '90 이상이면서 짝수 조건 작성하기' },
        { id: 'm2', label: '보스 열쇠 획득! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'score\\s*>=\\s*90\\s+and\\s+score\\s*%\\s*2\\s*==\\s*0',
          message: 'score >= 90 and score % 2 == 0 으로 작성해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '보스 열쇠 획득!',
          trim: true,
        },
      ],
      hints: [
        '90 이상은 score >= 90, 짝수는 score % 2 == 0이에요.',
        '두 조건을 and로 연결해 주세요.',
        'if score >= 90 and score % 2 == 0: 로 완성해 보세요.',
      ],
      solution:
        'score = int(input())\nif score >= 90 and score % 2 == 0:\n    print("보스 열쇠 획득!")\nelif score >= 70:\n    print("일반 열쇠 획득!")\nelse:\n    print("열쇠 조각 획득!")',
    },
  },
  {
    id: 'd084',
    day: 84,
    chapter: 3,
    week: 12,
    type: 'project',
    title: 'Ch3 보스: 모험 선택 이야기 게임',
    goal: 'if, elif, else와 input()으로 선택에 따라 결말이 달라지는 나만의 모험 게임을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '와! 갈림길 협곡의 마지막 **보스 프로젝트**까지 도착했어요! 탐험가 이름과 갈림길 결말을 내 마음대로 꾸며, 고른 길에 따라 이야기가 바뀌는 **모험 선택 게임**을 완성하고 👑 챕터 3 보물상자를 열어 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '👑',
          body: '내가 직접 작가와 게임 개발자가 되어 만드는 나만의 인터랙티브 모험 동화책이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 탐험가 이름이나 보물 문구 중 한 곳만 바꿔도 성공! 입력값 탭을 "왼쪽", "오른쪽", "가운데"로 바꿔 모든 결말을 구경해 보세요.',
        },
      ],
    },
    example: {
      code: 'hero = "파이"\ntreasure = "빛나는 다이아몬드"\npath = input()\nprint(f"🧭 {hero} 앞에 세 갈래 갈림길이 나타났어요! 선택: {path}")\nif path == "왼쪽":\n    print(f"✨ 숨겨진 동굴에서 {treasure}를 찾았어요!")\nelif path == "오른쪽":\n    print("🦊 친절한 여우 친구가 지름길을 알려 줬어요!")\nelse:\n    print("🌈 무지개 다리를 건너 비밀 정원에 도착했어요!")',
      expectedOutput:
        '🧭 파이 앞에 세 갈래 갈림길이 나타났어요! 선택: 왼쪽\n✨ 숨겨진 동굴에서 빛나는 다이아몬드를 찾았어요!',
      notes: [
        { line: 1, text: '모험 주인공 이름을 내 닉네임으로 바꿔 보세요.' },
        { line: 2, text: '동굴에서 발견할 멋진 보물을 정해 보세요.' },
        { line: 5, text: '입력값(왼쪽/오른쪽/가운데)에 따라 결말이 달라져요!' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 주인공 이름이나 보물 중 한 곳 이상을 바꿔 나만의 모험 선택 이야기 게임을 완성하고 갤러리에 저장해 보세요!',
      starterCode:
        'hero = "파이"\ntreasure = "빛나는 다이아몬드"\npath = input()\nprint(f"🧭 {hero} 앞에 세 갈래 갈림길이 나타났어요! 선택: {path}")\nif path == "왼쪽":\n    print(f"✨ 숨겨진 동굴에서 {treasure}를 찾았어요!")\nelif path == "오른쪽":\n    print("🦊 친절한 여우 친구가 지름길을 알려 줬어요!")\nelse:\n    print("🌈 무지개 다리를 건너 비밀 정원에 도착했어요!")',
      stdinSample: ['왼쪽'],
      missions: [
        { id: 'm1', label: '오류 없이 모험 선택 게임 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 이야기로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 hero 이름이나 2번째 줄 treasure 보물을 바꿔 보세요.',
        '에디터 아래 추천 칩을 누르면 바로 새 이야기로 바꿀 수 있어요.',
        '한 곳 이상 바꾼 뒤 ▶ 실행 → ✔ 제출을 누르면 👑 챕터 3 상자와 반복 폭포가 열려요!',
      ],
      solution:
        'hero = "별빛탐험가"\ntreasure = "황금 파이썬 왕관"\npath = input()\nprint(f"🧭 {hero} 앞에 세 갈래 갈림길이 나타났어요! 선택: {path}")\nif path == "왼쪽":\n    print(f"✨ 숨겨진 동굴에서 {treasure}를 찾았어요!")\nelif path == "오른쪽":\n    print("🦊 친절한 여우 친구가 지름길을 알려 줬어요!")\nelse:\n    print("🌈 무지개 다리를 건너 비밀 정원에 도착했어요!")',
    },
    project: {
      level: 'extend',
      isBoss: true,
      baseCode:
        'hero = "파이"\ntreasure = "빛나는 다이아몬드"\npath = input()\nprint(f"🧭 {hero} 앞에 세 갈래 갈림길이 나타났어요! 선택: {path}")\nif path == "왼쪽":\n    print(f"✨ 숨겨진 동굴에서 {treasure}를 찾았어요!")\nelif path == "오른쪽":\n    print("🦊 친절한 여우 친구가 지름길을 알려 줬어요!")\nelse:\n    print("🌈 무지개 다리를 건너 비밀 정원에 도착했어요!")',
      remixSlots: [
        {
          line: 1,
          label: '주인공 이름',
          options: ['별빛탐험가', '용감한민수', '하늘기사'],
        },
        {
          line: 2,
          label: '발견할 보물',
          options: ['황금 파이썬 왕관', '마법의 별빛 지팡이', '전설의 드래곤 알'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👑 Ch3 보스: 모험 선택 이야기 게임',
      },
    },
    reward: {
      badgeId: 'chapter-3',
      chestTier: 'chapter',
    },
  },
];
