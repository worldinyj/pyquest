import type { Lesson } from '@/lib/schema';

export const week36Lessons: Lesson[] = [
  {
    id: 'd246',
    day: 246,
    chapter: 9,
    week: 36,
    type: 'learn',
    title: 'f-문자열 꾸미기: 쉼표와 소수점',
    goal: 'f-문자열 서식(:, :, .1f)으로 천 단위 쉼표와 소수점 자릿수를 깔끔하게 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: 'f-문자열 중괄호 안에 콜론(`:`)을 붙이면 숫자를 멋지게 꾸밀 수 있어요! `{price:,}`는 1,000처럼 천 단위 쉼표를 넣고, `{avg:.1f}`는 소수 첫째 자리까지만 깔끔하게 보여 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧾',
          body: '영수증에 15000 대신 15,000원, 86.6666 대신 86.7점처럼 보기 좋게 인쇄해 주는 서식 도장이에요!',
        },
        {
          kind: 'tip',
          body: '{n:03d}처럼 쓰면 7을 007처럼 앞을 0으로 채워 3자리 번호로 만들 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'price = 12500\navg = 93.456\nprint(f"{price:,}원")\nprint(f"평균 {avg:.1f}점")',
      expectedOutput: '12,500원\n평균 93.5점',
      notes: [
        { line: 3, text: ':, 서식이 천 단위 쉼표를 자동으로 넣어 줘요.' },
        { line: 4, text: ':.1f 서식이 소수 첫째 자리로 반올림해요.' },
      ],
    },
    practice: {
      instruction:
        'gold = 25000을 천 단위 쉼표로 "25,000골드", rate = 87.654를 소수 첫째 자리까지 "87.7%"로 출력해 보세요.',
      starterCode:
        'gold = 25000\nrate = 87.654\nprint(f"{gold:____}골드")\nprint(f"{rate:____}%")',
      missions: [
        { id: 'm1', label: '천 단위 쉼표(,)와 소수 첫째 자리(.1f) 서식 쓰기' },
        { id: 'm2', label: '25,000골드와 87.7% 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'gold:,[\\s\\S]*rate:\\.1f',
          message: '{gold:,}와 {rate:.1f} 서식을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '25,000골드\n87.7%',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸에는 천 단위 쉼표 , 를 넣어요.',
        '두 번째 빈칸에는 소수 1자리 .1f 를 넣어요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'gold = 25000\nrate = 87.654\nprint(f"{gold:,}골드")\nprint(f"{rate:.1f}%")',
    },
  },
  {
    id: 'd247',
    day: 247,
    chapter: 9,
    week: 36,
    type: 'learn',
    title: '쉼표 데이터 쪼개기: CSV 한 줄 읽기',
    goal: 'split(",")로 쉼표로 구분된 CSV 문자열을 나누고 숫자 부분을 int()로 변환할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '엑셀이나 표 데이터는 `"파이,95,88"`처럼 쉼표로 값을 구분한 **CSV** 형식으로 자주 저장돼요! `split(",")`으로 쪼갠 뒤 숫자 글자는 `int()`로 바꿔 계산하면 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📑',
          body: '쉼표(,)마다 점선이 그어진 성적표 띠를 톡톡 떼어 이름과 점수로 나누는 거예요!',
        },
        {
          kind: 'tip',
          body: 'split(",") 결과는 모두 문자열이므로 덧셈하기 전에 꼭 int()로 바꿔 주세요.',
        },
      ],
    },
    example: {
      code: 'row = "파이,90,100"\nname, kor, math = row.split(",")\ntotal = int(kor) + int(math)\nprint(f"{name} 합계: {total}점")',
      expectedOutput: '파이 합계: 190점',
      notes: [
        { line: 2, text: '쉼표로 나눈 3개 값을 언패킹으로 한 번에 받아요.' },
      ],
    },
    practice: {
      instruction:
        'row = "사과,1500,4"를 쉼표로 쪼개 가격 × 개수로 "사과 6000원"을 출력해 보세요.',
      starterCode:
        'row = "사과,1500,4"\nitem, price, qty = row.split(____)\nprint(f"{item} {int(price) * int(qty)}원")',
      missions: [
        { id: 'm1', label: 'split(",")으로 CSV 나누기' },
        { id: 'm2', label: '사과 6000원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'row\\.split\\s*\\(\\s*["\'],["\']\\s*\\)',
          message: 'row.split(",")으로 쉼표 기준 분리해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '사과 6000원',
          trim: true,
        },
      ],
      hints: [
        '데이터가 쉼표(,)로 구분되어 있어요.',
        '2번째 줄 빈칸에 ","를 넣어 주세요.',
        '실행해서 사과 6000원이 나오는지 확인해요.',
      ],
      solution:
        'row = "사과,1500,4"\nitem, price, qty = row.split(",")\nprint(f"{item} {int(price) * int(qty)}원")',
    },
  },
  {
    id: 'd248',
    day: 248,
    chapter: 9,
    week: 36,
    type: 'learn',
    title: '숫자일까 글자일까? isdigit과 isalpha',
    goal: 'isdigit()과 isalpha()로 문자열이 숫자만 있는지, 글자만 있는지 안전하게 검사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`isdigit()`은 문자열이 모두 숫자로만 이루어졌는지, `isalpha()`는 모두 글자로만 이루어졌는지 확인해요! `int()`로 바꾸기 전에 `isdigit()`으로 먼저 검사하면 오류를 완벽하게 막을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🛂',
          body: '숫자 전용 입구에서 "정말 숫자만 들어 있나요?"라고 미리 확인하는 안전 검사대예요!',
        },
        {
          kind: 'tip',
          body: '문장 안에서 숫자 글자만 골라낼 때도 if ch.isdigit(): 으로 아주 쉽게 뽑아낼 수 있어요.',
        },
      ],
    },
    example: {
      code: 'print("2026".isdigit(), "20a6".isdigit())\nprint("파이썬".isalpha(), "파이1".isalpha())',
      expectedOutput: 'True False\nTrue False',
      notes: [
        { line: 1, text: '"20a6"에는 a가 섞여 있어 isdigit()이 False예요.' },
      ],
    },
    practice: {
      instruction:
        '비밀 코드 "A7B3C9"에서 숫자인 글자만 골라 모두 더한 합(7+3+9=19)을 출력해 보세요.',
      starterCode:
        'code = "A7B3C9"\ntotal = 0\nfor ch in code:\n    if ch.____():\n        total += int(ch)\nprint(total)',
      missions: [
        { id: 'm1', label: 'ch.isdigit()으로 숫자 글자 판별하기' },
        { id: 'm2', label: '19 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'ch\\.isdigit\\s*\\(\\s*\\)',
          message: 'ch.isdigit()으로 숫자인지 확인해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '19',
          trim: true,
        },
      ],
      hints: [
        '숫자만 있는지 확인하는 메서드는 isdigit예요.',
        '4번째 줄 빈칸에 isdigit을 넣어 주세요.',
        '실행해서 19가 나오는지 확인해요.',
      ],
      solution:
        'code = "A7B3C9"\ntotal = 0\nfor ch in code:\n    if ch.isdigit():\n        total += int(ch)\nprint(total)',
    },
  },
  {
    id: 'd249',
    day: 249,
    chapter: 9,
    week: 36,
    type: 'learn',
    title: '글자의 비밀 번호: ord()와 chr()',
    goal: 'ord()로 문자의 숫자 코드(유니코드)를 구하고 chr()로 숫자를 다시 문자로 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '컴퓨터는 모든 글자를 고유한 숫자 번호로 기억해요! `ord("A")`는 글자를 숫자 `65`로, `chr(65)`는 숫자를 다시 글자 `"A"`로 바꿔 주는 암호 열쇠랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔑',
          body: 'A는 65번 사물함, B는 66번 사물함처럼 글자와 사물함 번호를 서로 바꿔 주는 열쇠예요!',
        },
        {
          kind: 'tip',
          body: 'chr(ord("A") + 1)은 "B", chr(ord("A") + 2)는 "C"가 되어 암호를 만들 수 있어요!',
        },
      ],
    },
    example: {
      code: 'print(ord("A"), ord("B"))\nprint(chr(65), chr(67))\nprint(chr(ord("A") + 3))',
      expectedOutput: '65 66\nA C\nD',
      notes: [
        { line: 3, text: '"A"에서 3칸 뒤 알파벳인 "D"를 만들었어요.' },
      ],
    },
    practice: {
      instruction:
        '알파벳 ch를 한 칸 뒤 알파벳으로 바꿔 돌려주는 next_char(ch) 함수를 완성해 보세요.',
      starterCode:
        'def next_char(ch):\n    return ____(ord(ch) + 1)\n\nprint(next_char("A"), next_char("P"))',
      missions: [
        { id: 'm1', label: 'chr(ord(ch) + 1)로 다음 글자 반환하기' },
        { id: 'm2', label: 'B Q 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert next_char("A") == "B" and next_char("P") == "Q"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'B Q',
          trim: true,
        },
      ],
      hints: [
        '숫자 코드를 다시 글자로 바꾸는 함수는 chr이에요.',
        '2번째 줄 빈칸에 chr을 넣어 주세요.',
        '실행해서 B Q가 나오는지 확인해요.',
      ],
      solution:
        'def next_char(ch):\n    return chr(ord(ch) + 1)\n\nprint(next_char("A"), next_char("P"))',
    },
  },
  {
    id: 'd250',
    day: 250,
    chapter: 9,
    week: 36,
    type: 'learn',
    title: '시저 암호 만들기: 글자 밀어 암호화하기',
    goal: 'ord()와 chr()을 반복문과 결합해 대문자 단어를 shift칸 민 시저 암호로 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '옛날 로마의 **시저 암호**는 알파벳을 정해진 칸수(`shift`)만큼 오른쪽으로 밀어 비밀 편지를 쓰는 방법이에요! Z를 넘어가면 다시 A로 돌아오도록 `% 26` 나머지를 사용한답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔐',
          body: '알파벳 26글자가 적힌 원판 다이얼을 오른쪽으로 3칸 찰칵 돌려 암호를 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: 'base = ord("A")로 두고 (ord(ch) - base + shift) % 26 + base 를 쓰면 Z 다음이 A로 연결돼요.',
        },
      ],
    },
    example: {
      code: 'def encode(text, shift):\n    out = ""\n    for ch in text: out += chr((ord(ch) - 65 + shift) % 26 + 65)\n    return out\nprint(encode("CAT", 1))',
      expectedOutput: 'DBU',
      notes: [
        { line: 3, text: 'C→D, A→B, T→U로 1칸씩 밀어 암호화해요.' },
      ],
    },
    practice: {
      instruction:
        '대문자 단어 "XYZ"를 2칸 밀어 Z 다음 A로 돌아가는 시저 암호 "ZAB"를 출력해 보세요.',
      starterCode:
        'def caesar(text, shift):\n    res = ""\n    for ch in text:\n        code = (ord(ch) - 65 + ____) % 26 + 65\n        res += chr(code)\n    return res\n\nprint(caesar("XYZ", 2))',
      missions: [
        { id: 'm1', label: 'shift만큼 밀어 시저 암호 완성하기' },
        { id: 'm2', label: 'ZAB 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert caesar("XYZ", 2) == "ZAB" and caesar("ABC", 3) == "DEF"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'ZAB',
          trim: true,
        },
      ],
      hints: [
        '밀어 줄 칸수 매개변수 이름은 shift예요.',
        '4번째 줄 빈칸에 shift를 넣어 주세요.',
        '실행해서 ZAB가 나오는지 확인해요!',
      ],
      solution:
        'def caesar(text, shift):\n    res = ""\n    for ch in text:\n        code = (ord(ch) - 65 + shift) % 26 + 65\n        res += chr(code)\n    return res\n\nprint(caesar("XYZ", 2))',
    },
  },
  {
    id: 'd251',
    day: 251,
    chapter: 9,
    week: 36,
    type: 'review',
    title: '36주차 복습: 시저 암호 해독기',
    goal: 'shift만큼 반대 방향(-shift)으로 되돌려 시저 암호를 원래 문장으로 해독할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '36주차에 배운 `ord()`, `chr()`, 시저 암호를 복습해요! 암호를 만들 때 `+ shift`로 밀었으니, 해독할 때는 `- shift`로 되돌리면 원래 비밀 메시지가 짠 나타난답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔓',
          body: '오른쪽으로 3칸 돌렸던 암호 다이얼을 왼쪽으로 3칸 돌려 잠금을 여는 거예요!',
        },
        {
          kind: 'tip',
          body: '파이썬의 % 26은 음수도 0~25 사이로 깔끔하게 바꿔 줘서 A에서 뒤로 가도 Z가 돼요.',
        },
      ],
    },
    example: {
      code: 'def decode(text, shift):\n    return "".join(chr((ord(c) - 65 - shift) % 26 + 65) for c in text)\n\nprint(decode("DBU", 1))',
      expectedOutput: 'CAT',
      notes: [
        { line: 2, text: 'shift만큼 빼서 원래 알파벳으로 되돌려요.' },
      ],
    },
    practice: {
      instruction:
        '3칸 밀려 암호화된 "SBWKRQ"을 해독해 원래 단어 "PYTHON"을 출력해 보세요.',
      starterCode:
        'def decode(text, shift):\n    res = ""\n    for c in text:\n        res += chr((ord(c) - 65 ____ shift) % 26 + 65)\n    return res\n\nprint(decode("SBWKRQ", 3))',
      missions: [
        { id: 'm1', label: '- shift로 시저 암호 해독하기' },
        { id: 'm2', label: 'PYTHON 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert decode("SBWKRQ", 3) == "PYTHON" and decode("ZAB", 2) == "XYZ"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'PYTHON',
          trim: true,
        },
      ],
      hints: [
        '암호화할 때 더했던 shift를 반대로 빼야 해요.',
        '4번째 줄 빈칸에 - 기호를 넣어 주세요.',
        '실행해서 숨겨진 단어 PYTHON을 찾아내요!',
      ],
      solution:
        'def decode(text, shift):\n    res = ""\n    for c in text:\n        res += chr((ord(c) - 65 - shift) % 26 + 65)\n    return res\n\nprint(decode("SBWKRQ", 3))',
    },
  },
  {
    id: 'd252',
    day: 252,
    chapter: 9,
    week: 36,
    type: 'project',
    title: '놀이: 파이 암호소 비밀 편지 기계',
    goal: '시저 암호화 함수와 해독 함수를 조합해 영어 비밀 편지를 암호화·복호화할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '36주차 놀이 데이예요! 영어 메시지와 비밀 열쇠 숫자(`key`)를 넣으면 띄어쓰기는 그대로 두고 알파벳만 멋지게 암호화하고 다시 해독해 주는 **비밀 편지 기계**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '✉️',
          body: '친구와 둘만 아는 열쇠 숫자로 비밀 편지를 잠그고 열어 보는 암호 통신기예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 비밀 메시지나 암호 열쇠 숫자 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'message = "HELLO PYQUEST"\nkey = 3\n\ndef shift_msg(text, k):\n    out = ""\n    for ch in text.upper():\n        if "A" <= ch <= "Z":\n            out += chr((ord(ch) - 65 + k) % 26 + 65)\n        else:\n            out += ch\n    return out\n\nlocked = shift_msg(message, key)\nunlocked = shift_msg(locked, -key)\nprint(f"🔐 암호문(열쇠 {key}): {locked}")\nprint(f"🔓 해독문: {unlocked}")',
      expectedOutput: '🔐 암호문(열쇠 3): KHOOR SBTXHVW\n🔓 해독문: HELLO PYQUEST',
      notes: [
        { line: 7, text: '알파벳 A~Z만 밀고 띄어쓰기나 기호는 그대로 둬요.' },
        { line: 14, text: '-key를 넣으면 정확히 원래 문장으로 복원돼요.' },
      ],
    },
    practice: {
      instruction:
        '비밀 메시지나 열쇠 숫자를 바꿔 나만의 비밀 편지를 암호화·해독해 보세요.',
      starterCode:
        'message = "HELLO PYQUEST"\nkey = 3\n\ndef shift_msg(text, k):\n    out = ""\n    for ch in text.upper():\n        if "A" <= ch <= "Z":\n            out += chr((ord(ch) - 65 + k) % 26 + 65)\n        else:\n            out += ch\n    return out\n\nlocked = shift_msg(message, key)\nunlocked = shift_msg(locked, -key)\nprint(f"🔐 암호문(열쇠 {key}): {locked}")\nprint(f"🔓 해독문: {unlocked}")',
      missions: [
        { id: 'm1', label: '비밀 편지 기계 오류 없이 실행하기' },
        { id: 'm2', label: '메시지나 열쇠 숫자를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 message를 다른 영어 문장으로 바꿔 보세요.',
        '2번째 줄 key를 5나 7로 바꾸면 암호문이 완전히 달라져요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'message = "SECRET MISSION"\nkey = 5\n\ndef shift_msg(text, k):\n    out = ""\n    for ch in text.upper():\n        if "A" <= ch <= "Z":\n            out += chr((ord(ch) - 65 + k) % 26 + 65)\n        else:\n            out += ch\n    return out\n\nlocked = shift_msg(message, key)\nunlocked = shift_msg(locked, -key)\nprint(f"🔐 암호문(열쇠 {key}): {locked}")\nprint(f"🔓 해독문: {unlocked}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'message = "HELLO PYQUEST"\nkey = 3\n\ndef shift_msg(text, k):\n    out = ""\n    for ch in text.upper():\n        if "A" <= ch <= "Z":\n            out += chr((ord(ch) - 65 + k) % 26 + 65)\n        else:\n            out += ch\n    return out\n\nlocked = shift_msg(message, key)\nunlocked = shift_msg(locked, -key)\nprint(f"🔐 암호문(열쇠 {key}): {locked}")\nprint(f"🔓 해독문: {unlocked}")',
      remixSlots: [
        {
          line: 1,
          label: '비밀 메시지',
          options: ['SECRET MISSION', 'STAR EXPLORER', 'PYTHON HERO'],
        },
        {
          line: 2,
          label: '암호 열쇠 숫자',
          options: ['1', '5', '7'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '비밀 편지 암호기',
      },
    },
  },
];
