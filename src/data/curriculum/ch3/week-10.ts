import type { Lesson } from '@/lib/schema';

/**
 * Chapter 3 · Week 10 (Day 64~70)
 * 개념 계획: 첫 if와 들여쓰기 → if~else → 점수 판정 → 문자열 비교 암호 → input()+if / 복습 / 놀이공원 키 측정기
 */
export const ch3Week10Lessons: Lesson[] = [
  {
    id: 'd064',
    day: 64,
    chapter: 3,
    week: 10,
    type: 'learn',
    title: '첫 if 조건문과 들여쓰기',
    goal: 'if 조건이 참일 때만 들여쓰기한 코드를 실행할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`if 조건:`처럼 끝에 콜론(`:`)을 붙이고, 다음 줄을 스페이스 4칸 들여쓰기하면 조건이 `True`일 때만 그 줄이 실행돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🚪',
          body: '조건이 맞을 때만 열리는 자동문이에요! 문 안쪽(들여쓰기)에 적힌 명령만 실행된답니다.',
        },
        {
          kind: 'tip',
          body: 'if 줄 끝에 콜론(:)을 빼먹거나 들여쓰기를 하지 않으면 오류가 나요.',
        },
      ],
    },
    example: {
      code: 'coins = 50\nif coins >= 30:\n    print("보물상자를 열었어요!")',
      expectedOutput: '보물상자를 열었어요!',
      notes: [
        { line: 2, text: '조건 끝에 콜론(:)을 꼭 붙여요.' },
        { line: 3, text: '스페이스 4칸 들여쓰기해 if 안의 명령으로 만들었어요.' },
      ],
    },
    practice: {
      instruction:
        'stars = 10일 때 stars가 5 이상이면 "레벨 업!"을 출력하는 if 문을 완성해 보세요.',
      starterCode: 'stars = 10\nif ____:\n    print("레벨 업!")',
      missions: [
        { id: 'm1', label: 'if stars >= 5: 조건문 작성하기' },
        { id: 'm2', label: '레벨 업! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+stars\\s*>=\\s*5\\s*:',
          message: 'if stars >= 5: 형태로 조건문을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '레벨 업!',
          trim: true,
        },
      ],
      hints: [
        'stars가 5 이상인 조건은 stars >= 5예요.',
        'if stars >= 5: 처럼 콜론까지 잘 유지해 주세요.',
        '빈칸에 stars >= 5 를 넣고 실행해 보세요.',
      ],
      solution: 'stars = 10\nif stars >= 5:\n    print("레벨 업!")',
    },
    reward: {
      badgeId: 'first-if',
    },
  },
  {
    id: 'd065',
    day: 65,
    chapter: 3,
    week: 10,
    type: 'learn',
    title: 'if와 else: 두 갈래 길 고르기',
    goal: 'if ~ else 문으로 참일 때와 거짓일 때 서로 다른 결과를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`if` 조건이 거짓(`False`)일 때 실행할 코드는 `else:` 아래에 들여쓰기해서 적어요. `else` 뒤에는 조건을 쓰지 않고 콜론(`:`)만 붙여요.',
        },
        {
          kind: 'analogy',
          emoji: '☂️',
          body: '비가 오면 우산을 챙기고, 아니면(else) 선글라스를 챙기는 두 갈래 표지판이에요!',
        },
        {
          kind: 'tip',
          body: 'if와 else는 세로 줄을 똑같이 맞춰서 왼쪽 끝에 나란히 적어요.',
        },
      ],
    },
    example: {
      code: 'is_rainy = False\nif is_rainy:\n    print("우산을 챙겨요")\nelse:\n    print("맑은 하늘이에요")',
      expectedOutput: '맑은 하늘이에요',
      notes: [
        { line: 2, text: 'is_rainy가 False라서 else 쪽으로 내려가요.' },
        { line: 4, text: 'else: 뒤에는 조건 없이 콜론만 써요.' },
      ],
    },
    practice: {
      instruction:
        'num = 7이 짝수(num % 2 == 0)이면 "짝수", 아니면 "홀수"를 출력하도록 완성해 보세요.',
      starterCode:
        'num = 7\nif num % 2 == 0:\n    print("짝수")\n____\n    print("홀수")',
      missions: [
        { id: 'm1', label: 'else: 분기 완성하기' },
        { id: 'm2', label: '홀수 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'else\\s*:',
          message: '4번째 줄에 else: 를 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '홀수',
          trim: true,
        },
      ],
      hints: [
        '조건이 거짓일 때는 else: 를 써요.',
        '콜론(:)을 잊지 말고 else: 라고 적어 주세요.',
        '4번째 줄 빈칸을 else: 로 바꾸고 실행해 보세요.',
      ],
      solution: 'num = 7\nif num % 2 == 0:\n    print("짝수")\nelse:\n    print("홀수")',
    },
  },
  {
    id: 'd066',
    day: 66,
    chapter: 3,
    week: 10,
    type: 'learn',
    title: '점수로 합격·도전 판정하기',
    goal: '점수 기준에 따라 합격과 다시 도전 메시지를 나누어 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임이나 퀴즈에서 기준 점수를 넘었는지 판단할 때 `if score >= 80:`과 `else:`를 써요. 기준 숫자를 변수로 두면 나중에 규칙을 바꾸기도 쉬워요.',
        },
        {
          kind: 'analogy',
          emoji: '🎯',
          body: '양궁 과녁의 합격선 안쪽에 화살이 꽂히면 통과, 바깥쪽이면 한 번 더 도전하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'if 블록 안에는 print()를 두 줄 이상 넣을 수도 있어요. 들여쓰기 간격만 똑같이 맞춰 주세요.',
        },
      ],
    },
    example: {
      code: 'score = 85\nif score >= 80:\n    print("통과!")\nelse:\n    print("다시 도전!")',
      expectedOutput: '통과!',
      notes: [
        { line: 2, text: '85는 80 이상이므로 통과!가 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'score = 92일 때 90점 이상이면 "금메달!", 아니면 "은메달!"을 출력하는 코드를 완성해 보세요.',
      starterCode:
        'score = 92\nif ____:\n    print("금메달!")\nelse:\n    print("은메달!")',
      missions: [
        { id: 'm1', label: '90점 이상 조건 작성하기' },
        { id: 'm2', label: '금메달! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+score\\s*>=\\s*90\\s*:',
          message: 'if score >= 90: 로 기준을 적어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '금메달!',
          trim: true,
        },
      ],
      hints: [
        'score가 90 이상인지 확인하려면 score >= 90을 써요.',
        '2번째 줄 빈칸에 score >= 90을 넣어 주세요.',
        'if score >= 90: 으로 완성해 보세요.',
      ],
      solution:
        'score = 92\nif score >= 90:\n    print("금메달!")\nelse:\n    print("은메달!")',
    },
  },
  {
    id: 'd067',
    day: 67,
    chapter: 3,
    week: 10,
    type: 'learn',
    title: '비밀 암호 확인하기',
    goal: '문자열을 ==로 비교해 비밀 암호가 맞는지 판별할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '숫자뿐만 아니라 글자(문자열)도 `==`로 똑같은지 비교할 수 있어요. 단, 띄어쓰기나 대소문자가 한 글자라도 다르면 `False`가 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🔐',
          body: '비밀 아지트 문 앞에서 "열려라 파이!" 암호를 정확히 말해야 문이 열리는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '문자열을 비교할 때는 반드시 양쪽에 따옴표(" ")를 붙여야 해요.',
        },
      ],
    },
    example: {
      code: 'pw = "파이"\nif pw == "파이":\n    print("비밀 문이 열렸어요!")\nelse:\n    print("암호가 달라요")',
      expectedOutput: '비밀 문이 열렸어요!',
      notes: [
        { line: 2, text: 'pw 변수와 "파이" 글자가 똑같은지 비교해요.' },
      ],
    },
    practice: {
      instruction:
        'secret = "별빛"일 때 secret이 "별빛"과 같으면 "환영해요!", 아니면 "누구세요?"를 출력해 보세요.',
      starterCode:
        'secret = "별빛"\nif ____:\n    print("환영해요!")\nelse:\n    print("누구세요?")',
      missions: [
        { id: 'm1', label: 'secret == "별빛" 조건 작성하기' },
        { id: 'm2', label: '환영해요! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'secret\\s*==\\s*["\']별빛["\']',
          message: 'secret == "별빛" 으로 문자열을 비교해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '환영해요!',
          trim: true,
        },
      ],
      hints: [
        '문자열 비교도 ==를 사용해요.',
        '별빛 양쪽에 따옴표를 붙여 "별빛"이라고 써 주세요.',
        'if secret == "별빛": 으로 완성해 보세요.',
      ],
      solution:
        'secret = "별빛"\nif secret == "별빛":\n    print("환영해요!")\nelse:\n    print("누구세요?")',
    },
  },
  {
    id: 'd068',
    day: 68,
    chapter: 3,
    week: 10,
    type: 'learn',
    title: '입력값에 따라 다르게 대답하기',
    goal: 'input()으로 받은 값에 따라 if~else로 알맞은 대답을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`input()`으로 숫자를 받아 비교할 때는 먼저 `int(input())`으로 정수로 바꿔야 해요. 글자를 그대로 비교할 때는 `input()`을 바로 `==`로 비교하면 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🤖',
          body: '내가 입력한 대답을 듣고 눈치껏 다르게 대답해 주는 반응형 로봇 친구예요!',
        },
        {
          kind: 'tip',
          body: '숫자 크기를 비교할 때 int()를 빼먹으면 글자와 숫자를 비교하다 TypeError가 나요.',
        },
      ],
    },
    example: {
      code: 'age = int(input())\nif age >= 10:\n    print("고학년 탐험가!")\nelse:\n    print("새싹 탐험가!")',
      expectedOutput: '고학년 탐험가!',
      notes: [
        { line: 1, text: '입력받은 나이를 int()로 숫자로 바꿔요.' },
        { line: 2, text: '나이가 10 이상인지 비교해요.' },
      ],
    },
    practice: {
      instruction:
        '입력받은 온도(temp)가 25 이상이면 "시원한 아이스크림!", 아니면 "따뜻한 코코아!"를 출력해 보세요.',
      starterCode:
        'temp = ____\nif temp >= 25:\n    print("시원한 아이스크림!")\nelse:\n    print("따뜻한 코코아!")',
      stdinSample: ['28'],
      missions: [
        { id: 'm1', label: 'int(input())으로 온도 입력받기' },
        { id: 'm2', label: '시원한 아이스크림! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\s*\\(\\s*input\\s*\\(\\s*\\)\\s*\\)',
          message: 'int(input())으로 숫자를 입력받아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '시원한 아이스크림!',
          trim: true,
        },
      ],
      hints: [
        'input()은 문자열을 돌려주므로 숫자 비교 전에 int()로 감싸야 해요.',
        '1번째 줄 빈칸에 int(input())을 써 주세요.',
        'temp = int(input()) 으로 완성하고 실행해 보세요.',
      ],
      solution:
        'temp = int(input())\nif temp >= 25:\n    print("시원한 아이스크림!")\nelse:\n    print("따뜻한 코코아!")',
    },
  },
  {
    id: 'd069',
    day: 69,
    chapter: 3,
    week: 10,
    type: 'review',
    title: '10주차 복습: if·else 오류 탐정',
    goal: 'if~else 문에서 자주 생기는 콜론(:)과 등호(==) 실수를 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '조건문에서 가장 많이 하는 실수는 `==` 대신 `=`를 쓰거나 `:`을 빠뜨리는 거예요. 고장 난 조건문 코드를 탐정처럼 살펴 고쳐 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🕵️',
          body: '표지판에 빠진 점 두 개(:)와 등호 하나(=)를 찾아 제자리에 붙여 주는 수리공이에요!',
        },
        {
          kind: 'tip',
          body: '오류 메시지에 SyntaxError가 뜨면 그 줄이나 바로 윗줄의 콜론(:)과 ==를 먼저 확인해요.',
        },
      ],
    },
    example: {
      code: 'team = "파랑"\nif team == "파랑":\n    print("파랑팀 파이팅!")\nelse:\n    print("빨강팀 파이팅!")',
      expectedOutput: '파랑팀 파이팅!',
      notes: [
        { line: 2, text: '==와 콜론(:)이 모두 있어야 오류가 없어요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드의 오류 2곳을 고쳐서 "정답이에요!"가 출력되게 만들어 보세요.',
      starterCode:
        'answer = 42\nif answer = 42\n    print("정답이에요!")\nelse:\n    print("다시 생각해 봐요")',
      missions: [
        { id: 'm1', label: '==와 콜론(:) 오류 고치기' },
        { id: 'm2', label: '정답이에요! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'if\\s+answer\\s*==\\s*42\\s*:',
          message: '2번째 줄을 if answer == 42: 로 고쳐 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '정답이에요!',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄의 =는 저장할 때 쓰는 기호예요. 비교할 때는 ==를 써야 해요.',
        '2번째 줄 맨 끝에 콜론(:)도 빠져 있어요.',
        'if answer == 42: 로 고쳐 실행해 보세요.',
      ],
      solution:
        'answer = 42\nif answer == 42:\n    print("정답이에요!")\nelse:\n    print("다시 생각해 봐요")',
    },
  },
  {
    id: 'd070',
    day: 70,
    chapter: 3,
    week: 10,
    type: 'project',
    title: '놀이: 놀이공원 키 측정기',
    goal: '놀이기구 이름과 키 기준에 따라 탑승 가능 여부를 알려 주는 안내기를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '10주차 놀이 데이예요! 놀이기구 이름과 내 키를 입력하면 탑승할 수 있는지 바로 판정해 주는 **놀이공원 키 측정기**를 꾸며 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '🎡',
          body: '롤러코스터 입구에서 키를 재고 반짝 불빛으로 알려 주는 자동 키 측정기예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 놀이기구 이름이나 키 기준을 한 곳만 바꿔도 성공이에요.',
        },
      ],
    },
    example: {
      code: 'ride = "번개 롤러코스터"\nmin_height = 120\nmy_height = int(input())\nprint(f"🎡 {ride} (기준 {min_height}cm)")\nif my_height >= min_height:\n    print("탑승 가능! 신나게 출발해요! 🚀")\nelse:\n    print(f"{min_height - my_height}cm만 더 크면 탈 수 있어요! 🌱")',
      expectedOutput:
        '🎡 번개 롤러코스터 (기준 120cm)\n탑승 가능! 신나게 출발해요! 🚀',
      notes: [
        { line: 1, text: '내가 만들고 싶은 놀이기구 이름으로 바꿔 보세요.' },
        { line: 2, text: '탑승 기준 키(cm)를 조절해 볼 수 있어요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 놀이기구 이름이나 기준 키를 한 곳 이상 바꿔 나만의 키 측정기를 완성해 보세요!',
      starterCode:
        'ride = "번개 롤러코스터"\nmin_height = 120\nmy_height = int(input())\nprint(f"🎡 {ride} (기준 {min_height}cm)")\nif my_height >= min_height:\n    print("탑승 가능! 신나게 출발해요! 🚀")\nelse:\n    print(f"{min_height - my_height}cm만 더 크면 탈 수 있어요! 🌱")',
      stdinSample: ['135'],
      missions: [
        { id: 'm1', label: '오류 없이 키 측정기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 ride 이름이나 2번째 줄 min_height 숫자를 바꿔 보세요.',
        '추천 칩을 누르면 한 번에 멋진 놀이기구로 바꿀 수 있어요.',
        '실행 후 ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'ride = "우주 바이킹"\nmin_height = 130\nmy_height = int(input())\nprint(f"🎡 {ride} (기준 {min_height}cm)")\nif my_height >= min_height:\n    print("탑승 가능! 신나게 출발해요! 🚀")\nelse:\n    print(f"{min_height - my_height}cm만 더 크면 탈 수 있어요! 🌱")',
    },
    project: {
      level: 'remix',
      baseCode:
        'ride = "번개 롤러코스터"\nmin_height = 120\nmy_height = int(input())\nprint(f"🎡 {ride} (기준 {min_height}cm)")\nif my_height >= min_height:\n    print("탑승 가능! 신나게 출발해요! 🚀")\nelse:\n    print(f"{min_height - my_height}cm만 더 크면 탈 수 있어요! 🌱")',
      remixSlots: [
        {
          line: 1,
          label: '놀이기구 이름',
          options: ['우주 바이킹', '무지개 회전목마', '공룡 급류타기'],
        },
        {
          line: 2,
          label: '기준 키(cm)',
          options: ['110', '130', '140'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '🎡 놀이공원 키 측정기',
      },
    },
  },
];
