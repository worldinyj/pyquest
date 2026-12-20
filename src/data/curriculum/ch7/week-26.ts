import type { Lesson } from '@/lib/schema';

export const week26Lessons: Lesson[] = [
  {
    id: 'd176',
    day: 176,
    chapter: 7,
    week: 26,
    type: 'learn',
    title: '함수란 무엇일까? def로 버튼 만들기',
    goal: 'def 키워드로 나만의 함수를 정의하고 이름으로 호출해 실행할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '**함수**는 자주 쓰는 코드 묶음에 이름을 붙여 저장해 두는 마법 버튼이에요! `def 함수이름():` 아래에 들여쓰기로 코드를 적고, `함수이름()`으로 부르면 바로 실행돼요.',
        },
        {
          kind: 'analogy',
          emoji: '🎛️',
          body: '세탁기의 "표준 코스" 버튼을 한 번만 누르면 여러 단계가 자동으로 실행되는 것과 똑같아요!',
        },
        {
          kind: 'tip',
          body: 'def로 함수를 만들기만 하면 아직 실행되지 않아요. 꼭 아래에서 함수이름()으로 불러 줘야 실행됩니다!',
        },
      ],
    },
    example: {
      code: 'def cheer():\n    print("파이 탐험대 파이팅!")\n\ncheer()',
      expectedOutput: '파이 탐험대 파이팅!',
      notes: [
        { line: 1, text: 'def 뒤에 함수 이름과 괄호(), 콜론(:)을 붙여요.' },
        { line: 4, text: 'cheer()를 호출해야 안쪽 코드가 실행돼요.' },
      ],
    },
    practice: {
      instruction:
        '"안녕, 함수 공방!"을 출력하는 hello() 함수를 만들고 호출해 보세요.',
      starterCode: 'def hello():\n    print(____)\n\n____()',
      missions: [
        { id: 'm1', label: 'def hello(): 함수 정의하기' },
        { id: 'm2', label: '안녕, 함수 공방! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'def\\s+hello\\s*\\(\\s*\\)\\s*:',
          message: 'def hello(): 모양으로 함수를 만들어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '안녕, 함수 공방!',
          trim: true,
        },
      ],
      hints: [
        'print() 안에 "안녕, 함수 공방!"을 넣어요.',
        '맨 아래 줄에서 hello()라고 써서 함수를 불러 주세요.',
        '빈칸 두 곳을 채우고 실행 버튼을 눌러 보세요.',
      ],
      solution: 'def hello():\n    print("안녕, 함수 공방!")\n\nhello()',
    },
  },
  {
    id: 'd177',
    day: 177,
    chapter: 7,
    week: 26,
    type: 'learn',
    title: '한 번 만들고 여러 번 부르기',
    goal: '정의한 함수를 여러 번 호출해 중복 코드를 깔끔하게 줄일 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수의 가장 큰 매력은 **재사용**이에요! 한 번 잘 만들어 두면 2번이든 10번이든 이름만 불러서 같은 일을 반복할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔖',
          body: '도장을 한 번 새겨 두면 종이 여기저기에 꾹꾹 여러 번 찍을 수 있는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'for 반복문 안에서 함수를 부르면 원하는 횟수만큼 아주 깔끔하게 실행할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def clap():\n    print("짝짝!")\n\nfor _ in range(3):\n    clap()',
      expectedOutput: '짝짝!\n짝짝!\n짝짝!',
      notes: [
        { line: 1, text: 'clap 함수를 한 번만 정의해요.' },
        { line: 5, text: '반복문으로 clap()을 3번 불러요.' },
      ],
    },
    practice: {
      instruction:
        '"별이 반짝!"을 출력하는 star() 함수를 만들고 2번 호출해 보세요.',
      starterCode: 'def star():\n    print("별이 반짝!")\n\nstar()\n____',
      missions: [
        { id: 'm1', label: 'star() 함수 두 번 호출하기' },
        { id: 'm2', label: '별이 반짝! 두 줄 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'star\\s*\\(\\s*\\)[\\s\\S]*star\\s*\\(\\s*\\)',
          message: 'star()를 두 번 호출해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별이 반짝!\n별이 반짝!',
          trim: true,
        },
      ],
      hints: [
        '4번째 줄에 star()가 이미 한 번 적혀 있어요.',
        '5번째 줄 빈칸에도 star()를 적어 주세요.',
        '실행해서 두 줄이 나오는지 확인해 보세요.',
      ],
      solution: 'def star():\n    print("별이 반짝!")\n\nstar()\nstar()',
    },
  },
  {
    id: 'd178',
    day: 178,
    chapter: 7,
    week: 26,
    type: 'learn',
    title: '재료 하나 받는 함수: 매개변수',
    goal: '매개변수 1개를 받는 함수를 만들어 전달한 값에 맞게 다르게 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 괄호 안에 변수 이름을 적으면 밖에서 재료를 받아 쓸 수 있어요! 이 변수를 **매개변수**라고 부르고, 넘겨주는 실제 값을 **인자**라고 해요.',
        },
        {
          kind: 'analogy',
          emoji: '🧃',
          body: '주스 기계에 사과를 넣으면 사과 주스, 딸기를 넣으면 딸기 주스가 나오는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'f-문자열과 매개변수를 함께 쓰면 멋진 맞춤 문장을 쉽게 만들 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def welcome(name):\n    print(f"환영해요, {name}님!")\n\nwelcome("파이")\nwelcome("별이")',
      expectedOutput: '환영해요, 파이님!\n환영해요, 별이님!',
      notes: [
        { line: 1, text: 'name이 밖에서 값을 받는 매개변수예요.' },
        { line: 4, text: '"파이"가 name 상자에 들어가 실행돼요.' },
      ],
    },
    practice: {
      instruction:
        '동물 이름 animal을 받아 "귀여운 {animal}!"을 출력하는 show_pet 함수를 완성해 보세요.',
      starterCode:
        'def show_pet(____):\n    print(f"귀여운 {animal}!")\n\nshow_pet("강아지")\nshow_pet("고양이")',
      missions: [
        { id: 'm1', label: '매개변수 animal 정의하기' },
        { id: 'm2', label: '귀여운 강아지!와 귀여운 고양이! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'def\\s+show_pet\\s*\\(\\s*animal\\s*\\)\\s*:',
          message: 'show_pet(animal)처럼 매개변수 이름을 animal로 적어 주세요.',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '귀여운 강아지!\n귀여운 고양이!',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에서 {animal}을 쓰고 있어요.',
        '1번째 줄 괄호 안 빈칸에 animal을 넣어 주세요.',
        '채운 뒤 실행해 두 동물이 출력되는지 확인해요.',
      ],
      solution:
        'def show_pet(animal):\n    print(f"귀여운 {animal}!")\n\nshow_pet("강아지")\nshow_pet("고양이")',
    },
  },
  {
    id: 'd179',
    day: 179,
    chapter: 7,
    week: 26,
    type: 'learn',
    title: '재료 둘 받는 함수: 쉼표로 구분하기',
    goal: '매개변수 2개를 받는 함수를 정의하고 순서에 맞게 값을 전달할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수에 재료를 여러 개 넣고 싶으면 괄호 안에 쉼표(`,`)로 나누어 적어요! 호출할 때도 같은 순서대로 쉼표로 구분해 값을 넘겨주면 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🥪',
          body: '샌드위치 기계에 첫 번째 칸엔 빵, 두 번째 칸엔 치즈를 차례로 넣는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '매개변수가 2개인데 값을 1개만 넣으면 TypeError가 나니 개수를 꼭 맞춰 주세요.',
        },
      ],
    },
    example: {
      code: 'def intro(name, grade):\n    print(f"{name}는 {grade}학년이에요.")\n\nintro("민수", 4)\nintro("서연", 5)',
      expectedOutput: '민수는 4학년이에요.\n서연는 5학년이에요.',
      notes: [
        { line: 1, text: 'name과 grade 두 매개변수를 쉼표로 구분했어요.' },
        { line: 4, text: '"민수"는 name, 4는 grade로 들어가요.' },
      ],
    },
    practice: {
      instruction:
        'menu와 price를 받아 "{menu}: {price}원"을 출력하는 show_menu 함수를 완성해 보세요.',
      starterCode:
        'def show_menu(menu, price):\n    print(f"{____}: {____}원")\n\nshow_menu("떡볶이", 3500)\nshow_menu("김밥", 3000)',
      missions: [
        { id: 'm1', label: 'menu와 price 모두 출력하기' },
        { id: 'm2', label: '떡볶이와 김밥 가격표 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\{menu\\}[\\s\\S]*\\{price\\}',
          message: '{menu}와 {price}를 사용해 출력해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '떡볶이: 3500원\n김밥: 3000원',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸에는 메뉴 이름 변수 menu를 넣어요.',
        '두 번째 빈칸에는 가격 변수 price를 넣어요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'def show_menu(menu, price):\n    print(f"{menu}: {price}원")\n\nshow_menu("떡볶이", 3500)\nshow_menu("김밥", 3000)',
    },
  },
  {
    id: 'd180',
    day: 180,
    chapter: 7,
    week: 26,
    type: 'learn',
    title: '함수 안에서 계산하기',
    goal: '매개변수로 받은 숫자를 함수 안에서 계산해 결과를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수는 글자만 출력하는 게 아니라 숫자 계산도 척척 해내요! 매개변수로 숫자를 받아 곱하거나 더한 뒤 결과를 보여 줄 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧮',
          body: '동전을 넣으면 2배로 바꿔 주는 마법 저금통처럼 입력 숫자를 계산해서 보여 줘요!',
        },
        {
          kind: 'tip',
          body: '함수 안에서 만든 계산 결과는 임시 변수에 담아 두면 읽기 훨씬 쉬워져요.',
        },
      ],
    },
    example: {
      code: 'def show_double(n):\n    print(f"{n}의 2배 = {n * 2}")\n\nshow_double(7)\nshow_double(15)',
      expectedOutput: '7의 2배 = 14\n15의 2배 = 30',
      notes: [
        { line: 2, text: '전달받은 n에 2를 곱해 출력해요.' },
      ],
    },
    practice: {
      instruction:
        '숫자 a와 b를 받아 합을 출력하는 print_sum(a, b) 함수를 완성해 보세요.',
      starterCode:
        'def print_sum(a, b):\n    total = ____\n    print(f"{a} + {b} = {total}")\n\nprint_sum(12, 8)\nprint_sum(25, 15)',
      missions: [
        { id: 'm1', label: 'a + b 계산하기' },
        { id: 'm2', label: '12 + 8 = 20과 25 + 15 = 40 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'a\\s*\\+\\s*b',
          message: 'a + b 로 두 수의 합을 구해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '12 + 8 = 20\n25 + 15 = 40',
          trim: true,
        },
      ],
      hints: [
        'total 상자에 a와 b를 더한 값을 넣어요.',
        '2번째 줄 빈칸에 a + b를 써 주세요.',
        '실행해서 두 덧셈 결과를 확인해 보세요.',
      ],
      solution:
        'def print_sum(a, b):\n    total = a + b\n    print(f"{a} + {b} = {total}")\n\nprint_sum(12, 8)\nprint_sum(25, 15)',
    },
  },
  {
    id: 'd181',
    day: 181,
    chapter: 7,
    week: 26,
    type: 'review',
    title: '26주차 복습: 나만의 응원 함수',
    goal: '매개변수 2개를 받는 함수를 직접 호출해 반복 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '26주차에 배운 함수 정의(`def`), 매개변수, 여러 번 호출하기를 복습해요! 이름과 횟수를 받아 그만큼 응원 메시지를 출력하는 함수를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📣',
          body: '응원 단장 로봇에게 친구 이름과 외칠 횟수를 알려 주면 신나게 응원해 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'for _ in range(times):를 함수 안에 넣으면 원하는 횟수만큼 반복할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def cheer_n(name, times):\n    for _ in range(times):\n        print(f"{name}, 최고!")\n\ncheer_n("파이", 2)',
      expectedOutput: '파이, 최고!\n파이, 최고!',
      notes: [
        { line: 2, text: '매개변수 times만큼 반복해요.' },
      ],
    },
    practice: {
      instruction:
        'shout(word, count) 함수를 완성해 "만세!"를 3번 출력해 보세요.',
      starterCode:
        'def shout(word, count):\n    for _ in range(____):\n        print(word)\n\nshout("만세!", ____)',
      missions: [
        { id: 'm1', label: 'range(count)로 반복하기' },
        { id: 'm2', label: '만세! 3줄 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'range\\s*\\(\\s*count\\s*\\)',
          message: 'range(count)로 count번 반복해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '만세!\n만세!\n만세!',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄 빈칸에는 횟수 매개변수 count를 넣어요.',
        '5번째 줄 빈칸에는 3을 넣어 3번 외치게 해요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'def shout(word, count):\n    for _ in range(count):\n        print(word)\n\nshout("만세!", 3)',
    },
  },
  {
    id: 'd182',
    day: 182,
    chapter: 7,
    week: 26,
    type: 'project',
    title: '놀이: 자동 안내 방송 생성기',
    goal: '함수를 여러 번 호출해 학교·놀이공원 안내 방송 대본을 자동으로 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '26주차 놀이 데이예요! 안내 방송 함수를 한 번 만들어 두면 시간과 장소만 바꿔 멋진 방송을 계속 만들 수 있는 **자동 안내 방송 생성기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎙️',
          body: '놀이공원에서 "잠시 후 퍼레이드가 시작됩니다!"라고 방송하는 자동 아나운서예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 장소나 행사 이름 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'park = "파이랜드"\nevent1 = "로봇 퍼레이드"\nevent2 = "별빛 불꽃놀이"\n\ndef announce(place, time, event):\n    print(f"📢 [{place}] {time}에 {event}가 시작됩니다!")\n\nannounce(park, "오후 2시", event1)\nannounce(park, "오후 7시", event2)',
      expectedOutput:
        '📢 [파이랜드] 오후 2시에 로봇 퍼레이드가 시작됩니다!\n📢 [파이랜드] 오후 7시에 별빛 불꽃놀이가 시작됩니다!',
      notes: [
        { line: 5, text: '방송 문장 틀을 함수로 한 번만 정의했어요.' },
        { line: 8, text: '시간과 행사만 바꿔 두 번 방송해요.' },
      ],
    },
    practice: {
      instruction:
        '공원 이름이나 행사 이름을 내 마음대로 바꿔 나만의 안내 방송을 실행해 보세요.',
      starterCode:
        'park = "파이랜드"\nevent1 = "로봇 퍼레이드"\nevent2 = "별빛 불꽃놀이"\n\ndef announce(place, time, event):\n    print(f"📢 [{place}] {time}에 {event}가 시작됩니다!")\n\nannounce(park, "오후 2시", event1)\nannounce(park, "오후 7시", event2)',
      missions: [
        { id: 'm1', label: '안내 방송 코드 오류 없이 실행하기' },
        { id: 'm2', label: '장소나 행사 이름을 1곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 park 이름을 멋진 놀이공원이나 학교 이름으로 바꿔 보세요.',
        '2번째 줄 event1의 행사를 바꿔 보아도 좋아요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'park = "우주테마파크"\nevent1 = "드론 쇼"\nevent2 = "별빛 불꽃놀이"\n\ndef announce(place, time, event):\n    print(f"📢 [{place}] {time}에 {event}가 시작됩니다!")\n\nannounce(park, "오후 2시", event1)\nannounce(park, "오후 7시", event2)',
    },
    project: {
      level: 'remix',
      baseCode:
        'park = "파이랜드"\nevent1 = "로봇 퍼레이드"\nevent2 = "별빛 불꽃놀이"\n\ndef announce(place, time, event):\n    print(f"📢 [{place}] {time}에 {event}가 시작됩니다!")\n\nannounce(park, "오후 2시", event1)\nannounce(park, "오후 7시", event2)',
      remixSlots: [
        {
          line: 1,
          label: '장소 이름',
          options: ['우주테마파크', '하늘초등학교', '코딩박물관'],
        },
        {
          line: 2,
          label: '첫 번째 행사',
          options: ['드론 쇼', '마술 공연', '보물찾기'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '자동 안내 방송 생성기',
      },
    },
  },
];
