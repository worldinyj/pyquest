import type { Lesson } from '@/lib/schema';

/**
 * Chapter 5 · Week 18 (Day 120~126)
 * 개념 계획: 첫 리스트 → 인덱싱/음수 인덱스 → 값 수정 → len()/in → 슬라이싱 / 복습 / 내 최애 간식 TOP 3 카드
 */
export const ch5Week18Lessons: Lesson[] = [
  {
    id: 'd120',
    day: 120,
    chapter: 5,
    week: 18,
    type: 'learn',
    title: '여러 값을 한 줄에: 첫 리스트',
    goal: '대괄호([ ])로 여러 값을 담은 리스트를 만들고 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트는 여러 개의 값을 순서대로 담아 두는 칸막이 상자예요. 대괄호 `[ ]` 안에 값들을 쉼표(`,`)로 나누어 적으면 한 변수에 깔끔하게 보관할 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '🧺',
          body: '과일 여러 개를 한꺼번에 담아 들고 다니는 리스트 시장의 장바구니예요!',
        },
        {
          kind: 'tip',
          body: '리스트에는 문자열, 숫자 등 원하는 값을 순서대로 여러 개 넣을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'fruits = ["사과", "바나나", "딸기"]\nprint(fruits)',
      expectedOutput: "['사과', '바나나', '딸기']",
      notes: [
        { line: 1, text: '대괄호 [ ] 안에 과일 3개를 쉼표로 나눠 담았어요.' },
      ],
    },
    practice: {
      instruction:
        'snacks 리스트에 "쿠키", "초코", "젤리"를 순서대로 저장하고 print(snacks)로 출력해 보세요.',
      starterCode: 'snacks = [____]\nprint(snacks)',
      missions: [
        { id: 'm1', label: 'snacks 리스트에 3가지 간식 저장하기' },
        { id: 'm2', label: '리스트 전체 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert snacks == ["쿠키", "초코", "젤리"]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['쿠키', '초코', '젤리']",
          trim: true,
        },
      ],
      hints: [
        '각 글자는 따옴표로 감싸고 쉼표로 구분해요.',
        '"쿠키", "초코", "젤리" 순서대로 대괄호 안에 넣어 주세요.',
        'snacks = ["쿠키", "초코", "젤리"] 로 완성해 보세요.',
      ],
      solution: 'snacks = ["쿠키", "초코", "젤리"]\nprint(snacks)',
    },
  },
  {
    id: 'd121',
    day: 121,
    chapter: 5,
    week: 18,
    type: 'learn',
    title: '번호표로 꺼내기: 인덱싱과 [-1]',
    goal: '0부터 시작하는 인덱스와 뒤에서 세는 음수 인덱스(-1)로 값을 꺼낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트의 첫 번째 칸은 `0번`, 두 번째 칸은 `1번`이에요. 맨 마지막 칸을 바로 꺼내고 싶을 때는 뒤에서 첫 번째라는 뜻의 `[-1]`을 쓰면 아주 편해요!',
        },
        {
          kind: 'analogy',
          emoji: '🚂',
          body: '0번 칸부터 번호가 붙은 기차에서 원하는 칸 번호를 불러 승객을 데려오는 거예요!',
        },
        {
          kind: 'tip',
          body: '첫 번째는 [0], 마지막은 [-1]! 이 두 가지 번호는 가장 자주 쓰여요.',
        },
      ],
    },
    example: {
      code: 'pets = ["강아지", "고양이", "앵무새"]\nprint(pets[0])\nprint(pets[-1])',
      expectedOutput: '강아지\n앵무새',
      notes: [
        { line: 2, text: '0번 인덱스인 첫 번째 값이 나와요.' },
        { line: 3, text: '-1번 인덱스인 맨 마지막 값이 나와요.' },
      ],
    },
    practice: {
      instruction:
        'colors 리스트에서 첫 번째 색("빨강")과 마지막 색("보라")을 인덱싱으로 꺼내 출력해 보세요.',
      starterCode:
        'colors = ["빨강", "노랑", "파랑", "보라"]\nprint(colors[____])\nprint(colors[____])',
      missions: [
        { id: 'm1', label: '인덱스 0과 -1(또는 3) 사용하기' },
        { id: 'm2', label: '빨강과 보라 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'colors\\[\\s*0\\s*\\][\\s\\S]*colors\\[\\s*(?:-1|3)\\s*\\]',
          message: 'colors[0] 과 colors[-1] 로 첫 값과 끝 값을 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '빨강\n보라',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 칸 번호는 1이 아니라 0이에요.',
        '맨 마지막 칸은 -1(또는 3)로 꺼낼 수 있어요.',
        'colors[0] 과 colors[-1] 로 채워 실행해 보세요.',
      ],
      solution:
        'colors = ["빨강", "노랑", "파랑", "보라"]\nprint(colors[0])\nprint(colors[-1])',
    },
  },
  {
    id: 'd122',
    day: 122,
    chapter: 5,
    week: 18,
    type: 'learn',
    title: '리스트 속 값 바꾸기',
    goal: '인덱스를 지정해 리스트의 특정 칸 값을 새 값으로 교체할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '리스트는 만든 뒤에도 원하는 칸의 내용만 쏙 바꿀 수 있어요. `items[1] = "포도"`처럼 인덱스 위치에 등호(`=`)로 새 값을 넣어 주면 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🔄',
          body: '달걀판 2번 칸에서 오래된 공을 꺼내고 반짝이는 새 구슬로 갈아 끼우는 거예요!',
        },
        {
          kind: 'tip',
          body: '두 번째 칸을 바꿀 때는 번호가 0부터 시작하므로 [1]을 써야 해요.',
        },
      ],
    },
    example: {
      code: 'menu = ["김밥", "떡볶이", "순대"]\nmenu[1] = "라볶이"\nprint(menu)',
      expectedOutput: "['김밥', '라볶이', '순대']",
      notes: [
        { line: 2, text: '1번 칸("떡볶이")이 "라볶이"로 바뀌었어요.' },
      ],
    },
    practice: {
      instruction:
        'scores의 1번 칸(70)을 100으로 바꾼 뒤 scores를 출력해 보세요.',
      starterCode: 'scores = [80, 70, 90]\n____\nprint(scores)',
      missions: [
        { id: 'm1', label: 'scores[1] 값을 100으로 수정하기' },
        { id: 'm2', label: '[80, 100, 90] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert scores == [80, 100, 90]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[80, 100, 90]',
          trim: true,
        },
      ],
      hints: [
        '70은 0번 다음인 1번 인덱스에 들어 있어요.',
        'scores[1] = 100 이라고 적어 주세요.',
        '2번째 줄 빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'scores = [80, 70, 90]\nscores[1] = 100\nprint(scores)',
    },
  },
  {
    id: 'd123',
    day: 123,
    chapter: 5,
    week: 18,
    type: 'learn',
    title: '리스트 길이(len)와 포함(in)',
    goal: 'len()으로 리스트 항목 수를 구하고 in으로 값이 들어 있는지 확인할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`len(리스트)`는 리스트에 값이 몇 개 들어 있는지 알려 줘요. 또 `"별" in bag`처럼 `in`을 쓰면 가방 안에 그 아이템이 있는지 `True`/`False`로 바로 알 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '🎒',
          body: '소풍 가방에 물건이 모두 몇 개인지 세어 보고(len), 도시락이 잘 들어 있는지(in) 확인하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'in은 조건문과 합쳐서 if "열쇠" in bag: 처럼 아주 많이 사용해요.',
        },
      ],
    },
    example: {
      code: 'bag = ["지도", "열쇠", "물통"]\nprint(len(bag))\nprint("열쇠" in bag)',
      expectedOutput: '3\nTrue',
      notes: [
        { line: 2, text: '가방에 물건이 3개 들어 있어 3이 나와요.' },
        { line: 3, text: '"열쇠"가 들어 있어서 True예요.' },
      ],
    },
    practice: {
      instruction:
        'items 리스트의 개수와 "나침반"이 들어 있는지 여부를 차례대로 출력해 보세요.',
      starterCode:
        'items = ["손전등", "나침반", "간식", "밧줄"]\nprint(____)\nprint(____)',
      missions: [
        { id: 'm1', label: 'len(items)와 "나침반" in items 사용하기' },
        { id: 'm2', label: '4와 True 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'len\\s*\\(\\s*items\\s*\\)[\\s\\S]*["\']나침반["\']\\s+in\\s+items',
          message: 'len(items) 와 "나침반" in items 를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '4\nTrue',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 print에는 리스트 길이를 구하는 len(items)를 넣어요.',
        '두 번째 print에는 "나침반" in items 를 넣어 주세요.',
        '두 빈칸을 채운 뒤 실행해 보세요.',
      ],
      solution:
        'items = ["손전등", "나침반", "간식", "밧줄"]\nprint(len(items))\nprint("나침반" in items)',
    },
  },
  {
    id: 'd124',
    day: 124,
    chapter: 5,
    week: 18,
    type: 'learn',
    title: '원하는 구간만 싹둑: 슬라이싱',
    goal: '리스트[시작:끝] 슬라이싱으로 필요한 부분만 잘라 새 리스트로 얻을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`nums[1:4]`처럼 콜론(`:`)을 넣으면 1번 칸부터 **4번 바로 앞(3번)까지** 잘라 새 리스트를 만들어요. `range(1, 4)`처럼 끝 번호는 포함되지 않는답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🍰',
          body: '긴 롤케이크에서 1번 조각부터 3번 조각까지만 예쁘게 잘라 접시에 담는 거예요!',
        },
        {
          kind: 'tip',
          body: '앞 숫자를 비운 [:3]은 처음부터 3개, 뒤 숫자를 비운 [2:]는 2번부터 끝까지를 뜻해요.',
        },
      ],
    },
    example: {
      code: 'nums = [10, 20, 30, 40, 50]\nprint(nums[1:4])\nprint(nums[:2])',
      expectedOutput: '[20, 30, 40]\n[10, 20]',
      notes: [
        { line: 2, text: '1, 2, 3번 칸인 20, 30, 40이 잘려 나와요.' },
        { line: 3, text: '[:2]는 처음 2개(0, 1번 칸)를 꺼내요.' },
      ],
    },
    practice: {
      instruction:
        'days 리스트에서 평일 앞 3일(["월", "화", "수"])을 슬라이싱해 출력해 보세요.',
      starterCode: 'days = ["월", "화", "수", "목", "금"]\nprint(days[____])',
      missions: [
        { id: 'm1', label: '슬라이싱(:3 또는 0:3) 사용하기' },
        { id: 'm2', label: "['월', '화', '수'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'days\\[\\s*0?\\s*:\\s*3\\s*\\]',
          message: 'days[:3] 또는 days[0:3] 으로 슬라이싱해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['월', '화', '수']",
          trim: true,
        },
      ],
      hints: [
        '0번, 1번, 2번 칸까지 자르려면 끝 번호를 3으로 적어요.',
        'days[:3] 또는 days[0:3] 이라고 써 주세요.',
        '빈칸을 :3 으로 채우고 실행해 보세요.',
      ],
      solution: 'days = ["월", "화", "수", "목", "금"]\nprint(days[:3])',
    },
  },
  {
    id: 'd125',
    day: 125,
    chapter: 5,
    week: 18,
    type: 'review',
    title: '18주차 복습: 리스트 인덱싱·슬라이싱',
    goal: '리스트 값 수정, 슬라이싱, len()을 조합해 원하는 결과를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '18주차에 배운 리스트 만들기, 값 바꾸기, 슬라이싱, `len()`을 복습해요. 팀원 명단에서 한 명을 교체하고 앞 2명을 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⚽',
          body: '축구 출전 명단에서 선수를 한 명 교체하고 선발 멤버를 발표하는 거예요!',
        },
        {
          kind: 'tip',
          body: '리스트 번호는 항상 0부터 시작하고, [:2]는 앞 2개를 뜻해요.',
        },
      ],
    },
    example: {
      code: 'team = ["파이", "별이", "하늘"]\nteam[0] = "캡틴파이"\nprint(team[:2], len(team))',
      expectedOutput: "['캡틴파이', '별이'] 3",
      notes: [
        { line: 2, text: '0번 칸을 새 이름으로 바꿨어요.' },
      ],
    },
    practice: {
      instruction:
        'heroes 리스트의 마지막 칸("바다")을 "우주"로 바꾼 뒤, 뒤 2명(heroes[1:])을 출력해 보세요.',
      starterCode: 'heroes = ["파이", "구름", "바다"]\n____\nprint(heroes[____])',
      missions: [
        { id: 'm1', label: '마지막 항목을 "우주"로 수정하고 슬라이싱하기' },
        { id: 'm2', label: "['구름', '우주'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert heroes == ["파이", "구름", "우주"]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['구름', '우주']",
          trim: true,
        },
      ],
      hints: [
        '마지막 칸은 heroes[-1] = "우주" (또는 heroes[2] = "우주")로 바꿔요.',
        '1번 칸부터 끝까지 자르려면 heroes[1:]을 써요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'heroes = ["파이", "구름", "바다"]\nheroes[-1] = "우주"\nprint(heroes[1:])',
    },
  },
  {
    id: 'd126',
    day: 126,
    chapter: 5,
    week: 18,
    type: 'project',
    title: '놀이: 내 최애 간식 TOP 3 카드',
    goal: '리스트 인덱싱으로 1위~3위 간식 순위 카드를 꾸며 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '18주차 놀이 데이예요! 내가 좋아하는 간식 3가지를 리스트에 담고, 인덱싱으로 멋진 **최애 간식 TOP 3 카드**를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🧁',
          body: '우리 집 냉장고 문에 붙여 두는 나만의 간식 랭킹 포스터예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 주인 이름이나 1위 간식 중 한 곳만 바꿔 실행해도 미션 통과예요.',
        },
      ],
    },
    example: {
      code: 'owner = "파이"\nfirst = "딸기 케이크"\ntop3 = [first, "초코 쿠키", "바나나 우유"]\nprint(f"🧁 {owner}의 최애 간식 TOP {len(top3)}!")\nprint(f"🥇 1위: {top3[0]}")\nprint(f"🥈 2위: {top3[1]}")\nprint(f"🥉 3위: {top3[-1]}")',
      expectedOutput:
        '🧁 파이의 최애 간식 TOP 3!\n🥇 1위: 딸기 케이크\n🥈 2위: 초코 쿠키\n🥉 3위: 바나나 우유',
      notes: [
        { line: 1, text: '간식 카드의 주인 이름을 바꿔 보세요.' },
        { line: 2, text: '내가 제일 좋아하는 1위 간식을 적어 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 주인 이름(owner)이나 1위 간식(first) 중 한 곳 이상을 바꿔 나만의 간식 TOP 3 카드를 완성해 보세요!',
      starterCode:
        'owner = "파이"\nfirst = "딸기 케이크"\ntop3 = [first, "초코 쿠키", "바나나 우유"]\nprint(f"🧁 {owner}의 최애 간식 TOP {len(top3)}!")\nprint(f"🥇 1위: {top3[0]}")\nprint(f"🥈 2위: {top3[1]}")\nprint(f"🥉 3위: {top3[-1]}")',
      missions: [
        { id: 'm1', label: '오류 없이 간식 TOP 3 카드 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 owner나 2번째 줄 first를 내 취향대로 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 1위 간식을 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'owner = "민지"\nfirst = "민트 아이스크림"\ntop3 = [first, "초코 쿠키", "바나나 우유"]\nprint(f"🧁 {owner}의 최애 간식 TOP {len(top3)}!")\nprint(f"🥇 1위: {top3[0]}")\nprint(f"🥈 2위: {top3[1]}")\nprint(f"🥉 3위: {top3[-1]}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'owner = "파이"\nfirst = "딸기 케이크"\ntop3 = [first, "초코 쿠키", "바나나 우유"]\nprint(f"🧁 {owner}의 최애 간식 TOP {len(top3)}!")\nprint(f"🥇 1위: {top3[0]}")\nprint(f"🥈 2위: {top3[1]}")\nprint(f"🥉 3위: {top3[-1]}")',
      remixSlots: [
        {
          line: 1,
          label: '주인 이름',
          options: ['민지', '준서', '별빛탐험가'],
        },
        {
          line: 2,
          label: '1위 간식',
          options: ['민트 아이스크림', '치즈 떡볶이', '달콤 와플'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🧁 내 최애 간식 TOP 3 카드',
      },
    },
  },
];
