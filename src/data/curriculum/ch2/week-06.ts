import type { Lesson } from '@/lib/schema';

/**
 * Chapter 2 · Week 6 (Day 36~42)
 * 개념 계획: 숫자형 vs 문자열 → type 보기 → 형 변환 → f-string → 문자열 길이 / 복습 / 내년 나이 계산기
 */
export const ch2Week06Lessons: Lesson[] = [
  {
    id: 'd036',
    day: 36,
    chapter: 2,
    week: 6,
    type: 'learn',
    title: '숫자 상자 vs 글자 상자',
    goal: '숫자(10)와 문자열("10")을 더할 때 결과가 어떻게 다른지 구분할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서 `10`은 계산할 수 있는 숫자(정수)이고, `"10"`은 글자(문자열)예요. 그래서 `10 + 10`은 `20`이 되지만, `"10" + "10"`은 글자가 이어져 `"1010"`이 돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🧱',
          body: '숫자 `+`는 구슬 개수를 세어 합치는 것이고, 글자 `+`는 글자 블록 두 개를 옆으로 나란히 붙이는 거예요!',
        },
        {
          kind: 'tip',
          body: '계산해야 하는 나이나 점수에는 꼭 따옴표를 빼고 숫자로 저장해 주세요.',
        },
      ],
    },
    example: {
      code: 'print(10 + 10)\nprint("10" + "10")',
      expectedOutput: '20\n1010',
      notes: [
        { line: 1, text: '숫자끼리 더해서 20이 나와요.' },
        { line: 2, text: '문자열끼리 더해서 "1010"이 나와요.' },
      ],
    },
    practice: {
      instruction:
        'a와 b를 숫자로 고쳐서 두 수의 합이 "53"이 아니라 8이 나오게 만들어 보세요.',
      starterCode: 'a = "5"\nb = "3"\nprint(a + b)',
      missions: [
        { id: 'm1', label: 'a와 b를 숫자로 저장하기' },
        { id: 'm2', label: '화면에 8 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert isinstance(a, int) and isinstance(b, int)',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '8',
          trim: true,
        },
      ],
      hints: [
        '지금 a와 b에 따옴표가 붙어 있어서 글자로 저장되었어요.',
        '"5"와 "3"의 양쪽 따옴표를 지워 숫자 5와 3으로 바꿔 주세요.',
        'a = 5 와 b = 3 으로 고치면 8이 출력돼요.',
      ],
      solution: 'a = 5\nb = 3\nprint(a + b)',
    },
  },
  {
    id: 'd037',
    day: 37,
    chapter: 2,
    week: 6,
    type: 'learn',
    title: '상자 속 정체 확인하기 (type)',
    goal: 'type() 함수로 값이 정수(int), 소수(float), 문자열(str) 중 무엇인지 볼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`type()`은 값이 어떤 자료형인지 알려 주는 명령이에요. 정수는 `int`, 소수점이 있는 숫자는 `float`, 따옴표 글자는 `str`로 표시돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🔬',
          body: '`type()`은 상자 속 물건이 숫자인지 글자인지 비춰 보는 엑스레이 돋보기예요!',
        },
        {
          kind: 'tip',
          body: 'type(x)만 쓰면 화면에 안 보이니 print(type(x))처럼 print()로 감싸서 확인해요.',
        },
      ],
    },
    example: {
      code: 'print(type(10))\nprint(type(3.14))\nprint(type("파이"))',
      expectedOutput: "<class 'int'>\n<class 'float'>\n<class 'str'>",
      notes: [
        { line: 1, text: '정수 10은 int로 나와요.' },
        { line: 2, text: '소수 3.14는 float으로 나와요.' },
        { line: 3, text: '글자 "파이"는 str로 나와요.' },
      ],
    },
    practice: {
      instruction:
        'type()을 사용해 첫 줄에 score의 자료형을, 둘째 줄에 name의 자료형을 출력해 보세요.',
      starterCode: 'score = 100\nname = "파이"\nprint(____(score))\nprint(____(name))',
      missions: [
        { id: 'm1', label: 'type() 명령 사용하기' },
        { id: 'm2', label: 'int와 str 자료형 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'type\\(\\s*score\\s*\\)[\\s\\S]*type\\(\\s*name\\s*\\)',
          message: 'type(score)와 type(name)을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "<class 'int'>\n<class 'str'>",
          trim: true,
        },
      ],
      hints: [
        '자료형을 확인하는 파이썬 명령어는 type이에요.',
        '두 빈칸 모두 type을 적어 print(type(score))처럼 만들어 주세요.',
        'print(type(score)) 와 print(type(name)) 을 실행해 보세요.',
      ],
      solution:
        'score = 100\nname = "파이"\nprint(type(score))\nprint(type(name))',
    },
  },
  {
    id: 'd038',
    day: 38,
    chapter: 2,
    week: 6,
    type: 'learn',
    title: '글자를 숫자로 변신! (int, str)',
    goal: 'int()와 str()로 자료형을 알맞게 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '숫자 모양의 글자 `"20"`을 `int("20")`에 넣으면 진짜 숫자 `20`으로 변신해요. 반대로 숫자 `10`을 `str(10)`에 넣으면 글자 `"10"`이 되어 다른 글자와 `+`로 이어 붙일 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '🪄',
          body: '`int()`는 글자 숫자를 진짜 동전으로, `str()`은 동전을 글자 스티커로 바꾸는 변신 마법봉이에요!',
        },
        {
          kind: 'tip',
          body: 'int("안녕")처럼 숫자가 아닌 한글을 int()에 넣으면 ValueError가 나요.',
        },
      ],
    },
    example: {
      code: 'num = int("15")\nprint(num + 5)\nprint("레벨" + str(3))',
      expectedOutput: '20\n레벨3',
      notes: [
        { line: 1, text: '문자열 "15"를 정수 15로 바꿨어요.' },
        { line: 3, text: '숫자 3을 문자열 "3"으로 바꿔 글자와 +로 붙였어요.' },
      ],
    },
    practice: {
      instruction:
        '문자열 "12"를 int()로 숫자로 바꾼 뒤 8을 더해 20을 출력해 보세요.',
      starterCode: 'text_num = "12"\nreal_num = ____(text_num)\nprint(real_num + 8)',
      missions: [
        { id: 'm1', label: 'int()로 문자열을 정수로 바꾸기' },
        { id: 'm2', label: '계산 결과 20 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\(\\s*text_num\\s*\\)',
          message: 'int(text_num)으로 숫자로 변신시켜 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '20',
          trim: true,
        },
      ],
      hints: [
        '문자열을 정수로 바꾸는 명령어는 int예요.',
        '2번째 줄 빈칸에 int를 넣어 int(text_num)으로 만들어 보세요.',
        'real_num = int(text_num) 으로 고쳐 실행해 보세요.',
      ],
      solution:
        'text_num = "12"\nreal_num = int(text_num)\nprint(real_num + 8)',
    },
  },
  {
    id: 'd039',
    day: 39,
    chapter: 2,
    week: 6,
    type: 'learn',
    title: '마법의 문장 만들기 (f-string)',
    goal: 'f"..." 문자열 안에 {변수}를 넣어 깔끔한 문장을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '따옴표 바로 앞에 소문자 `f`를 붙이면 문자열 안에서 `{변수}` 자리에 변수의 값이 쏙 들어가요. 쉼표나 `str()` 없이도 띄어쓰기까지 원하는 대로 딱 맞출 수 있어요!',
        },
        {
          kind: 'analogy',
          emoji: '✨',
          body: '`f-string`은 편지지 빈칸 `{이름}`에 내 이름이 자동으로 예쁘게 인쇄되는 마법 편지지예요!',
        },
        {
          kind: 'tip',
          body: '따옴표 앞의 f를 빠뜨리면 {name} 글자가 그대로 출력돼요. f"..."를 꼭 확인하세요!',
        },
      ],
    },
    example: {
      code: 'name = "파이"\nage = 11\nprint(f"안녕! 나는 {name}이고 {age}살이야.")',
      expectedOutput: '안녕! 나는 파이이고 11살이야.',
      notes: [
        { line: 3, text: '{name}과 {age} 자리에 변수 값이 자동으로 들어갔어요.' },
      ],
    },
    practice: {
      instruction:
        'f-string을 사용해 화면에 하준님의 점수는 98점이에요!가 나오게 만들어 보세요.',
      starterCode:
        'user = "하준"\nscore = 98\nprint(____"{____}님의 점수는 {____}점이에요!")',
      missions: [
        { id: 'm1', label: 'f-string(f"...") 사용하기' },
        { id: 'm2', label: '하준님의 점수는 98점이에요! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'f["\'].*\\{user\\}.*\\{score\\}',
          message: '따옴표 앞에 f를 붙이고 {user}, {score}를 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '하준님의 점수는 98점이에요!',
          trim: true,
        },
      ],
      hints: [
        '따옴표 바로 앞 빈칸에는 소문자 f를 넣어요.',
        '중괄호 안 빈칸에는 차례대로 user와 score 변수 이름을 넣어 주세요.',
        'print(f"{user}님의 점수는 {score}점이에요!") 로 완성해 보세요.',
      ],
      solution:
        'user = "하준"\nscore = 98\nprint(f"{user}님의 점수는 {score}점이에요!")',
    },
  },
  {
    id: 'd040',
    day: 40,
    chapter: 2,
    week: 6,
    type: 'learn',
    title: '글자 수 세어 보기 (len)',
    goal: 'len() 함수로 문자열이 몇 글자인지 세어 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`len()`은 문자열에 글자가 모두 몇 개인지 세어 숫자로 알려 줘요. 한글, 영어, 느낌표는 물론 띄어쓰기 한 칸도 1글자로 센답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📐',
          body: '`len()`은 단어 길이를 1초 만에 재어 주는 마법 줄자예요!',
        },
        {
          kind: 'tip',
          body: '숫자에는 len(123)처럼 바로 쓸 수 없고, 문자열에만 len("123")처럼 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'word = "파이썬"\nprint(len(word))\nprint(len("안녕 파이"))',
      expectedOutput: '3\n5',
      notes: [
        { line: 2, text: '"파이썬"은 3글자라서 3이 출력돼요.' },
        { line: 3, text: '가운데 띄어쓰기도 1글자로 세어 5가 나와요.' },
      ],
    },
    practice: {
      instruction:
        'len()을 사용해 word 변수("파이탐험대")의 글자 수를 세어 5를 출력해 보세요.',
      starterCode: 'word = "파이탐험대"\nprint(____(word))',
      missions: [
        { id: 'm1', label: 'len() 함수 사용하기' },
        { id: 'm2', label: '글자 수 5 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'len\\(\\s*word\\s*\\)',
          message: 'len(word)로 글자 수를 세어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '5',
          trim: true,
        },
      ],
      hints: [
        '문자열 길이를 세어 주는 명령어는 len이에요.',
        '빈칸 ____ 자리에 len을 적어 주세요.',
        'print(len(word)) 로 실행해 보세요.',
      ],
      solution: 'word = "파이탐험대"\nprint(len(word))',
    },
  },
  {
    id: 'd041',
    day: 41,
    chapter: 2,
    week: 6,
    type: 'review',
    title: '6주차 복습: 자료형과 f-string 점검',
    goal: 'int(), f-string, len()을 함께 써서 깔끔한 정보 카드를 출력해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '6주차에 배운 `int()` 형 변환, `f-string`, `len()` 글자 수 세기를 한 문제로 복습해 봐요! 문자열 숫자를 진짜 숫자로 바꾼 뒤 멋진 문장으로 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '마법봉(`int`), 편지지(`f-string`), 줄자(`len`) 세 도구를 한꺼번에 써 보는 모험이에요!',
        },
        {
          kind: 'tip',
          body: 'f-string 중괄호 안에서는 {len(nick)}처럼 len()도 바로 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'nick = "파이"\ncoin = int("30") + 10\nprint(f"{nick}({len(nick)}글자): {coin}코인")',
      expectedOutput: '파이(2글자): 40코인',
      notes: [
        { line: 2, text: '문자열 "30"을 정수로 바꿔 10을 더했어요.' },
        { line: 3, text: 'f-string 안에 변수와 len()을 함께 넣었어요.' },
      ],
    },
    practice: {
      instruction:
        '문자열 "25"를 int()로 바꿔 5를 더한 뒤, f-string으로 파이썬(3글자) 점수: 30점을 출력해 보세요.',
      starterCode:
        'title = "파이썬"\nscore = ____("25") + 5\nprint(f"{title}({____(title)}글자) 점수: {score}점")',
      missions: [
        { id: 'm1', label: 'int()와 len() 모두 사용하기' },
        { id: 'm2', label: '파이썬(3글자) 점수: 30점 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\([\\s\\S]*len\\(',
          message: 'int()와 len()을 모두 빈칸에 넣어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이썬(3글자) 점수: 30점',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸은 문자열 "25"를 숫자로 바꾸는 int예요.',
        '두 번째 빈칸은 title의 글자 수를 세는 len이에요.',
        'score = int("25") + 5 와 print(f"{title}({len(title)}글자) 점수: {score}점")으로 완성해 보세요.',
      ],
      solution:
        'title = "파이썬"\nscore = int("25") + 5\nprint(f"{title}({len(title)}글자) 점수: {score}점")',
    },
  },
  {
    id: 'd042',
    day: 42,
    chapter: 2,
    week: 6,
    type: 'project',
    title: '내년 나이 계산기',
    goal: '변수에 이름과 나이를 저장하고 내년 나이를 계산해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수에 이름과 올해 나이를 넣어 두면 컴퓨터가 자동으로 `age + 1`을 계산해서 내년 나이를 알려 줘요! 노랑 줄의 변수 값만 바꿔도 결과가 척척 바뀐답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎂',
          body: '생일 케이크에 초를 한 개 더 꽂아 주는 똑똑한 나이 계산기 같아요!',
        },
        {
          kind: 'tip',
          body: '숫자 변수 `age`에는 따옴표 없이 숫자만 적어 주세요.',
        },
      ],
    },
    example: {
      code: 'name = "파이"\nage = 10\ndream = "우주 비행사"\nnext_age = age + 1\nprint("🎂", name, "탐험가의 내년 나이 카드")\nprint("올해는", age, "살, 내년에는", next_age, "살! 꿈은", dream)',
      expectedOutput:
        '🎂 파이 탐험가의 내년 나이 카드\n올해는 10 살, 내년에는 11 살! 꿈은 우주 비행사',
      notes: [
        { line: 1, text: '내 별명을 저장하는 문자열 변수예요.' },
        { line: 2, text: '올해 나이를 저장하는 숫자 변수예요.' },
        { line: 4, text: '올해 나이에 1을 더해 내년 나이를 계산해요.' },
      ],
    },
    practice: {
      instruction:
        '이름, 올해 나이, 장래희망 변수 중 한 곳 이상을 바꿔서 나만의 내년 나이 계산기를 실행해 보세요!',
      starterCode:
        'name = "파이"\nage = 10\ndream = "우주 비행사"\nnext_age = age + 1\nprint("🎂", name, "탐험가의 내년 나이 카드")\nprint("올해는", age, "살, 내년에는", next_age, "살! 꿈은", dream)',
      missions: [
        { id: 'm1', label: '오류 없이 내년 나이 계산기 실행하기' },
        { id: 'm2', label: '이름·나이·꿈 변수 중 한 곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1~3번째 줄에서 name, age, dream 중 하나만 바꿔도 통과해요.',
        'age 뒤에는 따옴표 없이 11처럼 숫자만 적어 주세요.',
        '에디터 아래 칩을 눌러 이름이나 나이를 바꾼 뒤 ▶ 실행 → ✔ 제출을 눌러 보세요!',
      ],
      solution:
        'name = "하준"\nage = 11\ndream = "게임 개발자"\nnext_age = age + 1\nprint("🎂", name, "탐험가의 내년 나이 카드")\nprint("올해는", age, "살, 내년에는", next_age, "살! 꿈은", dream)',
    },
    project: {
      level: 'remix',
      baseCode:
        'name = "파이"\nage = 10\ndream = "우주 비행사"\nnext_age = age + 1\nprint("🎂", name, "탐험가의 내년 나이 카드")\nprint("올해는", age, "살, 내년에는", next_age, "살! 꿈은", dream)',
      remixSlots: [
        {
          line: 1,
          label: '이름',
          options: ['하준', '서연', '지호'],
        },
        {
          line: 2,
          label: '올해 나이',
          options: ['9', '11', '12', '13'],
        },
        {
          line: 3,
          label: '장래희망',
          options: ['게임 개발자', '동물 의사', '로봇 과학자'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '내년 나이 계산기',
      },
    },
  },
];
