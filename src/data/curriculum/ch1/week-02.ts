import type { Lesson } from '@/lib/schema';

/**
 * Chapter 1 · Week 2 (Day 8~14)
 * 개념 계획: 이스케이프(\n) → 글자 이어 붙이기 → 글자 곱하기(*) → 글자 그림(ASCII) → 나만의 문장 / 복습 / 응원 메시지
 */
export const ch1Week02Lessons: Lesson[] = [
  {
    id: 'd008',
    day: 8,
    chapter: 1,
    week: 2,
    type: 'learn',
    title: '줄 바꾸기 마법 \\n',
    goal: '문자열 안에 \\n을 넣어 한 번의 print로 줄을 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '문자열 안에 `\\n`을 넣으면 그 자리에서 바로 다음 줄로 내려가요. `print()`를 여러 번 쓰지 않고도 여러 줄을 깔끔하게 출력할 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '↩️',
          body: '`\\n`은 키보드의 엔터(Enter) 키를 글자 속에 숨겨 둔 비밀 버튼이에요!',
        },
        {
          kind: 'tip',
          body: '슬래시(/)가 아니라 역슬래시(\\)와 소문자 n을 붙여 써야 줄이 바뀌어요.',
        },
      ],
    },
    example: {
      code: 'print("사과\\n바나나\\n딸기")',
      expectedOutput: '사과\n바나나\n딸기',
      notes: [
        { line: 1, text: '\\n이 있는 곳마다 줄이 바뀌어 3줄로 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'print()를 한 번만 쓰고 \\n을 사용해 첫 줄에 아침, 둘째 줄에 점심, 셋째 줄에 저녁을 출력해 보세요.',
      starterCode: 'print("아침____점심____저녁")',
      missions: [
        { id: 'm1', label: '문자열 안에 \\n 사용하기' },
        { id: 'm2', label: '아침, 점심, 저녁을 세 줄로 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\\\n',
          message: '줄을 바꾸는 \\n을 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '아침\n점심\n저녁',
          trim: true,
        },
      ],
      hints: [
        '빈칸 ____ 자리에 줄 바꾸기 기호를 넣어 보세요.',
        '역슬래시(\\)와 n을 붙인 \\n을 두 군데 모두 넣어 주세요.',
        'print("아침\\n점심\\n저녁") 처럼 적어 보세요.',
      ],
      solution: 'print("아침\\n점심\\n저녁")',
    },
  },
  {
    id: 'd009',
    day: 9,
    chapter: 1,
    week: 2,
    type: 'learn',
    title: '글자 이어 붙이기 (+)',
    goal: '+ 기호로 두 문자열을 하나로 이어 붙일 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '문자열 사이에 `+`를 쓰면 두 글자 묶음이 찰싹 달라붙어 하나가 돼요. 띄어쓰기가 필요하면 문자열 안에 빈칸을 넣어 주어야 해요.',
        },
        {
          kind: 'analogy',
          emoji: '🚂',
          body: '`+`는 기차 칸과 기차 칸을 연결 고리로 이어 붙이는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '"+ "처럼 따옴표 안에 띄어쓰기를 넣지 않으면 두 단어가 딱 붙어서 나와요.',
        },
      ],
    },
    example: {
      code: 'print("파이" + " " + "탐험대")\nprint("코딩" + "꿀잼!")',
      expectedOutput: '파이 탐험대\n코딩꿀잼!',
      notes: [
        { line: 1, text: '가운데 " "를 더해 띄어쓰기를 넣었어요.' },
        { line: 2, text: '빈칸 없이 더하면 두 글자가 바로 붙어요.' },
      ],
    },
    practice: {
      instruction:
        '+ 기호로 문자열을 이어 붙여 화면에 파이썬 친구가 나오게 만들어 보세요.',
      starterCode: 'print("파이썬" ____ "친구")',
      missions: [
        { id: 'm1', label: '+ 기호로 문자열 이어 붙이기' },
        { id: 'm2', label: '화면에 파이썬 친구 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\+',
          message: '+ 기호를 사용해 문자열을 이어 붙여 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이썬 친구',
          trim: true,
        },
      ],
      hints: [
        '"파이썬"과 "친구" 사이에 띄어쓰기 한 칸도 함께 이어 붙여야 해요.',
        '"파이썬" + " " + "친구" 처럼 가운데에 빈칸 문자열을 넣어 보세요.',
        'print("파이썬" + " " + "친구") 를 입력해 실행해 보세요.',
      ],
      solution: 'print("파이썬" + " " + "친구")',
    },
  },
  {
    id: 'd010',
    day: 10,
    chapter: 1,
    week: 2,
    type: 'learn',
    title: '글자 여러 번 곱하기 (*)',
    goal: '문자열에 숫자를 곱해 같은 글자를 여러 번 반복 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '문자열 뒤에 `*`와 숫자를 쓰면 그 글자를 숫자만큼 여러 번 반복해 줘요. 별이나 하트 같은 장식 줄을 손쉽게 만들 때 아주 편리해요.',
        },
        {
          kind: 'analogy',
          emoji: '🪆',
          body: '도장을 한 번 꾹 찍는 대신 `* 5`로 다섯 번 연속 찍어 주는 마법 도장이에요!',
        },
        {
          kind: 'tip',
          body: '곱하는 숫자는 따옴표 없이 써야 해요. "★" * "5"는 오류가 나요!',
        },
      ],
    },
    example: {
      code: 'print("★" * 5)\nprint("하" * 3 + "!")',
      expectedOutput: '★★★★★\n하하하!',
      notes: [
        { line: 1, text: '별 모양을 5번 반복해서 출력해요.' },
        { line: 2, text: '반복한 글자 뒤에 느낌표를 이어 붙였어요.' },
      ],
    },
    practice: {
      instruction:
        '* 기호를 사용해 첫 줄에 ♥를 6번, 둘째 줄에 야호!를 3번 반복 출력해 보세요.',
      starterCode: 'print("♥" * ____)\nprint("야호!" * ____)',
      missions: [
        { id: 'm1', label: '* 기호로 문자열 반복하기' },
        { id: 'm2', label: '♥ 6개와 야호! 3번 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\*',
          message: '* 기호로 글자를 곱해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '♥♥♥♥♥♥\n야호!야호!야호!',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸에는 6, 두 번째 빈칸에는 3을 넣어 보세요.',
        '숫자에는 따옴표를 붙이지 않고 그대로 6, 3만 적어요.',
        'print("♥" * 6) 과 print("야호!" * 3) 으로 완성해 보세요.',
      ],
      solution: 'print("♥" * 6)\nprint("야호!" * 3)',
    },
  },
  {
    id: 'd011',
    day: 11,
    chapter: 1,
    week: 2,
    type: 'learn',
    title: '글자로 그림 그리기',
    goal: '기호와 빈칸을 맞춰 간단한 글자 그림(ASCII 아트)을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '키보드 기호와 빈칸을 여러 줄로 쌓으면 귀여운 그림을 그릴 수 있어요. 이런 글자 그림을 아스키(ASCII) 아트라고 불러요.',
        },
        {
          kind: 'analogy',
          emoji: '🎨',
          body: '모눈종이에 한 칸씩 색칠해 픽셀 그림을 그리는 것과 똑같아요!',
        },
        {
          kind: 'tip',
          body: '앞쪽 빈칸 개수가 맞아야 모양이 삐뚤어지지 않아요.',
        },
      ],
    },
    example: {
      code: 'print("  *  ")\nprint(" *** ")\nprint("*****")',
      expectedOutput: '  *  \n *** \n*****',
      notes: [
        { line: 1, text: '별 1개를 가운데에 놓기 위해 양쪽에 빈칸을 넣었어요.' },
        { line: 3, text: '맨 아래는 별 5개로 삼각형 바닥을 만들었어요.' },
      ],
    },
    practice: {
      instruction:
        '아래 3줄 별 계단의 빠진 세 번째 줄을 채워 *, **, *** 모양을 완성해 보세요.',
      starterCode: 'print("*")\nprint("**")\n# 세 번째 줄에 * 3개를 출력해 보세요',
      missions: [
        { id: 'm1', label: 'print를 3줄 사용해 그림 만들기' },
        { id: 'm2', label: '별 1개, 2개, 3개 계단 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\([\\s\\S]*print\\([\\s\\S]*print\\(',
          message: 'print()를 세 줄로 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '*\n**\n***',
          trim: true,
        },
      ],
      hints: [
        '3번째 줄에 별(*) 3개를 출력하는 print를 추가해 보세요.',
        'print("***") 또는 print("*" * 3) 둘 다 똑같이 동작해요.',
        '세 번째 줄에 print("***")를 적고 실행해 보세요.',
      ],
      solution: 'print("*")\nprint("**")\nprint("***")',
    },
  },
  {
    id: 'd012',
    day: 12,
    chapter: 1,
    week: 2,
    type: 'learn',
    title: '쉼표로 나만의 문장 만들기',
    goal: 'print() 안에서 쉼표(,)로 여러 조각을 띄어쓰기하며 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`print()` 안에 여러 값을 쉼표(`,`)로 나누어 넣으면 파이썬이 자동으로 한 칸씩 띄워서 출력해 줘요. `+`처럼 빈칸을 따로 넣지 않아도 돼서 아주 편해요.',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '쉼표는 단어 조각들 사이에 예쁜 간격을 자동으로 넣어 주는 맞춤 자예요!',
        },
        {
          kind: 'tip',
          body: '쉼표는 따옴표 바깥에 적어야 단어 사이를 나누어 줘요.',
        },
      ],
    },
    example: {
      code: 'print("오늘", "날씨", "맑음!")\nprint("파이", "레벨", "업!")',
      expectedOutput: '오늘 날씨 맑음!\n파이 레벨 업!',
      notes: [
        { line: 1, text: '단어 세 개가 자동으로 한 칸씩 띄어져 출력돼요.' },
        { line: 2, text: '쉼표만 넣어도 깔끔한 문장이 완성돼요.' },
      ],
    },
    practice: {
      instruction:
        'print() 안에서 쉼표(,)를 사용해 나는 멋진 코딩 탐험가!를 출력해 보세요.',
      starterCode: 'print("나는" ____ "멋진" ____ "코딩 탐험가!")',
      missions: [
        { id: 'm1', label: 'print() 안에서 쉼표(,) 사용하기' },
        { id: 'm2', label: '화면에 나는 멋진 코딩 탐험가! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\([^)]*,[^)]*\\)',
          message: '단어 사이를 쉼표(,)로 나누어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '나는 멋진 코딩 탐험가!',
          trim: true,
        },
      ],
      hints: [
        '빈칸 ____ 자리에 쉼표(,)를 넣으면 자동으로 한 칸 띄어져요.',
        '"나는", "멋진", "코딩 탐험가!" 순서로 쉼표를 넣어 보세요.',
        'print("나는", "멋진", "코딩 탐험가!") 로 고쳐 보세요.',
      ],
      solution: 'print("나는", "멋진", "코딩 탐험가!")',
    },
  },
  {
    id: 'd013',
    day: 13,
    chapter: 1,
    week: 2,
    type: 'review',
    title: '2주차 복습: 글자 꾸미기 달인',
    goal: '\\n, +, *, 쉼표를 함께 써서 멋진 배너를 완성해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '2주차에 배운 줄 바꾸기(`\\n`), 이어 붙이기(`+`), 반복(`*`), 쉼표(`,`)를 섞어 쓰면 멋진 배너를 금세 만들 수 있어요. 빈칸을 채워 응원 배너를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎏',
          body: '여러 색종이를 이어 붙여 교실 게시판에 거는 축하 현수막을 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: '기호 개수가 예시와 똑같은지 실행 결과에서 한 번 더 확인해 보세요.',
        },
      ],
    },
    example: {
      code: 'print("=" * 8)\nprint("안녕", "파이!")\nprint("=" * 8)',
      expectedOutput: '========\n안녕 파이!\n========',
      notes: [
        { line: 1, text: '= 기호를 8번 반복해 위쪽 테두리를 만들었어요.' },
        { line: 2, text: '쉼표로 띄어쓰기해 문장을 출력했어요.' },
      ],
    },
    practice: {
      instruction:
        '위아래에 -를 10번 반복하고, 가운데 줄에 파이 탐험대 최고!를 출력해 배너를 완성해 보세요.',
      starterCode: 'print("-" * ____)\nprint("파이" ____ "탐험대" ____ "최고!")\nprint("-" * ____)',
      missions: [
        { id: 'm1', label: '* 기호로 테두리 줄 만들기' },
        { id: 'm2', label: '3줄 배너 정확히 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\*',
          message: '* 기호로 -를 10번 반복해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '----------\n파이 탐험대 최고!\n----------',
          trim: true,
        },
      ],
      hints: [
        '첫째 줄과 셋째 줄 빈칸에는 숫자 10을 넣어 보세요.',
        '가운데 줄 빈칸에는 쉼표(,)를 넣으면 단어 사이가 자동으로 띄어져요.',
        'print("-" * 10), print("파이", "탐험대", "최고!"), print("-" * 10)으로 완성해 보세요.',
      ],
      solution:
        'print("-" * 10)\nprint("파이", "탐험대", "최고!")\nprint("-" * 10)',
    },
  },
  {
    id: 'd014',
    day: 14,
    chapter: 1,
    week: 2,
    type: 'project',
    title: '응원 메시지 카드',
    goal: '문자열 반복(*)과 print()로 친구에게 보낼 응원 카드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '이번 주에 배운 `*` 장식 줄과 `print()`로 따뜻한 응원 메시지 카드를 만들어 봐요! 먼저 ② 예시에서 원본 작품을 실행해 보고, ③ 실습에서 한 곳만 바꿔 보세요.',
        },
        {
          kind: 'analogy',
          emoji: '💌',
          body: '친구 책상 위에 살며시 올려 두는 반짝반짝 응원 편지 같아요!',
        },
        {
          kind: 'tip',
          body: '장식 기호나 응원 문구 중 하나만 바꿔도 멋진 내 작품이 완성돼요.',
        },
      ],
    },
    example: {
      code: 'print("⭐" * 10)\nprint("To. 멋진 나의 친구에게")\nprint("오늘도 넌 정말 잘하고 있어!")\nprint("From. 파이 탐험가")\nprint("⭐" * 10)',
      expectedOutput:
        '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐\nTo. 멋진 나의 친구에게\n오늘도 넌 정말 잘하고 있어!\nFrom. 파이 탐험가\n⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐',
      notes: [
        { line: 1, text: '별 이모지를 10번 반복해 예쁜 테두리를 만들었어요.' },
        { line: 3, text: '응원하고 싶은 마음을 자유롭게 바꿔 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄에서 받는 사람, 응원 한마디, 보내는 사람 중 한 곳 이상을 바꿔 나만의 응원 카드를 완성해 보세요!',
      starterCode:
        'print("⭐" * 10)\nprint("To. 멋진 나의 친구에게")\nprint("오늘도 넌 정말 잘하고 있어!")\nprint("From. 파이 탐험가")\nprint("⭐" * 10)',
      missions: [
        { id: 'm1', label: '오류 없이 응원 카드 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 응원으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '2, 3, 4번째 줄 중 하나를 골라 원하는 말로 바꿔 보세요.',
        '에디터 아래 칩을 콕 눌러서 바로 바꿀 수도 있어요.',
        '한 곳을 바꾼 뒤 ▶ 실행 → ✔ 제출을 누르고 갤러리에 저장해 보세요!',
      ],
      solution:
        'print("⭐" * 10)\nprint("To. 사랑하는 우리 가족에게")\nprint("오늘도 넌 정말 잘하고 있어!")\nprint("From. 파이 탐험가")\nprint("⭐" * 10)',
    },
    project: {
      level: 'remix',
      baseCode:
        'print("⭐" * 10)\nprint("To. 멋진 나의 친구에게")\nprint("오늘도 넌 정말 잘하고 있어!")\nprint("From. 파이 탐험가")\nprint("⭐" * 10)',
      remixSlots: [
        {
          line: 2,
          label: '받는 사람',
          options: [
            'To. 사랑하는 우리 가족에게',
            'To. 내 단짝 친구에게',
            'To. 미래의 나에게',
          ],
        },
        {
          line: 3,
          label: '응원 한마디',
          options: [
            '천천히 해도 괜찮아, 응원해! 🍀',
            '오늘 하루도 행복 가득하길! 🌈',
            '넌 뭐든 해낼 수 있어! 🚀',
          ],
        },
        {
          line: 4,
          label: '보내는 사람',
          options: [
            'From. 코딩 천재 탐험가',
            'From. 너의 든든한 응원단',
            'From. 반짝이는 파이',
          ],
        },
      ],
      showcase: {
        kind: 'text',
        title: '반짝반짝 응원 카드',
      },
    },
  },
];
