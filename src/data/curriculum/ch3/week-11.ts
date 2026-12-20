import type { Lesson } from '@/lib/schema';

/**
 * Chapter 3 · Week 11 (Day 71~77)
 * 개념 계획: elif → 점수 등급(금·은·동) → and → or → not / 복습 / 날씨별 옷차림 추천기
 */
export const ch3Week11Lessons: Lesson[] = [
  {
    id: 'd071',
    day: 71,
    chapter: 3,
    week: 11,
    type: 'learn',
    title: 'elif로 세 갈래 길 나누기',
    goal: 'if ~ elif ~ else로 3가지 이상의 경우를 깔끔하게 나눌 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '경우가 3개 이상일 때는 `if`와 `else` 사이에 `elif 조건:`을 넣어요. 위에서부터 차례대로 검사해서 처음 참이 되는 길 하나만 실행한답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🚦',
          body: '초록불이면 출발, 노란불이면 조심, 그 밖의 빨간불이면 멈추는 3색 신호등과 같아요!',
        },
        {
          kind: 'tip',
          body: 'elif는 "else if(그렇지 않고 만약)"를 짧게 줄여 쓴 말이에요.',
        },
      ],
    },
    example: {
      code: 'light = "노랑"\nif light == "초록":\n    print("출발!")\nelif light == "노랑":\n    print("잠깐 조심!")',
      expectedOutput: '잠깐 조심!',
      notes: [
        { line: 4, text: '첫 조건이 거짓이라 elif 조건을 검사해요.' },
      ],
    },
    practice: {
      instruction:
        'num = 0일 때 양수(> 0)면 "양수", 음수(< 0)면 "음수", 그 밖이면 "영"을 출력하도록 elif 줄을 완성해 보세요.',
      starterCode:
        'num = 0\nif num > 0:\n    print("양수")\n____\n    print("음수")\nelse:\n    print("영")',
      missions: [
        { id: 'm1', label: 'elif num < 0: 조건 작성하기' },
        { id: 'm2', label: '영 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'elif\\s+num\\s*<\\s*0\\s*:',
          message: '4번째 줄에 elif num < 0: 을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '영',
          trim: true,
        },
      ],
      hints: [
        '음수인지 확인하는 조건은 num < 0이에요.',
        'if와 else 사이에는 elif 조건: 형태로 적어요.',
        '4번째 줄을 elif num < 0: 으로 채워 보세요.',
      ],
      solution:
        'num = 0\nif num > 0:\n    print("양수")\nelif num < 0:\n    print("음수")\nelse:\n    print("영")',
    },
  },
  {
    id: 'd072',
    day: 72,
    chapter: 3,
    week: 11,
    type: 'learn',
    title: '점수 등급표 만들기 (금·은·동)',
    goal: '큰 점수부터 차례대로 elif를 배치해 등급을 정확히 나눌 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '점수 구간을 나눌 때는 90점 이상 → 70점 이상 → 나머지처럼 **큰 기준부터 위에서 내려오게** 적어야 해요. 위에서 먼저 걸리면 아래 elif는 건너뛰기 때문이에요.',
        },
        {
          kind: 'analogy',
          emoji: '🏅',
          body: '가장 큰 체로 금메달을 먼저 걸러 내고, 다음 체로 은메달을 거르는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'elif는 필요한 만큼 2개, 3개 여러 번 계속 붙일 수 있어요.',
        },
      ],
    },
    example: {
      code: 'score = 78\nif score >= 90:\n    print("금메달")\nelif score >= 70:\n    print("은메달")',
      expectedOutput: '은메달',
      notes: [
        { line: 2, text: '78은 90 미만이라 다음 elif로 넘어가요.' },
        { line: 4, text: '78은 70 이상이라 은메달이 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'score = 82일 때 90 이상은 "A", 80 이상은 "B", 나머지는 "C"를 출력해 보세요.',
      starterCode:
        'score = 82\nif score >= 90:\n    print("A")\n____\n    print("B")\nelse:\n    print("C")',
      missions: [
        { id: 'm1', label: 'elif score >= 80: 작성하기' },
        { id: 'm2', label: 'B 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'elif\\s+score\\s*>=\\s*80\\s*:',
          message: 'elif score >= 80: 으로 B 등급 조건을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'B',
          trim: true,
        },
      ],
      hints: [
        '80점 이상인 조건은 score >= 80이에요.',
        '4번째 줄에 elif score >= 80: 을 적어 주세요.',
        '콜론(:)까지 빠뜨리지 말고 실행해 보세요.',
      ],
      solution:
        'score = 82\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
    },
  },
  {
    id: 'd073',
    day: 73,
    chapter: 3,
    week: 11,
    type: 'learn',
    title: '둘 다 맞아야 통과: and',
    goal: 'and 연산자로 두 조건이 모두 참일 때만 실행되게 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 가지 조건을 **모두** 만족해야 할 때는 사이에 `and`를 써요. 양쪽 중 하나라도 `False`면 전체 결과도 `False`가 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🔑',
          body: '열쇠 2개를 동시에 꽂아야 열리는 보물 금고와 같아요!',
        },
        {
          kind: 'tip',
          body: 'age >= 10 and height >= 120처럼 양쪽에 완전한 비교식을 각각 써 주세요.',
        },
      ],
    },
    example: {
      code: 'has_key = True\nlevel = 5\nif has_key and level >= 5:\n    print("비밀 던전 입장!")',
      expectedOutput: '비밀 던전 입장!',
      notes: [
        { line: 3, text: '열쇠가 있고 레벨도 5 이상이라 둘 다 참이에요.' },
      ],
    },
    practice: {
      instruction:
        'age = 11, ticket = True일 때 age가 10 이상이고(and) ticket이 참이면 "입장 성공!"을 출력해 보세요.',
      starterCode:
        'age = 11\nticket = True\nif ____:\n    print("입장 성공!")',
      missions: [
        { id: 'm1', label: 'and로 두 조건 합치기' },
        { id: 'm2', label: '입장 성공! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'age\\s*>=\\s*10\\s+and\\s+ticket',
          message: 'age >= 10 and ticket 형태로 두 조건을 이어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '입장 성공!',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 조건은 age >= 10, 두 번째 조건은 ticket이에요.',
        '두 조건 사이에 소문자 and를 넣어 이어 주세요.',
        'if age >= 10 and ticket: 으로 완성해 보세요.',
      ],
      solution:
        'age = 11\nticket = True\nif age >= 10 and ticket:\n    print("입장 성공!")',
    },
  },
  {
    id: 'd074',
    day: 74,
    chapter: 3,
    week: 11,
    type: 'learn',
    title: '하나만 맞아도 통과: or',
    goal: 'or 연산자로 두 조건 중 하나라도 참이면 실행되게 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 조건 가운데 **어느 하나만** 참이어도 통과시키고 싶을 때는 `or`를 써요. 둘 다 거짓일 때만 전체가 `False`가 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎟️',
          body: '초대장이 있거나(or) 생일인 친구는 누구나 무료로 들어가는 축제 입구예요!',
        },
        {
          kind: 'tip',
          body: 'day == "토" or day == "일"처럼 각 조건마다 변수 이름을 꼭 다시 적어 주세요.',
        },
      ],
    },
    example: {
      code: 'day = "일"\nif day == "토" or day == "일":\n    print("신나는 주말이에요!")',
      expectedOutput: '신나는 주말이에요!',
      notes: [
        { line: 2, text: '둘 중 day == "일"이 참이라 실행돼요.' },
      ],
    },
    practice: {
      instruction:
        'is_vip = False, has_coupon = True일 때 둘 중 하나라도 참이면 "할인 적용!"을 출력해 보세요.',
      starterCode:
        'is_vip = False\nhas_coupon = True\nif ____:\n    print("할인 적용!")',
      missions: [
        { id: 'm1', label: 'or 연산자로 조건 연결하기' },
        { id: 'm2', label: '할인 적용! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'is_vip\\s+or\\s+has_coupon',
          message: 'is_vip or has_coupon 으로 연결해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '할인 적용!',
          trim: true,
        },
      ],
      hints: [
        '둘 중 하나만 참이어도 실행하려면 or를 써요.',
        'is_vip와 has_coupon 사이에 or를 넣어 주세요.',
        'if is_vip or has_coupon: 으로 완성해 보세요.',
      ],
      solution:
        'is_vip = False\nhas_coupon = True\nif is_vip or has_coupon:\n    print("할인 적용!")',
    },
  },
  {
    id: 'd075',
    day: 75,
    chapter: 3,
    week: 11,
    type: 'learn',
    title: '반대로 뒤집기: not',
    goal: 'not 연산자로 True를 False로, False를 True로 뒤집을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`not`은 참과 거짓을 반대로 뒤집는 연산자예요. `is_rainy`가 `False`일 때 `not is_rainy`는 "비가 오지 않는다"는 뜻으로 `True`가 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🔄',
          body: '동전의 앞면을 뒷면으로, 뒷면을 앞면으로 휙 뒤집어 주는 마법 버튼이에요!',
        },
        {
          kind: 'tip',
          body: 'if not is_locked:처럼 읽으면 "잠겨 있지 않으면"이라고 영어 문장처럼 자연스럽게 읽혀요.',
        },
      ],
    },
    example: {
      code: 'is_locked = False\nif not is_locked:\n    print("상자가 바로 열려요!")',
      expectedOutput: '상자가 바로 열려요!',
      notes: [
        { line: 2, text: 'is_locked가 False라서 not is_locked는 True예요.' },
      ],
    },
    practice: {
      instruction:
        'is_tired = False일 때 피곤하지 않으면(not is_tired) "한 판 더 탐험해요!"를 출력해 보세요.',
      starterCode:
        'is_tired = False\nif ____:\n    print("한 판 더 탐험해요!")',
      missions: [
        { id: 'm1', label: 'not 연산자 사용하기' },
        { id: 'm2', label: '한 판 더 탐험해요! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+not\\s+is_tired\\s*:',
          message: 'if not is_tired: 형태로 작성해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '한 판 더 탐험해요!',
          trim: true,
        },
      ],
      hints: [
        '피곤하지 않다는 뜻은 not is_tired예요.',
        '2번째 줄 빈칸에 not is_tired를 넣어 주세요.',
        'if not is_tired: 로 완성해 실행해 보세요.',
      ],
      solution:
        'is_tired = False\nif not is_tired:\n    print("한 판 더 탐험해요!")',
    },
  },
  {
    id: 'd076',
    day: 76,
    chapter: 3,
    week: 11,
    type: 'review',
    title: '11주차 복습: elif와 and·or·not',
    goal: 'elif와 논리 연산자를 조합해 조건에 맞는 등급을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '11주차에 배운 `elif`, `and`, `or`, `not`을 함께 써 볼 차례예요. 조건을 차근차근 읽고 알맞은 자리에 넣어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '여러 개의 조건 퍼즐 조각을 연결해 똑똑한 판단 기계를 완성하는 복습이에요!',
        },
        {
          kind: 'tip',
          body: '두 조건을 모두 만족해야 하면 and, 둘 중 하나면 or를 골라 써요.',
        },
      ],
    },
    example: {
      code: 'stars = 3\nhints = 0\nif stars == 3 and hints == 0:\n    print("퍼펙트 클리어!")',
      expectedOutput: '퍼펙트 클리어!',
      notes: [
        { line: 3, text: '별 3개이면서 힌트도 0회일 때 퍼펙트예요.' },
      ],
    },
    practice: {
      instruction:
        'coins = 60, level = 4일 때 coins >= 50이고 level >= 3이면 "상점 VIP", 아니면 "일반 탐험가"를 출력해 보세요.',
      starterCode:
        'coins = 60\nlevel = 4\nif ____:\n    print("상점 VIP")\nelse:\n    print("일반 탐험가")',
      missions: [
        { id: 'm1', label: 'and로 coins와 level 조건 모두 검사하기' },
        { id: 'm2', label: '상점 VIP 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'coins\\s*>=\\s*50\\s+and\\s+level\\s*>=\\s*3',
          message: 'coins >= 50 and level >= 3 으로 작성해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '상점 VIP',
          trim: true,
        },
      ],
      hints: [
        '두 조건을 모두 만족해야 하므로 and를 써요.',
        'coins >= 50과 level >= 3을 and로 이어 주세요.',
        'if coins >= 50 and level >= 3: 으로 완성해 보세요.',
      ],
      solution:
        'coins = 60\nlevel = 4\nif coins >= 50 and level >= 3:\n    print("상점 VIP")\nelse:\n    print("일반 탐험가")',
    },
  },
  {
    id: 'd077',
    day: 77,
    chapter: 3,
    week: 11,
    type: 'project',
    title: '놀이: 날씨별 옷차림 추천기',
    goal: '기온과 비 여부에 따라 알맞은 옷차림을 추천해 주는 도우미를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '11주차 놀이 데이예요! 기온과 비 소식을 확인해 반팔, 긴팔, 따뜻한 패딩까지 척척 골라 주는 **날씨별 옷차림 추천기**를 나만의 멘트로 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🌤️',
          body: '아침마다 현관문 앞에서 "오늘은 이 옷이 딱 좋아요!" 하고 알려 주는 기상 캐스터예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 기온 숫자나 추천 문구 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'temp = 24\nrain = False\nprint(f"🌤️ 오늘 기온 {temp}도!")\nif rain:\n    print("우산과 장화를 꼭 챙겨요! ☔")\nelif temp >= 25:\n    print("시원한 반팔과 모자를 써요! 🧢")\nelif temp >= 15:\n    print("가벼운 긴팔이나 가디건이 좋아요! 👕")\nelse:\n    print("따뜻한 외투를 꽁꽁 여며요! 🧥")',
      expectedOutput:
        '🌤️ 오늘 기온 24도!\n가벼운 긴팔이나 가디건이 좋아요! 👕',
      notes: [
        { line: 1, text: '기온을 바꿔 다른 옷차림 추천을 확인해 보세요.' },
        { line: 9, text: '나만의 추천 문구로 바꿔 볼 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 기온(temp)이나 추천 문구를 한 곳 이상 바꿔 나만의 옷차림 추천기를 실행해 보세요!',
      starterCode:
        'temp = 24\nrain = False\nprint(f"🌤️ 오늘 기온 {temp}도!")\nif rain:\n    print("우산과 장화를 꼭 챙겨요! ☔")\nelif temp >= 25:\n    print("시원한 반팔과 모자를 써요! 🧢")\nelif temp >= 15:\n    print("가벼운 긴팔이나 가디건이 좋아요! 👕")\nelse:\n    print("따뜻한 외투를 꽁꽁 여며요! 🧥")',
      missions: [
        { id: 'm1', label: '오류 없이 옷차림 추천기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 temp를 30이나 8로 바꿔 보면 다른 문장이 나와요!',
        '추천 칩을 누르면 기온과 추천 멘트를 쉽게 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에 저장해 보세요.',
      ],
      solution:
        'temp = 30\nrain = False\nprint(f"🌤️ 오늘 기온 {temp}도!")\nif rain:\n    print("우산과 장화를 꼭 챙겨요! ☔")\nelif temp >= 25:\n    print("시원한 반팔과 선글라스를 챙겨요! 😎")\nelif temp >= 15:\n    print("가벼운 긴팔이나 가디건이 좋아요! 👕")\nelse:\n    print("따뜻한 외투를 꽁꽁 여며요! 🧥")',
    },
    project: {
      level: 'remix',
      baseCode:
        'temp = 24\nrain = False\nprint(f"🌤️ 오늘 기온 {temp}도!")\nif rain:\n    print("우산과 장화를 꼭 챙겨요! ☔")\nelif temp >= 25:\n    print("시원한 반팔과 모자를 써요! 🧢")\nelif temp >= 15:\n    print("가벼운 긴팔이나 가디건이 좋아요! 👕")\nelse:\n    print("따뜻한 외투를 꽁꽁 여며요! 🧥")',
      remixSlots: [
        {
          line: 1,
          label: '오늘 기온(도)',
          options: ['30', '18', '5'],
        },
        {
          line: 7,
          label: '더운 날 추천 문구',
          options: [
            '시원한 반팔과 선글라스를 챙겨요! 😎',
            '물통과 반팔로 시원하게 놀아요! 💧',
          ],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🌤️ 날씨별 옷차림 추천기',
      },
    },
  },
];
