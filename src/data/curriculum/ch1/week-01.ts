import type { Lesson } from '@/lib/schema';

/**
 * Chapter 1 · Week 1 (Day 1~7)
 * 개념 계획: print 출력 → 문자열 따옴표 → 여러 줄 출력 → 주석 → 오류 읽기 / 복습 / 자기소개 카드
 */
export const ch1Week01Lessons: Lesson[] = [
  {
    id: 'd001',
    day: 1,
    chapter: 1,
    week: 1,
    type: 'learn',
    title: '화면에 글자 보여주기',
    goal: 'print로 화면에 원하는 글자를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서 `print()`는 화면에 글자를 보여 주는 명령이에요. 괄호 안에 따옴표로 감싼 글자를 넣으면 컴퓨터가 그대로 말해 줘요.',
        },
        {
          kind: 'analogy',
          emoji: '🦜',
          body: '`print()`는 내가 한 말을 그대로 따라 말해 주는 앵무새와 같아요!',
        },
        {
          kind: 'tip',
          body: '글자 앞뒤에 큰따옴표(" ")를 꼭 짝지어 주세요.',
        },
      ],
    },
    example: {
      code: '# 화면에 인사를 출력해요\nprint("안녕, 파이썬!")',
      expectedOutput: '안녕, 파이썬!',
      notes: [
        { line: 1, text: '#으로 시작하는 줄은 사람이 읽는 메모예요.' },
        { line: 2, text: 'print() 안에 넣은 글자가 화면에 나와요.' },
      ],
    },
    practice: {
      instruction: '빈칸을 채워서 화면에 안녕, 파이!가 나오게 만들어 보세요.',
      starterCode: 'print("____")',
      missions: [
        { id: 'm1', label: 'print() 명령 사용하기' },
        { id: 'm2', label: '화면에 안녕, 파이! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\(',
          message: 'print()를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '안녕, 파이!',
          trim: true,
        },
      ],
      hints: [
        'print() 괄호 안의 빈칸을 우리가 원하는 인사로 바꿔 보세요.',
        '____ 자리에 안녕, 파이!를 넣으면 돼요. 느낌표까지 정확히 써 볼까요?',
        'print("안녕, 파이!") 처럼 따옴표 안에 글자를 넣어 보세요.',
      ],
      solution: 'print("안녕, 파이!")',
    },
    reward: {
      badgeId: 'first-print',
    },
  },
  {
    id: 'd002',
    day: 2,
    chapter: 1,
    week: 1,
    type: 'learn',
    title: '따옴표로 글자 감싸기',
    goal: '큰따옴표와 작은따옴표로 문자열을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서 글자 묶음을 문자열이라고 불러요. 문자열은 큰따옴표(" ")나 작은따옴표(\' \')로 양쪽을 감싸서 만들어요.',
        },
        {
          kind: 'analogy',
          emoji: '🎁',
          body: '따옴표는 글자를 예쁘게 싸는 선물 포장지 같아요. 앞뒤 포장지 모양이 같아야 해요!',
        },
        {
          kind: 'tip',
          body: '큰따옴표로 시작했으면 큰따옴표로, 작은따옴표로 시작했으면 작은따옴표로 닫아 주세요.',
        },
      ],
    },
    example: {
      code: 'print("파이 탐험대")\nprint(\'출발해요!\')',
      expectedOutput: '파이 탐험대\n출발해요!',
      notes: [
        { line: 1, text: '큰따옴표로 감싼 문자열이에요.' },
        { line: 2, text: '작은따옴표로 감싸도 똑같이 출력돼요.' },
      ],
    },
    practice: {
      instruction: '따옴표 짝이 맞도록 고쳐서 파이썬 최고를 출력해 보세요.',
      starterCode: 'print("파이썬 최고\')',
      missions: [
        { id: 'm1', label: '따옴표 짝을 맞춰 문자열 만들기' },
        { id: 'm2', label: '화면에 파이썬 최고 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\((["\']).*\\1\\)',
          message: '앞뒤 따옴표 모양을 똑같이 맞춰 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이썬 최고',
          trim: true,
        },
      ],
      hints: [
        '글자 앞쪽 따옴표와 뒤쪽 따옴표 모양이 서로 다른지 살펴보세요.',
        '앞이 큰따옴표(")라면 뒤도 큰따옴표(")로 바꿔 주어야 해요.',
        'print("파이썬 최고") 또는 print(\'파이썬 최고\')로 고쳐 보세요.',
      ],
      solution: 'print("파이썬 최고")',
    },
  },
  {
    id: 'd003',
    day: 3,
    chapter: 1,
    week: 1,
    type: 'learn',
    title: '여러 줄로 말하기',
    goal: 'print를 여러 번 써서 여러 줄을 차례대로 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`print()`를 한 줄씩 여러 번 쓰면 위에서 아래로 차례대로 실행돼요. 줄마다 하고 싶은 말을 나누어 적으면 읽기 편한 출력이 만들어져요.',
        },
        {
          kind: 'analogy',
          emoji: '🪜',
          body: '컴퓨터는 사다리를 한 칸씩 내려가듯 첫 번째 줄부터 순서대로 읽어요.',
        },
        {
          kind: 'tip',
          body: '한 줄에 print()를 하나씩 적으면 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'print("1단계: 준비!")\nprint("2단계: 시작!")\nprint("3단계: 출발!")',
      expectedOutput: '1단계: 준비!\n2단계: 시작!\n3단계: 출발!',
      notes: [
        { line: 1, text: '가장 먼저 실행되는 첫 번째 줄이에요.' },
        { line: 3, text: '마지막으로 세 번째 줄이 출력돼요.' },
      ],
    },
    practice: {
      instruction: 'print를 두 줄 써서 첫 줄에 안녕, 둘째 줄에 파이를 출력해 보세요.',
      starterCode: 'print("안녕")\n# 아래에 두 번째 print를 적어 보세요',
      missions: [
        { id: 'm1', label: '첫 번째 줄에 안녕 출력하기' },
        { id: 'm2', label: '두 번째 줄에 파이 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'stdoutIncludes',
          text: '안녕',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '안녕\n파이',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 줄 아래에 print()를 한 번 더 써 보세요.',
        '두 번째 print() 안에는 따옴표로 감싼 파이를 넣어 주세요.',
        '두 번째 줄에 print("파이")를 적고 실행해 보세요.',
      ],
      solution: 'print("안녕")\nprint("파이")',
    },
  },
  {
    id: 'd004',
    day: 4,
    chapter: 1,
    week: 1,
    type: 'learn',
    title: '코드에 메모 남기기',
    goal: '# 주석을 써서 실행되지 않는 메모를 남길 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '줄 앞에 `#`을 붙이면 컴퓨터는 그 줄을 건너뛰어요. 이것을 주석이라고 하며, 나중에 코드를 다시 읽을 나를 위해 설명을 적어 둘 때 써요.',
        },
        {
          kind: 'analogy',
          emoji: '📝',
          body: '주석은 공책 옆에 붙여 두는 작은 포스트잇 메모 같아요. 컴퓨터 눈에는 투명해서 실행되지 않아요!',
        },
        {
          kind: 'tip',
          body: '따옴표 안에 있는 #은 주석이 아니라 글자 그대로 출력돼요.',
        },
      ],
    },
    example: {
      code: '# 오늘의 응원 메시지예요\nprint("화이팅!")\n# print("이 줄은 숨겨졌어요")',
      expectedOutput: '화이팅!',
      notes: [
        { line: 1, text: '#으로 시작해서 화면에 나오지 않아요.' },
        { line: 2, text: '실제로 화면에 출력되는 줄이에요.' },
        { line: 3, text: '코드 앞에 #을 붙이면 잠시 꺼 둘 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '첫 줄에 # 메모를 남기고, 두 번째 줄이 화면에 나오지 않게 주석으로 숨겨 오늘도 성공!만 출력해 보세요.',
      starterCode: '# 나의 메모\nprint("숨길 줄")\nprint("오늘도 성공!")',
      missions: [
        { id: 'm1', label: '코드에 # 주석 사용하기' },
        { id: 'm2', label: '화면에 오늘도 성공!만 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '#',
          message: '#을 붙여서 주석을 만들어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '오늘도 성공!',
          trim: true,
        },
      ],
      hints: [
        '화면에 나오면 안 되는 줄이 어느 줄인지 살펴보세요.',
        '2번째 줄 print("숨길 줄") 맨 앞에 #을 붙이면 실행되지 않아요.',
        '# print("숨길 줄") 처럼 고친 뒤 실행해 보세요.',
      ],
      solution: '# 나의 메모\n# print("숨길 줄")\nprint("오늘도 성공!")',
    },
  },
  {
    id: 'd005',
    day: 5,
    chapter: 1,
    week: 1,
    type: 'learn',
    title: '오류 메시지 읽어 보기',
    goal: '오류가 난 줄 번호와 안내를 보고 print 오타를 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '코드에 작은 오타가 있으면 파이썬이 몇 번째 줄이 이상한지 알려 줘요. 오류 메시지는 혼내는 말이 아니라 어디를 고치면 되는지 알려 주는 친절한 힌트예요.',
        },
        {
          kind: 'analogy',
          emoji: '🔍',
          body: '오류 메시지는 보물찾기에서 "2번째 줄을 살펴봐!"라고 알려 주는 나침반이에요.',
        },
        {
          kind: 'tip',
          body: '파이썬 명령어는 영어 대소문자를 구별해요. Print가 아니라 소문자 print로 써야 해요!',
        },
      ],
    },
    example: {
      code: '# 소문자 print와 괄호 짝을 확인해요\nprint("오류도 괜찮아!")',
      expectedOutput: '오류도 괜찮아!',
      notes: [
        { line: 1, text: '오타가 없는지 실행해 보며 확인해요.' },
        { line: 2, text: 'print는 모두 소문자로 적어야 해요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드를 먼저 실행해 오류 안내를 읽어 본 뒤, 오타를 고쳐서 파이썬 탐험 성공!을 출력해 보세요.',
      starterCode: 'Print("파이썬 탐험 성공!")',
      missions: [
        { id: 'm1', label: '소문자 print()로 고치기' },
        { id: 'm2', label: '화면에 파이썬 탐험 성공! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\bprint\\(',
          message: '대문자 Print 대신 소문자 print를 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이썬 탐험 성공!',
          trim: true,
        },
      ],
      hints: [
        '먼저 ▶ 실행을 눌러 어떤 오류 안내가 나오는지 확인해 보세요.',
        'Print의 맨 앞 글자 P가 대문자라서 파이썬이 몰라보고 있어요.',
        'Print를 소문자 print로 바꿔 print("파이썬 탐험 성공!")으로 고쳐 보세요.',
      ],
      solution: 'print("파이썬 탐험 성공!")',
    },
  },
  {
    id: 'd006',
    day: 6,
    chapter: 1,
    week: 1,
    type: 'review',
    title: '1주차 복습: 인사의 숲 정비',
    goal: 'print, 따옴표, 주석, 오류 고치기를 한 번에 복습해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '벌써 1주차를 다 배웠어요! 이번 주에 배운 `print()`, 따옴표 짝, 여러 줄 출력, `#` 주석을 총동원해 고장 난 코드를 고쳐 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛠️',
          body: '탐험 배를 출발시키기 전에 나사 두 개를 딱 맞게 조이는 정비 시간이에요!',
        },
        {
          kind: 'tip',
          body: '괄호 ( ) 와 따옴표 " " 가 모두 짝이 맞는지 한 줄씩 천천히 확인해 보세요.',
        },
      ],
    },
    example: {
      code: '# 1주차 복습 예시\nprint("준비 완료!")\nprint("인사의 숲 출발!")',
      expectedOutput: '준비 완료!\n인사의 숲 출발!',
      notes: [
        { line: 1, text: '주석으로 코드 설명을 남겼어요.' },
        { line: 2, text: '첫째 줄 출력이에요.' },
        { line: 3, text: '둘째 줄 출력이에요.' },
      ],
    },
    practice: {
      instruction:
        '오류가 숨어 있는 2줄을 고쳐서 첫 줄에 1주차 완료!, 둘째 줄에 파이 최고!가 나오게 만들어 보세요.',
      starterCode: '# 1주차 복습 미션\nprnt("1주차 완료!")\nprint("파이 최고!\')',
      missions: [
        { id: 'm1', label: '주석(#) 유지하기' },
        { id: 'm2', label: '첫 줄에 1주차 완료! 출력하기' },
        { id: 'm3', label: '둘째 줄에 파이 최고! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '#',
          message: '첫 줄의 # 주석은 그대로 두어도 좋아요!',
        },
        {
          missionId: 'm2',
          type: 'stdoutIncludes',
          text: '1주차 완료!',
        },
        {
          missionId: 'm3',
          type: 'stdoutEquals',
          expected: '1주차 완료!\n파이 최고!',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄의 명령어 철자와 3번째 줄의 따옴표 짝을 각각 살펴보세요.',
        'prnt에는 i가 빠져 있고, 3번째 줄 끝 따옴표가 작은따옴표(\')로 되어 있어요.',
        'print("1주차 완료!") 와 print("파이 최고!") 로 고쳐 보세요.',
      ],
      solution: '# 1주차 복습 미션\nprint("1주차 완료!")\nprint("파이 최고!")',
    },
  },
  {
    id: 'd007',
    day: 7,
    chapter: 1,
    week: 1,
    type: 'project',
    title: '자기소개 카드',
    goal: 'print()를 꾸며서 나만의 자기소개 카드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '이번 주에 배운 `print()` 여러 줄 출력으로 멋진 자기소개 카드를 만들어 봐요! 먼저 ② 예시에서 원본 작품을 실행해 보고, ③ 실습에서 노랑 줄을 한 곳만 바꿔 보세요.',
        },
        {
          kind: 'analogy',
          emoji: '🪪',
          body: '내 이름과 좋아하는 것이 적힌 멋진 탐험가 명찰을 꾸미는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '타이핑이 귀찮다면 에디터 아래 칩을 콕 눌러서 바로 바꿀 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'print("✨ =============== ✨")\nprint("안녕! 나는 파이야")\nprint("좋아하는 것: 우주 탐험")\nprint("오늘의 기분: 최고! 😊")\nprint("✨ =============== ✨")',
      expectedOutput:
        '✨ =============== ✨\n안녕! 나는 파이야\n좋아하는 것: 우주 탐험\n오늘의 기분: 최고! 😊\n✨ =============== ✨',
      notes: [
        { line: 2, text: '내 별명으로 인사말을 바꿔 볼 수 있어요.' },
        { line: 3, text: '내가 좋아하는 취미나 음식을 적어 보세요.' },
        { line: 4, text: '오늘 기분과 어울리는 이모지로 꾸며 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑으로 표시된 줄 중 한 곳 이상을 나만의 내용으로 바꾼 뒤 실행하고 제출해 보세요!',
      starterCode:
        'print("✨ =============== ✨")\nprint("안녕! 나는 파이야")\nprint("좋아하는 것: 우주 탐험")\nprint("오늘의 기분: 최고! 😊")\nprint("✨ =============== ✨")',
      missions: [
        { id: 'm1', label: '오류 없이 내 자기소개 카드 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 말로 바꾸기' },
      ],
      checks: [],
      hints: [
        '노랑 배경으로 표시된 2, 3, 4번째 줄 중 하나를 골라 글자를 바꿔 보세요.',
        '따옴표(" ") 안의 글자만 바꾸면 오류 없이 아주 잘 실행돼요.',
        '아래 칩 중 하나를 콕 누른 뒤 ▶ 실행 → ✔ 제출을 눌러 보세요!',
      ],
      solution:
        'print("✨ =============== ✨")\nprint("안녕! 나는 코딩 탐험가야")\nprint("좋아하는 것: 우주 탐험")\nprint("오늘의 기분: 최고! 😊")\nprint("✨ =============== ✨")',
    },
    project: {
      level: 'remix',
      baseCode:
        'print("✨ =============== ✨")\nprint("안녕! 나는 파이야")\nprint("좋아하는 것: 우주 탐험")\nprint("오늘의 기분: 최고! 😊")\nprint("✨ =============== ✨")',
      remixSlots: [
        {
          line: 2,
          label: '인사말',
          options: [
            '안녕! 나는 코딩 탐험가야',
            '반가워! 나는 민수야',
            '안녕! 파이썬 친구야',
          ],
        },
        {
          line: 3,
          label: '좋아하는 것',
          options: [
            '좋아하는 것: 그림 그리기',
            '좋아하는 것: 축구와 게임',
            '좋아하는 것: 달콤한 딸기',
          ],
        },
        {
          line: 4,
          label: '오늘의 기분',
          options: [
            '오늘의 기분: 신나요! 🎉',
            '오늘의 기분: 두근두근 ✨',
            '오늘의 기분: 뿌듯해요 😎',
          ],
        },
      ],
      showcase: {
        kind: 'text',
        title: '나만의 자기소개 카드',
      },
    },
  },
];
