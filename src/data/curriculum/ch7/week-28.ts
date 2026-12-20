import type { Lesson } from '@/lib/schema';

export const week28Lessons: Lesson[] = [
  {
    id: 'd190',
    day: 190,
    chapter: 7,
    week: 28,
    type: 'learn',
    title: '미리 정해 두는 기본값 매개변수',
    goal: '매개변수에 기본값을 지정해 값을 생략해도 동작하는 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`def greet(name="탐험가"):`처럼 `=`로 기본값을 정해 두면, 값을 안 넣었을 때 기본값이 자동으로 쓰여요! 값을 넣으면 새로 넣은 값으로 바뀌어 실행된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🍜',
          body: '라면 주문할 때 "맵기 안 고르면 기본 보통맛!"으로 정해 두는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '기본값이 있는 매개변수는 항상 일반 매개변수보다 뒤쪽에 적어야 해요.',
        },
      ],
    },
    example: {
      code: 'def greet(name="탐험가"):\n    print(f"안녕, {name}!")\n\ngreet()\ngreet("파이")',
      expectedOutput: '안녕, 탐험가!\n안녕, 파이!',
      notes: [
        { line: 4, text: '인자를 비워 두면 기본값 "탐험가"가 쓰여요.' },
        { line: 5, text: '"파이"를 넣으면 기본값 대신 "파이"가 쓰여요.' },
      ],
    },
    practice: {
      instruction:
        '횟수 n의 기본값이 2인 repeat_hi(n=2) 함수를 완성해 보세요.',
      starterCode: 'def repeat_hi(____):\n    return "안녕!" * n\n\nprint(repeat_hi())\nprint(repeat_hi(3))',
      missions: [
        { id: 'm1', label: '기본값 매개변수 n=2 설정하기' },
        { id: 'm2', label: '안녕!안녕!과 안녕!안녕!안녕! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert repeat_hi() == "안녕!안녕!" and repeat_hi(3) == "안녕!안녕!안녕!"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '안녕!안녕!\n안녕!안녕!안녕!',
          trim: true,
        },
      ],
      hints: [
        '매개변수 이름 뒤에 =2를 붙이면 기본값이 2가 돼요.',
        '1번째 줄 빈칸에 n=2를 넣어 주세요.',
        '실행해서 두 결과가 나오는지 확인해요.',
      ],
      solution: 'def repeat_hi(n=2):\n    return "안녕!" * n\n\nprint(repeat_hi())\nprint(repeat_hi(3))',
    },
  },
  {
    id: 'd191',
    day: 191,
    chapter: 7,
    week: 28,
    type: 'learn',
    title: '이름표 붙여 넘기기: 키워드 인자',
    goal: '매개변수 이름을 직접 적어 순서에 상관없이 명확하게 함수를 호출할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수를 부를 때 `make_tag(icon="⭐", name="파이")`처럼 매개변수 이름표를 붙여 넘길 수 있어요! 이것을 **키워드 인자**라고 하고, 순서가 바뀌어도 헷갈리지 않아요.',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '택배 상자에 "받는 사람=파이, 물건=배지"라고 이름표를 붙이면 순서를 바꿔 써도 정확히 배달돼요!',
        },
        {
          kind: 'tip',
          body: '매개변수가 3개 이상일 때 키워드 인자를 쓰면 코드가 훨씬 읽기 좋아져요.',
        },
      ],
    },
    example: {
      code: 'def make_card(name, team):\n    return f"[{team}] {name}"\n\nprint(make_card(team="별빛", name="파이"))',
      expectedOutput: '[별빛] 파이',
      notes: [
        { line: 4, text: '이름표를 붙여서 team을 먼저 써도 정확히 들어가요.' },
      ],
    },
    practice: {
      instruction:
        '키워드 인자를 사용해 power(base, exp)에 exp=3, base=2를 넘겨 8을 출력해 보세요.',
      starterCode:
        'def power(base, exp):\n    return base ** exp\n\nprint(power(____))',
      missions: [
        { id: 'm1', label: '키워드 인자 exp=3, base=2 사용하기' },
        { id: 'm2', label: '8 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'exp\\s*=\\s*3[\\s\\S]*base\\s*=\\s*2|base\\s*=\\s*2[\\s\\S]*exp\\s*=\\s*3',
          message: 'exp=3, base=2 처럼 키워드 인자로 넘겨 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '8',
          trim: true,
        },
      ],
      hints: [
        '2의 3제곱은 8이에요.',
        '4번째 줄 빈칸에 exp=3, base=2 를 써 주세요.',
        '실행해서 8이 나오는지 확인해 보세요.',
      ],
      solution:
        'def power(base, exp):\n    return base ** exp\n\nprint(power(exp=3, base=2))',
    },
  },
  {
    id: 'd192',
    day: 192,
    chapter: 7,
    week: 28,
    type: 'learn',
    title: '조건에 따라 다른 값 돌려주기',
    goal: '함수 안에서 if/elif/else와 return을 조합해 등급 판별 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 안에 `if / elif / else`를 넣으면 입력 값에 따라 서로 다른 결과를 `return`할 수 있어요! 점수에 따라 금·은·동 메달을 나눠 주는 함수를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏅',
          body: '운동회 기록을 입력하면 자동으로 금메달, 은메달, 동메달을 판정해 주는 심판이에요!',
        },
        {
          kind: 'tip',
          body: '가장 큰 기준(예: 90점 이상)부터 위에서 차례대로 검사해야 정확해요.',
        },
      ],
    },
    example: {
      code: 'def get_medal(score):\n    if score >= 90: return "금메달"\n    elif score >= 70: return "은메달"\n    else: return "동메달"\nprint(get_medal(95), get_medal(75))',
      expectedOutput: '금메달 은메달',
      notes: [
        { line: 2, text: '조건이 맞으면 바로 그 결과를 return하고 끝나요.' },
      ],
    },
    practice: {
      instruction:
        '온도 temp가 28 이상이면 "더워요", 15 이상이면 "시원해요", 그보다 낮으면 "추워요"를 돌려주는 weather(temp) 함수를 완성해 보세요.',
      starterCode:
        'def weather(temp):\n    if temp >= 28:\n        return "더워요"\n    elif ____:\n        return "시원해요"\n    else:\n        return "추워요"\n\nprint(weather(30), weather(20), weather(8))',
      missions: [
        { id: 'm1', label: 'elif temp >= 15 조건 완성하기' },
        { id: 'm2', label: '더워요 시원해요 추워요 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert weather(30) == "더워요" and weather(20) == "시원해요" and weather(15) == "시원해요" and weather(8) == "추워요"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '더워요 시원해요 추워요',
          trim: true,
        },
      ],
      hints: [
        '15도 이상일 때 "시원해요"가 나와야 해요.',
        '4번째 줄 빈칸에 temp >= 15 를 넣어 주세요.',
        '채운 뒤 실행해 세 날씨 문구를 확인해요.',
      ],
      solution:
        'def weather(temp):\n    if temp >= 28:\n        return "더워요"\n    elif temp >= 15:\n        return "시원해요"\n    else:\n        return "추워요"\n\nprint(weather(30), weather(20), weather(8))',
    },
  },
  {
    id: 'd193',
    day: 193,
    chapter: 7,
    week: 28,
    type: 'learn',
    title: '안전장치 넣기: 일찍 끝내는 return',
    goal: '잘못된 입력(예: 0으로 나누기)을 먼저 검사해 안전하게 return하는 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 맨 위에서 위험한 경우를 먼저 걸러내고 바로 `return`하면 오류를 막을 수 있어요! 예를 들어 나눗셈 함수에서 나누는 수가 `0`이면 미리 `"0으로 못 나눠요"`를 돌려준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: '놀이공원 입구에서 키를 먼저 재고 안전하지 않으면 입장을 미리 안내하는 안전요원이에요!',
        },
        {
          kind: 'tip',
          body: 'if 안에서 바로 return하면 아래 코드는 실행되지 않아서 else 없이도 깔끔해져요.',
        },
      ],
    },
    example: {
      code: 'def safe_div(a, b):\n    if b == 0:\n        return 0\n    return a // b\nprint(safe_div(10, 2), safe_div(10, 0))',
      expectedOutput: '5 0',
      notes: [
        { line: 2, text: 'b가 0이면 나눗셈 전에 바로 0을 돌려줘 오류를 막아요.' },
      ],
    },
    practice: {
      instruction:
        '나이 age가 0 미만이면 "잘못된 나이"를 돌려주고, 아니면 f"{age}살"을 돌려주는 format_age 함수를 완성해 보세요.',
      starterCode:
        'def format_age(age):\n    if ____:\n        return "잘못된 나이"\n    return f"{age}살"\n\nprint(format_age(-3))\nprint(format_age(11))',
      missions: [
        { id: 'm1', label: 'age < 0 일 때 조기 return 하기' },
        { id: 'm2', label: '잘못된 나이와 11살 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert format_age(-3) == "잘못된 나이" and format_age(0) == "0살" and format_age(11) == "11살"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '잘못된 나이\n11살',
          trim: true,
        },
      ],
      hints: [
        '0 미만은 age < 0으로 써요.',
        '2번째 줄 빈칸에 age < 0 을 넣어 주세요.',
        '실행해서 두 결과를 확인해 보세요.',
      ],
      solution:
        'def format_age(age):\n    if age < 0:\n        return "잘못된 나이"\n    return f"{age}살"\n\nprint(format_age(-3))\nprint(format_age(11))',
    },
  },
  {
    id: 'd194',
    day: 194,
    chapter: 7,
    week: 28,
    type: 'learn',
    title: '함수 안에서 반복문 돌리기',
    goal: '함수 안에 for 반복문과 누적 변수를 넣어 1부터 n까지의 합 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수 안에 `for` 반복문을 넣으면 반복 계산을 버튼 하나로 끝낼 수 있어요! `total = 0`으로 시작해 숫자를 차곡차곡 더한 뒤 `return total`로 결과를 돌려줘요.',
        },
        {
          kind: 'analogy',
          emoji: '🪜',
          body: '1층부터 n층까지 계단 위의 코인을 모두 줍고 꼭대기에서 총개수를 보고하는 로봇이에요!',
        },
        {
          kind: 'tip',
          body: 'return total은 for 반복문 바깥(같은 들여쓰기)에 써야 끝까지 다 더한 뒤 돌려줘요!',
        },
      ],
    },
    example: {
      code: 'def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total',
      expectedOutput: '',
      notes: [
        { line: 3, text: '1부터 n까지 포함하려면 range(1, n + 1)이에요.' },
        { line: 5, text: '반복이 모두 끝난 뒤 return해요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 n까지 모두 더한 값을 return하는 sum_to(n) 함수를 완성해 보세요.',
      starterCode:
        'def sum_to(n):\n    total = 0\n    for i in range(1, ____):\n        total += i\n    return total\n\nprint(sum_to(5))\nprint(sum_to(10))',
      missions: [
        { id: 'm1', label: '1부터 n까지 누적 합 반환하기' },
        { id: 'm2', label: '15와 55 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert sum_to(5) == 15 and sum_to(10) == 55 and sum_to(1) == 1',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '15\n55',
          trim: true,
        },
      ],
      hints: [
        'range(1, 끝)은 끝 숫자 바로 앞까지 돌아요.',
        'n까지 포함하려면 끝 자리에 n + 1을 써 주세요.',
        '3번째 줄 빈칸에 n + 1을 넣고 실행해 보세요.',
      ],
      solution:
        'def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n\nprint(sum_to(5))\nprint(sum_to(10))',
    },
  },
  {
    id: 'd195',
    day: 195,
    chapter: 7,
    week: 28,
    type: 'review',
    title: '28주차 복습: 박물관 입장료 함수',
    goal: '기본값 매개변수와 if 조건을 조합해 입장료 계산 함수를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '28주차에 배운 기본값 매개변수와 조건 분기 `return`을 함께 복습해요! 나이와 할인 쿠폰 여부(`coupon=False`)에 따라 입장료를 계산하는 함수를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎟️',
          body: '어린이 요금을 계산하고 쿠폰이 있으면 1000원을 더 깎아 주는 자동 매표소예요!',
        },
        {
          kind: 'tip',
          body: '기본 요금을 먼저 정한 뒤 if coupon: 으로 추가 할인을 빼면 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'def ticket(age, coupon=False):\n    fee = 3000 if age < 13 else 6000\n    if coupon: fee -= 1000\n    return fee\nprint(ticket(10), ticket(10, True))',
      expectedOutput: '3000 2000',
      notes: [
        { line: 1, text: 'coupon을 안 적으면 기본값 False가 돼요.' },
      ],
    },
    practice: {
      instruction:
        '13세 미만은 4000원, 13세 이상은 8000원이고, member=True면 1000원을 할인하는 museum_fee 함수를 완성해 보세요.',
      starterCode:
        'def museum_fee(age, member=False):\n    fee = 4000 if age < 13 else 8000\n    if ____:\n        fee -= 1000\n    return fee\n\nprint(museum_fee(11))\nprint(museum_fee(11, True))\nprint(museum_fee(15, member=True))',
      missions: [
        { id: 'm1', label: '회원 할인 조건 완성하기' },
        { id: 'm2', label: '4000, 3000, 7000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert museum_fee(11) == 4000 and museum_fee(11, True) == 3000 and museum_fee(15, member=True) == 7000',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '4000\n3000\n7000',
          trim: true,
        },
      ],
      hints: [
        '회원일 때만 1000원을 빼야 해요.',
        '3번째 줄 빈칸에 member 를 적어 주세요.',
        '채운 뒤 실행해 세 요금을 확인해요.',
      ],
      solution:
        'def museum_fee(age, member=False):\n    fee = 4000 if age < 13 else 8000\n    if member:\n        fee -= 1000\n    return fee\n\nprint(museum_fee(11))\nprint(museum_fee(11, True))\nprint(museum_fee(15, member=True))',
    },
  },
  {
    id: 'd196',
    day: 196,
    chapter: 7,
    week: 28,
    type: 'project',
    title: '놀이: 캐릭터 스테이터스 카드',
    goal: '기본값·조건·반복문을 담은 함수로 멋진 게임 캐릭터 카드를 생성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '28주차 놀이 데이예요! 캐릭터의 레벨과 직업에 따라 등급과 별 게이지를 자동으로 그려 주는 **캐릭터 스테이터스 카드**를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: 'RPG 게임에서 내 영웅의 능력치를 한눈에 보여 주는 반짝이는 프로필 카드예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 영웅 이름, 직업, 레벨 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'hero = "파이"\njob = "별빛 마법사"\nlevel = 7\n\ndef rank_label(lv):\n    if lv >= 8: return "전설"\n    elif lv >= 5: return "고수"\n    return "새싹"\n\ndef make_card(name, role, lv=1):\n    bar = "★" * min(lv, 10)\n    print(f"=== 🛡️ {name} ({role}) ===")\n    print(f"Lv.{lv} [{rank_label(lv)}] {bar}")\n\nmake_card(hero, job, level)',
      expectedOutput:
        '=== 🛡️ 파이 (별빛 마법사) ===\nLv.7 [고수] ★★★★★★★',
      notes: [
        { line: 5, text: '레벨에 따라 등급 이름을 돌려주는 함수예요.' },
        { line: 10, text: 'lv=1 기본값을 둔 카드 생성 함수예요.' },
      ],
    },
    practice: {
      instruction:
        '영웅 이름, 직업, 레벨을 바꿔 나만의 캐릭터 카드를 만들어 보세요.',
      starterCode:
        'hero = "파이"\njob = "별빛 마법사"\nlevel = 7\n\ndef rank_label(lv):\n    if lv >= 8: return "전설"\n    elif lv >= 5: return "고수"\n    return "새싹"\n\ndef make_card(name, role, lv=1):\n    bar = "★" * min(lv, 10)\n    print(f"=== 🛡️ {name} ({role}) ===")\n    print(f"Lv.{lv} [{rank_label(lv)}] {bar}")\n\nmake_card(hero, job, level)',
      missions: [
        { id: 'm1', label: '캐릭터 카드 코드 오류 없이 실행하기' },
        { id: 'm2', label: '이름·직업·레벨 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 hero나 2번째 줄 job을 멋진 이름으로 바꿔 보세요.',
        '3번째 줄 level을 9로 바꾸면 [전설] 등급이 나와요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'hero = "루나"\njob = "번개 기사"\nlevel = 9\n\ndef rank_label(lv):\n    if lv >= 8: return "전설"\n    elif lv >= 5: return "고수"\n    return "새싹"\n\ndef make_card(name, role, lv=1):\n    bar = "★" * min(lv, 10)\n    print(f"=== 🛡️ {name} ({role}) ===")\n    print(f"Lv.{lv} [{rank_label(lv)}] {bar}")\n\nmake_card(hero, job, level)',
    },
    project: {
      level: 'extend',
      baseCode:
        'hero = "파이"\njob = "별빛 마법사"\nlevel = 7\n\ndef rank_label(lv):\n    if lv >= 8: return "전설"\n    elif lv >= 5: return "고수"\n    return "새싹"\n\ndef make_card(name, role, lv=1):\n    bar = "★" * min(lv, 10)\n    print(f"=== 🛡️ {name} ({role}) ===")\n    print(f"Lv.{lv} [{rank_label(lv)}] {bar}")\n\nmake_card(hero, job, level)',
      remixSlots: [
        {
          line: 1,
          label: '영웅 이름',
          options: ['루나', '코코', '아톰'],
        },
        {
          line: 2,
          label: '직업',
          options: ['번개 기사', '숲의 궁수', '코딩 연금술사'],
        },
        {
          line: 3,
          label: '레벨',
          options: ['3', '6', '9'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '캐릭터 스테이터스 카드',
      },
    },
  },
];
