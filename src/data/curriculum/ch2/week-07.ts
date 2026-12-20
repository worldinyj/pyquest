import type { Lesson } from '@/lib/schema';

/**
 * Chapter 2 · Week 7 (Day 43~49)
 * 개념 계획: input 받기 → 숫자 입력 → 입력으로 계산 → 입력+f-string → 여러 입력 / 복습 / 미니 퀴즈 카드
 */
export const ch2Week07Lessons: Lesson[] = [
  {
    id: 'd043',
    day: 43,
    chapter: 2,
    week: 7,
    type: 'learn',
    title: '사용자에게 물어보기 (input)',
    goal: 'input()으로 입력값을 받아 변수에 저장하고 인사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`input()`은 사용자가 적은 값을 받아서 변수에 저장하는 명령이에요. 파이 탐험대에서는 ④ 실행결과 패널의 **입력값** 탭에 미리 적어 둔 값을 한 줄씩 꺼내 써요.',
        },
        {
          kind: 'analogy',
          emoji: '🎤',
          body: '`input()`은 친구에게 "이름이 뭐야?" 하고 마이크를 건네 답을 받아 적는 인터뷰예요!',
        },
        {
          kind: 'tip',
          body: '입력값 탭이 비어 있으면 "입력이 더 필요해요" 안내가 나와요. 기본 입력값이 미리 들어 있으니 바로 실행해 보세요!',
        },
      ],
    },
    example: {
      code: 'name = input()\nprint("안녕,", name)',
      expectedOutput: '안녕, 하준',
      notes: [
        { line: 1, text: '입력값 탭의 첫 줄("하준")을 받아 name에 저장해요.' },
        { line: 2, text: '입력받은 이름으로 반갑게 인사해요.' },
      ],
    },
    practice: {
      instruction:
        'input()으로 이름을 받아 name 변수에 저장한 뒤, 환영해요, 하준!처럼 출력해 보세요.',
      starterCode: 'name = ____()\nprint("환영해요,", name)',
      stdinSample: ['하준'],
      missions: [
        { id: 'm1', label: 'input()으로 값 입력받기' },
        { id: 'm2', label: '환영해요, 하준 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'input\\(\\)',
          message: 'input() 명령어를 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '환영해요, 하준',
          trim: true,
        },
      ],
      hints: [
        '사용자의 입력을 받는 파이썬 명령어는 input이에요.',
        '첫 줄 빈칸에 input을 넣어 name = input()으로 만들어 보세요.',
        'name = input() 과 print("환영해요,", name) 을 실행해 보세요.',
      ],
      solution: 'name = input()\nprint("환영해요,", name)',
    },
  },
  {
    id: 'd044',
    day: 44,
    chapter: 2,
    week: 7,
    type: 'learn',
    title: '숫자로 입력받기 (int(input()))',
    goal: 'input()으로 받은 글자를 int()로 감싸 숫자로 저장할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`input()`으로 받은 값은 숫자를 적어도 항상 글자(`str`)로 들어와요. 계산에 쓰려면 `int(input())`처럼 `int()`로 감싸서 진짜 숫자로 바꿔 주어야 해요.',
        },
        {
          kind: 'analogy',
          emoji: '🔢',
          body: '마이크로 받은 숫자 쪽지를 `int()` 변신 상자에 통과시켜 계산 가능한 숫자로 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: 'int(input())은 괄호가 두 쌍이에요. 끝의 )) 두 개를 꼭 닫아 주세요!',
        },
      ],
    },
    example: {
      code: 'num = int(input())\nprint(num + 1)',
      expectedOutput: '11',
      notes: [
        { line: 1, text: '입력값 "10"을 받아 정수 10으로 바꿨어요.' },
        { line: 2, text: '숫자라서 1을 더한 11이 잘 계산돼요.' },
      ],
    },
    practice: {
      instruction:
        'int(input())으로 나이(10)를 숫자로 입력받은 뒤, 내년 나이(age + 1)를 출력해 보세요.',
      starterCode: 'age = ____(input())\nprint(age + 1)',
      stdinSample: ['10'],
      missions: [
        { id: 'm1', label: 'int(input())으로 숫자 입력받기' },
        { id: 'm2', label: '내년 나이 11 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\(\\s*input\\(\\)\\s*\\)',
          message: 'int(input())으로 입력값을 정수로 바꿔 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '11',
          trim: true,
        },
      ],
      hints: [
        '문자열을 숫자로 바꾸는 명령어 int로 input()을 감싸 주세요.',
        '첫 줄 빈칸에 int를 적으면 int(input())이 돼요.',
        'age = int(input()) 과 print(age + 1) 로 실행해 보세요.',
      ],
      solution: 'age = int(input())\nprint(age + 1)',
    },
  },
  {
    id: 'd045',
    day: 45,
    chapter: 2,
    week: 7,
    type: 'learn',
    title: '입력받은 숫자로 바로 계산하기',
    goal: '입력받은 수로 곱셈을 계산해 결과를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`int(input())`으로 숫자를 받으면 매번 코드를 고치지 않아도 입력값만 바꿔 여러 계산을 할 수 있어요. 내가 만든 프로그램이 진짜 계산기처럼 움직이기 시작해요!',
        },
        {
          kind: 'analogy',
          emoji: '🛒',
          body: '과자 개수만 입력하면 가격을 자동으로 계산해 주는 마트 셀프 계산대예요!',
        },
        {
          kind: 'tip',
          body: '입력값 탭의 숫자를 다른 수로 바꿔서 ▶ 실행해 보면 결과가 바뀌는 걸 볼 수 있어요.',
        },
      ],
    },
    example: {
      code: 'count = int(input())\nprint("사탕 개수:", count * 5)',
      expectedOutput: '사탕 개수: 15',
      notes: [
        { line: 1, text: '입력값 3을 숫자로 받아 count에 저장해요.' },
        { line: 2, text: '1봉지에 5개씩 들어 있는 사탕 총 개수를 계산해요.' },
      ],
    },
    practice: {
      instruction:
        '입력받은 연필 자루 수(3)에 한 자루 가격 600원을 곱해 total에 저장하고 출력해 보세요.',
      starterCode: 'count = int(input())\ntotal = count * ____\nprint(total)',
      stdinSample: ['3'],
      missions: [
        { id: 'm1', label: 'count에 600을 곱해 total에 저장하기' },
        { id: 'm2', label: '계산 결과 1800 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert total == 1800',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1800',
          trim: true,
        },
      ],
      hints: [
        '연필 한 자루 가격은 600원이에요.',
        '둘째 줄 빈칸에 숫자 600을 넣어 count * 600을 만들어 보세요.',
        'total = count * 600 으로 완성하고 실행해 보세요.',
      ],
      solution: 'count = int(input())\ntotal = count * 600\nprint(total)',
    },
  },
  {
    id: 'd046',
    day: 46,
    chapter: 2,
    week: 7,
    type: 'learn',
    title: '입력값과 f-string 합치기',
    goal: 'input()으로 받은 값을 f-string에 넣어 자연스러운 대답을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`input()`으로 받은 변수와 `f-string`을 함께 쓰면 사람처럼 자연스럽게 대답하는 프로그램을 만들 수 있어요. 조사("는/이") 앞에도 빈칸 없이 딱 붙어 보기 좋아요!',
        },
        {
          kind: 'analogy',
          emoji: '💬',
          body: '내 대답을 듣자마자 딱 맞게 반응해 주는 친절한 말벗 친구예요!',
        },
        {
          kind: 'tip',
          body: 'f-string 안의 중괄호 {food}에 변수 이름 철자가 맞는지 확인해 주세요.',
        },
      ],
    },
    example: {
      code: 'food = input()\nprint(f"와! 나도 {food} 정말 좋아해!")',
      expectedOutput: '와! 나도 피자 정말 좋아해!',
      notes: [
        { line: 1, text: '좋아하는 음식("피자")을 입력받아요.' },
        { line: 2, text: 'f-string으로 자연스러운 대답을 출력해요.' },
      ],
    },
    practice: {
      instruction:
        '좋아하는 음식(피자)을 입력받아 f-string으로 오늘 저녁은 피자 어때요?를 출력해 보세요.',
      starterCode: 'food = input()\nprint(f"오늘 저녁은 {____} 어때요?")',
      stdinSample: ['피자'],
      missions: [
        { id: 'm1', label: 'input()과 f-string 함께 사용하기' },
        { id: 'm2', label: '오늘 저녁은 피자 어때요? 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'f["\'].*\\{food\\}',
          message: 'f-string 안에 {food} 변수를 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '오늘 저녁은 피자 어때요?',
          trim: true,
        },
      ],
      hints: [
        '중괄호 안에 음식을 담아 둔 변수 이름을 넣어 보세요.',
        '첫 줄에서 만든 변수 이름은 food예요.',
        'print(f"오늘 저녁은 {food} 어때요?") 로 완성해 보세요.',
      ],
      solution: 'food = input()\nprint(f"오늘 저녁은 {food} 어때요?")',
    },
  },
  {
    id: 'd047',
    day: 47,
    chapter: 2,
    week: 7,
    type: 'learn',
    title: '두 가지 정보 차례대로 입력받기',
    goal: 'input()을 두 번 써서 두 줄의 입력값을 각각 다른 변수에 저장할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`input()`을 두 번 쓰면 **입력값** 탭의 첫 번째 줄은 첫 번째 변수에, 두 번째 줄은 두 번째 변수에 차례대로 들어가요. 이름과 나이처럼 여러 정보를 한 번에 받을 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '📬',
          body: '편지함에서 1번 편지(이름)와 2번 편지(나이)를 순서대로 꺼내 읽는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '입력값이 두 개 필요할 때는 입력값 탭에도 꼭 두 줄을 적어 두어야 해요.',
        },
      ],
    },
    example: {
      code: 'name = input()\nage = int(input())\nprint(f"{name}님은 {age}살이에요!")',
      expectedOutput: '서연님은 11살이에요!',
      notes: [
        { line: 1, text: '입력값 첫째 줄("서연")을 받아요.' },
        { line: 2, text: '입력값 둘째 줄("11")을 정수로 받아요.' },
      ],
    },
    practice: {
      instruction:
        '첫째 줄 입력(서연)을 name에, 둘째 줄 입력(11)을 숫자로 age에 받아 f-string으로 서연(11살) 탐험가 등장!을 출력해 보세요.',
      starterCode:
        'name = input()\nage = ____(input())\nprint(f"{____}({____}살) 탐험가 등장!")',
      stdinSample: ['서연', '11'],
      missions: [
        { id: 'm1', label: 'name과 정수 age를 차례대로 입력받기' },
        { id: 'm2', label: '서연(11살) 탐험가 등장! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert name == "서연" and age == 11',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '서연(11살) 탐험가 등장!',
          trim: true,
        },
      ],
      hints: [
        'age는 숫자로 받아야 하니 int(input())을 써 주세요.',
        'f-string의 중괄호에는 차례대로 name과 age를 넣어요.',
        'age = int(input()) 과 print(f"{name}({age}살) 탐험가 등장!") 으로 완성해 보세요.',
      ],
      solution:
        'name = input()\nage = int(input())\nprint(f"{name}({age}살) 탐험가 등장!")',
    },
  },
  {
    id: 'd048',
    day: 48,
    chapter: 2,
    week: 7,
    type: 'review',
    title: '7주차 복습: 대화하는 프로그램 점검',
    goal: '여러 개의 input(), int() 변환, 계산, f-string을 한 번에 복습해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '7주차에는 `input()`으로 사용자와 대화하는 법을 배웠어요! 이름과 두 점수를 입력받아 합계를 구하고 `f-string`으로 멋지게 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏆',
          body: '게임 1라운드와 2라운드 점수를 입력하면 총점을 발표해 주는 전광판이에요!',
        },
        {
          kind: 'tip',
          body: '점수 두 개는 모두 int(input())으로 받아야 덧셈이 제대로 계산돼요.',
        },
      ],
    },
    example: {
      code: 'player = input()\na = int(input())\nb = int(input())\nprint(f"{player} 총점: {a + b}점")',
      expectedOutput: '지호 총점: 90점',
      notes: [
        { line: 1, text: '첫 줄 입력은 선수 이름이에요.' },
        { line: 4, text: '두 점수의 합을 f-string 안에서 바로 계산했어요.' },
      ],
    },
    practice: {
      instruction:
        '이름(지호)과 점수 두 개(40, 50)를 입력받아 f-string으로 지호님의 합계는 90점!을 출력해 보세요.',
      starterCode:
        'player = input()\na = ____(input())\nb = ____(input())\nprint(f"{player}님의 합계는 {____}점!")',
      stdinSample: ['지호', '40', '50'],
      missions: [
        { id: 'm1', label: '두 점수를 정수로 입력받기' },
        { id: 'm2', label: '지호님의 합계는 90점! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert a == 40 and b == 50',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '지호님의 합계는 90점!',
          trim: true,
        },
      ],
      hints: [
        'a와 b 앞 빈칸에는 문자열을 숫자로 바꾸는 int를 넣어요.',
        '마지막 중괄호 안에는 a + b를 넣으면 90으로 계산돼요.',
        'a = int(input()), b = int(input()), print(f"{player}님의 합계는 {a + b}점!")으로 완성해 보세요.',
      ],
      solution:
        'player = input()\na = int(input())\nb = int(input())\nprint(f"{player}님의 합계는 {a + b}점!")',
    },
  },
  {
    id: 'd049',
    day: 49,
    chapter: 2,
    week: 7,
    type: 'project',
    title: '미니 퀴즈 카드',
    goal: 'input()과 f-string을 활용해 나만의 재미있는 퀴즈 카드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '이번 주에 배운 `input()`과 `f-string`으로 친구에게 낼 미니 퀴즈 카드를 만들어 봐요! 질문이나 정답을 한 곳만 바꿔도 멋진 나만의 퀴즈가 완성돼요.',
        },
        {
          kind: 'analogy',
          emoji: '❓',
          body: '친구에게 퀴즈 카드를 내밀고 답을 들은 뒤 정답을 짜잔 공개하는 퀴즈 쇼예요!',
        },
        {
          kind: 'tip',
          body: '④ 실행결과 패널의 입력값 탭에서 친구의 대답을 바꿔 가며 실행해 볼 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'question = "세상에서 가장 빠른 새는?"\nhint = "눈 깜짝할 새!"\nanswer = input()\nprint(f"❓ 문제: {question}")\nprint(f"🗣️ 내 대답: {answer}")\nprint(f"💡 정답 공개: {hint}")',
      expectedOutput:
        '❓ 문제: 세상에서 가장 빠른 새는?\n🗣️ 내 대답: 독수리\n💡 정답 공개: 눈 깜짝할 새!',
      notes: [
        { line: 1, text: '친구에게 내고 싶은 퀴즈 문제로 바꿔 보세요.' },
        { line: 2, text: '재미있는 정답을 적어 두세요.' },
        { line: 3, text: '입력값 탭의 답을 받아 화면에 보여 줘요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 문제와 정답 중 한 곳 이상을 나만의 퀴즈로 바꿔 실행하고 갤러리에 저장해 보세요!',
      starterCode:
        'question = "세상에서 가장 빠른 새는?"\nhint = "눈 깜짝할 새!"\nanswer = input()\nprint(f"❓ 문제: {question}")\nprint(f"🗣️ 내 대답: {answer}")\nprint(f"💡 정답 공개: {hint}")',
      stdinSample: ['독수리'],
      missions: [
        { id: 'm1', label: '오류 없이 미니 퀴즈 카드 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 퀴즈로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 문제(question)나 2번째 줄 정답(hint)을 바꿔 보세요.',
        '에디터 아래 칩을 콕 눌러 다른 퀴즈로 바로 바꿀 수도 있어요.',
        '한 곳을 바꾼 뒤 ▶ 실행 → ✔ 제출을 누르고 내 작품에 저장해 보세요!',
      ],
      solution:
        'question = "파이썬에서 화면에 글자를 보여 주는 명령어는?"\nhint = "print()!"\nanswer = input()\nprint(f"❓ 문제: {question}")\nprint(f"🗣️ 내 대답: {answer}")\nprint(f"💡 정답 공개: {hint}")',
    },
    project: {
      level: 'extend',
      baseCode:
        'question = "세상에서 가장 빠른 새는?"\nhint = "눈 깜짝할 새!"\nanswer = input()\nprint(f"❓ 문제: {question}")\nprint(f"🗣️ 내 대답: {answer}")\nprint(f"💡 정답 공개: {hint}")',
      remixSlots: [
        {
          line: 1,
          label: '퀴즈 문제',
          options: [
            '파이썬에서 화면에 글자를 보여 주는 명령어는?',
            '세상에서 가장 추운 바다는?',
            '왕이 넘어지면 뭐라고 할까?',
          ],
        },
        {
          line: 2,
          label: '정답 공개',
          options: ['print()!', '썰렁해!', '킹콩!'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '❓ 나만의 미니 퀴즈 카드',
      },
    },
  },
];
