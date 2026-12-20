import type { Lesson } from '@/lib/schema';

/**
 * Chapter 2 · Week 8 (Day 50~56)
 * 개념 계획: 변수 종합 → 오류 고치기 → 코드 읽기 → 코드 줄이기 → Ch2 정리 / 복습 / Ch2 보스: 자기소개 챗봇
 */
export const ch2Week08Lessons: Lesson[] = [
  {
    id: 'd050',
    day: 50,
    chapter: 2,
    week: 8,
    type: 'learn',
    title: '변수와 계산 종합 연습',
    goal: '여러 변수를 조합해 할인 가격과 최종 결제 금액을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 변수를 차례대로 계산해 새 변수에 담으면 복잡한 계산도 마치 이야기처럼 술술 읽혀요. 가격, 개수, 할인 금액을 변수로 나눠 계산해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '장난감 가격표에 할인 쿠폰을 쏙 적용해 최종 가격을 계산하는 똑똑한 계산대예요!',
        },
        {
          kind: 'tip',
          body: '중간 계산 결과를 subtotal 같은 변수에 담아 두면 다음 줄에서 실수할 일이 줄어들어요.',
        },
      ],
    },
    example: {
      code: 'price = 1500\ndiscount = 300\nfinal_price = price - discount\nprint(f"할인가: {final_price}원")',
      expectedOutput: '할인가: 1200원',
      notes: [
        { line: 3, text: '원래 가격에서 할인액을 빼서 final_price에 담았어요.' },
      ],
    },
    practice: {
      instruction:
        '장난감 2개(각 3000원) 가격에서 1000원 쿠폰을 할인한 최종 금액을 final_price에 저장하고 최종 금액: 5000원을 출력해 보세요.',
      starterCode:
        'price = 3000\ncount = 2\ncoupon = 1000\nfinal_price = ____\nprint(f"최종 금액: {final_price}원")',
      missions: [
        { id: 'm1', label: '변수로 final_price 계산하기' },
        { id: 'm2', label: '최종 금액: 5000원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'price\\s*\\*\\s*count\\s*-\\s*coupon',
          message: 'price * count - coupon 식으로 변수를 사용해 계산해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '최종 금액: 5000원',
          trim: true,
        },
      ],
      hints: [
        '장난감 2개 가격은 price * count예요.',
        '거기서 쿠폰 금액(coupon)을 빼 주면 돼요.',
        'final_price = price * count - coupon 으로 완성해 보세요.',
      ],
      solution:
        'price = 3000\ncount = 2\ncoupon = 1000\nfinal_price = price * count - coupon\nprint(f"최종 금액: {final_price}원")',
    },
  },
  {
    id: 'd051',
    day: 51,
    chapter: 2,
    week: 8,
    type: 'learn',
    title: '변수 오류 탐정',
    goal: '변수 이름 오타(NameError)와 문자열-숫자 오류(TypeError)를 찾아 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '변수를 쓸 때 가장 흔한 실수는 변수 이름 철자를 틀리는 `NameError`와 문자열 숫자에 숫자를 더하는 `TypeError`예요. 오류 줄을 보고 침착하게 두 가지를 고쳐 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🔎',
          body: '상자 이름표에 적힌 영어 철자를 한 글자씩 대조해 보는 꼼꼼한 탐정 놀이예요!',
        },
        {
          kind: 'tip',
          body: '변수 이름은 대소문자도 구별해요. score와 Score는 서로 다른 변수랍니다.',
        },
      ],
    },
    example: {
      code: 'coins = int("40")\ntotal = coins + 10\nprint(f"코인: {total}")',
      expectedOutput: '코인: 50',
      notes: [
        { line: 1, text: '문자열 "40"을 int()로 바꿔 TypeError를 막았어요.' },
        { line: 2, text: '변수 이름 coins 철자를 정확히 맞췄어요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드의 NameError와 TypeError를 모두 고쳐서 내 별: 15개가 나오게 만들어 보세요.',
      starterCode: 'stars = "10"\ntotal = star + 5\nprint(f"내 별: {total}개")',
      missions: [
        { id: 'm1', label: 'stars를 정수로 만들고 변수 이름 오타 고치기' },
        { id: 'm2', label: '내 별: 15개 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert total == 15',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '내 별: 15개',
          trim: true,
        },
      ],
      hints: [
        '1번째 줄 stars가 "10" 문자열로 되어 있어 5를 더할 수 없어요. 따옴표를 빼거나 int("10")으로 바꿔 주세요.',
        '2번째 줄의 star에는 끝에 s가 빠져 있어요. stars로 고쳐 주세요.',
        'stars = 10 과 total = stars + 5 로 고쳐 실행해 보세요.',
      ],
      solution: 'stars = 10\ntotal = stars + 5\nprint(f"내 별: {total}개")',
    },
  },
  {
    id: 'd052',
    day: 52,
    chapter: 2,
    week: 8,
    type: 'learn',
    title: '코드 먼저 읽고 결과 맞히기',
    goal: '변수가 위에서 아래로 어떻게 바뀌는지 머릿속으로 따라가며 결과를 예측할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '훌륭한 프로그래머는 실행하기 전에 코드를 눈으로 먼저 읽고 결과를 예상해 봐요. 변수 값이 한 줄씩 어떻게 바뀌는지 손가락으로 짚어 가며 따라가 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🧭',
          body: '지도를 보며 출발점부터 도착점까지 발자국을 한 칸씩 따라가 보는 거예요!',
        },
        {
          kind: 'tip',
          body: 'a = b 처럼 쓰면 b의 값이 a로 복사되고, 나중에 b가 바뀌어도 a는 그대로 유지돼요.',
        },
      ],
    },
    example: {
      code: 'x = 5\ny = x + 3\nx = 20\nprint(y)',
      expectedOutput: '8',
      notes: [
        { line: 2, text: '이 순간 x는 5였으므로 y에는 8이 저장돼요.' },
        { line: 3, text: 'x가 20으로 바뀌어도 이미 저장된 y는 그대로 8이에요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드를 눈으로 따라가 보고, 마지막에 출력될 b의 값을 예상해 answer 변수에 숫자로 적어 확인해 보세요.',
      starterCode:
        'a = 4\nb = a * 3\na = 100\nanswer = ____\nprint(b == answer, b)',
      missions: [
        { id: 'm1', label: 'b의 최종 값을 예측해 answer에 적기' },
        { id: 'm2', label: 'True 12 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert answer == 12',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True 12',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에서 b = a * 3을 계산할 때 a의 값은 4였어요.',
        '3번째 줄에서 a가 100으로 바뀌어도 이미 계산된 b(12)는 변하지 않아요.',
        'answer = 12 로 적고 실행해 보세요!',
      ],
      solution: 'a = 4\nb = a * 3\na = 100\nanswer = 12\nprint(b == answer, b)',
    },
  },
  {
    id: 'd053',
    day: 53,
    chapter: 2,
    week: 8,
    type: 'learn',
    title: '중복을 줄여 깔끔한 코드 쓰기',
    goal: '반복되는 값을 변수 하나로 정리해 깔끔하고 고치기 쉬운 코드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '같은 단어나 숫자가 여러 줄에 반복된다면 맨 위에서 변수 하나로 만들어 두세요. 코드가 깔끔해질 뿐 아니라 나중에 값을 바꿀 때도 딱 한 줄만 고치면 끝나요!',
        },
        {
          kind: 'analogy',
          emoji: '🎛️',
          body: '방마다 불을 끄러 다니는 대신 거실의 중앙 스위치 하나만 누르는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '변수 이름은 team, name처럼 의미를 바로 알 수 있게 지어 주세요.',
        },
      ],
    },
    example: {
      code: 'team = "파이 탐험대"\nprint(f"{team} 입장!")\nprint(f"{team} 화이팅!")',
      expectedOutput: '파이 탐험대 입장!\n파이 탐험대 화이팅!',
      notes: [
        { line: 1, text: '반복되는 팀 이름을 team 변수 하나에 모아 두었어요.' },
      ],
    },
    practice: {
      instruction:
        '반복되는 "변수 마을"을 place 변수로 정리해 첫 줄에 변수 마을 환영!, 둘째 줄에 변수 마을 최고!를 출력해 보세요.',
      starterCode:
        'place = "____"\nprint(f"{____} 환영!")\nprint(f"{____} 최고!")',
      missions: [
        { id: 'm1', label: 'place 변수에 "변수 마을" 저장해 재사용하기' },
        { id: 'm2', label: '두 줄 문장 정확히 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert place == "변수 마을"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '변수 마을 환영!\n변수 마을 최고!',
          trim: true,
        },
      ],
      hints: [
        '첫 줄 빈칸에는 변수 마을을 넣어 주세요.',
        '둘째, 셋째 줄 중괄호 안 빈칸에는 모두 place를 넣어요.',
        'place = "변수 마을", print(f"{place} 환영!"), print(f"{place} 최고!")로 완성해 보세요.',
      ],
      solution:
        'place = "변수 마을"\nprint(f"{place} 환영!")\nprint(f"{place} 최고!")',
    },
  },
  {
    id: 'd054',
    day: 54,
    chapter: 2,
    week: 8,
    type: 'learn',
    title: '챕터 2 핵심 총정리',
    goal: 'input(), int(), len(), f-string을 모두 연결해 탐험가 프로필을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '챕터 2에서 배운 변수, 자료형 변환(`int`), 글자 수(`len`), `input()`, `f-string`을 모두 하나로 합쳐 볼 시간이에요! 이 다섯 가지를 쓸 수 있으면 정말 많은 프로그램을 만들 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '🌟',
          body: '변수 마을에서 모은 다섯 개의 보석을 하나의 왕관에 끼워 완성하는 순간이에요!',
        },
        {
          kind: 'tip',
          body: 'f-string 안에서 계산 {age + 1}과 {len(name)}을 바로 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'name = input()\nage = int(input())\nprint(f"{name}({len(name)}글자) · 내년 {age + 1}살")',
      expectedOutput: '민지(2글자) · 내년 11살',
      notes: [
        { line: 1, text: '이름을 문자열로 입력받아요.' },
        { line: 2, text: '나이를 정수로 입력받아요.' },
        { line: 3, text: 'len()과 덧셈을 f-string 한 줄에 깔끔하게 담았어요.' },
      ],
    },
    practice: {
      instruction:
        '이름(민지)과 나이(10)를 입력받아 f-string으로 민지(2글자)님은 내년에 11살!을 출력해 보세요.',
      starterCode:
        'name = input()\nage = ____(input())\nprint(f"{name}({____(name)}글자)님은 내년에 {____}살!")',
      stdinSample: ['민지', '10'],
      missions: [
        { id: 'm1', label: 'int(), len(), f-string 모두 사용하기' },
        { id: 'm2', label: '민지(2글자)님은 내년에 11살! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\([\\s\\S]*len\\(',
          message: 'int()와 len()을 모두 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '민지(2글자)님은 내년에 11살!',
          trim: true,
        },
      ],
      hints: [
        'age는 int(input())으로 받아야 1을 더할 수 있어요.',
        '글자 수는 len(name), 내년 나이는 age + 1로 적어요.',
        'age = int(input()) 과 print(f"{name}({len(name)}글자)님은 내년에 {age + 1}살!")으로 완성해 보세요.',
      ],
      solution:
        'name = input()\nage = int(input())\nprint(f"{name}({len(name)}글자)님은 내년에 {age + 1}살!")',
    },
  },
  {
    id: 'd055',
    day: 55,
    chapter: 2,
    week: 8,
    type: 'review',
    title: '8주차 복습: 변수 마을 최종 점검',
    goal: '내일 Ch2 보스 챗봇을 앞두고 변수·입력·f-string 오류를 최종 점검해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '내일은 드디어 변수 마을의 보스 프로젝트 **자기소개 챗봇**이에요! 마지막 복습 미션으로 숨어 있는 작은 오류 두 개를 고쳐 보스 도전을 준비해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🤖',
          body: '챗봇의 전원을 켜기 전에 마지막 회로선 두 개를 딱 맞게 연결하는 점검 시간이에요!',
        },
        {
          kind: 'tip',
          body: 'f-string의 f와 int(input())의 괄호가 빠지지 않았는지 꼼꼼히 살펴보세요.',
        },
      ],
    },
    example: {
      code: 'hero = input()\ncoins = int(input())\nprint(f"{hero}의 보물: {coins * 2}코인")',
      expectedOutput: '파이의 보물: 100코인',
      notes: [
        { line: 2, text: '입력값을 정수로 받아 2배 계산을 준비했어요.' },
        { line: 3, text: 'f-string으로 깔끔하게 출력했어요.' },
      ],
    },
    practice: {
      instruction:
        '오류가 숨은 코드를 고쳐서 이름(파이)과 코인(50)을 받아 파이의 보물: 100코인을 출력해 보세요.',
      starterCode:
        'hero = input()\ncoins = input()\nprint("{hero}의 보물: {coins * 2}코인")',
      stdinSample: ['파이', '50'],
      missions: [
        { id: 'm1', label: 'coins를 정수로 바꾸고 f-string 고치기' },
        { id: 'm2', label: '파이의 보물: 100코인 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\(\\s*input\\(\\)\\s*\\)[\\s\\S]*f["\']',
          message: 'int(input())과 따옴표 앞 f를 모두 고쳐 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이의 보물: 100코인',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄 coins = input()을 int(input())으로 바꾸지 않으면 문자열이 2번 반복돼요.',
        '3번째 줄 따옴표 앞에 f가 빠져 있어서 {hero}가 그대로 나와요.',
        'coins = int(input()) 과 print(f"{hero}의 보물: {coins * 2}코인") 으로 고쳐 보세요.',
      ],
      solution:
        'hero = input()\ncoins = int(input())\nprint(f"{hero}의 보물: {coins * 2}코인")',
    },
  },
  {
    id: 'd056',
    day: 56,
    chapter: 2,
    week: 8,
    type: 'project',
    title: 'Ch2 보스: 자기소개 챗봇',
    goal: '변수, input(), int(), f-string을 모두 담아 대화하는 나만의 자기소개 챗봇을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '와! 변수 마을의 마지막 보스 프로젝트까지 왔어요! 챗봇 이름과 말투를 내 마음대로 꾸미고, 입력받은 친구의 이름·나이·꿈으로 반갑게 대답하는 **자기소개 챗봇**을 완성해 👑 챕터 보물상자를 받아 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '👑',
          body: '변수 마을을 정복한 탐험가가 직접 만든 첫 번째 똑똑한 AI 친구 로봇이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 챗봇 이름이나 응원 문구 중 한 곳만 바꿔도 성공! 입력값 탭의 이름·나이·꿈도 바꿔서 대화해 보세요.',
        },
      ],
    },
    example: {
      code: 'bot_name = "파이봇"\ncheer = "멋진 꿈을 꼭 이룰 거야!"\nuser = input()\nage = int(input())\ndream = input()\nprint(f"🤖 안녕 {user}! 나는 {bot_name}이야.")\nprint(f"✨ {age}살 {user}({len(user)}글자)는 내년에 {age + 1}살이네! {dream}라니, {cheer}")',
      expectedOutput:
        '🤖 안녕 하준! 나는 파이봇이야.\n✨ 11살 하준(2글자)는 내년에 12살이네! 게임 개발자라니, 멋진 꿈을 꼭 이룰 거야!',
      notes: [
        { line: 1, text: '내가 만든 챗봇의 멋진 이름을 지어 주세요.' },
        { line: 2, text: '챗봇이 친구에게 건넬 따뜻한 응원 한마디예요.' },
        { line: 6, text: '입력받은 정보와 len(), age + 1까지 한 번에 활용해요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 챗봇 이름이나 응원 문구 중 한 곳 이상을 바꿔 나만의 자기소개 챗봇을 완성하고 갤러리에 저장해 보세요!',
      starterCode:
        'bot_name = "파이봇"\ncheer = "멋진 꿈을 꼭 이룰 거야!"\nuser = input()\nage = int(input())\ndream = input()\nprint(f"🤖 안녕 {user}! 나는 {bot_name}이야.")\nprint(f"✨ {age}살 {user}({len(user)}글자)는 내년에 {age + 1}살이네! {dream}라니, {cheer}")',
      stdinSample: ['하준', '11', '게임 개발자'],
      missions: [
        { id: 'm1', label: '오류 없이 자기소개 챗봇 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 챗봇으로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 bot_name이나 2번째 줄 cheer를 나만의 스타일로 바꿔 보세요.',
        '에디터 아래 칩을 콕 누르면 손쉽게 챗봇 성격을 바꿀 수 있어요.',
        '한 곳 이상 바꾼 뒤 ▶ 실행 → ✔ 제출을 누르면 👑 챕터 상자와 챕터 3 지역이 열려요!',
      ],
      solution:
        'bot_name = "스타봇"\ncheer = "멋진 꿈을 꼭 이룰 거야!"\nuser = input()\nage = int(input())\ndream = input()\nprint(f"🤖 안녕 {user}! 나는 {bot_name}이야.")\nprint(f"✨ {age}살 {user}({len(user)}글자)는 내년에 {age + 1}살이네! {dream}라니, {cheer}")',
    },
    project: {
      level: 'extend',
      isBoss: true,
      baseCode:
        'bot_name = "파이봇"\ncheer = "멋진 꿈을 꼭 이룰 거야!"\nuser = input()\nage = int(input())\ndream = input()\nprint(f"🤖 안녕 {user}! 나는 {bot_name}이야.")\nprint(f"✨ {age}살 {user}({len(user)}글자)는 내년에 {age + 1}살이네! {dream}라니, {cheer}")',
      remixSlots: [
        {
          line: 1,
          label: '챗봇 이름',
          options: ['스타봇', '다람봇', '우주봇'],
        },
        {
          line: 2,
          label: '응원 한마디',
          options: [
            '최고의 전문가가 될 거야! 🚀',
            '내가 매일 응원할게! 🍀',
            '정말 반짝이는 꿈이야! ⭐',
          ],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👑 Ch2 보스: 자기소개 챗봇',
      },
    },
    reward: {
      badgeId: 'ch2-clear',
      chestTier: 'chapter',
    },
  },
];
