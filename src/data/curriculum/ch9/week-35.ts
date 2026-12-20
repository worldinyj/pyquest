import type { Lesson } from '@/lib/schema';

export const week35Lessons: Lesson[] = [
  {
    id: 'd239',
    day: 239,
    chapter: 9,
    week: 35,
    type: 'learn',
    title: '글자 조각 꺼내기: 문자열 슬라이싱',
    goal: '문자열 인덱싱과 슬라이싱 [시작:끝]으로 원하는 글자 조각만 잘라낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '문자열도 리스트처럼 번호표가 붙어 있어서 `word[0]`은 첫 글자, `word[-1]`은 마지막 글자를 꺼내요! `word[시작:끝]`으로 쓰면 시작 번호부터 끝 번호 바로 앞까지 싹둑 잘라 낸답니다.',
        },
        {
          kind: 'analogy',
          emoji: '✂️',
          body: '글자 기차에서 원하는 칸만 가위로 싹둑 오려 내는 슬라이싱 마법이에요!',
        },
        {
          kind: 'tip',
          body: 'word[:3]은 처음부터 3글자, word[3:]은 3번 칸부터 끝까지를 뜻해요.',
        },
      ],
    },
    example: {
      code: 'title = "파이썬탐험대"\nprint(title[:3])\nprint(title[3:])\nprint(title[-1])',
      expectedOutput: '파이썬\n탐험대\n대',
      notes: [
        { line: 2, text: '0, 1, 2번 칸 글자인 "파이썬"만 잘라내요.' },
        { line: 3, text: '3번 칸부터 끝까지인 "탐험대"를 꺼내요.' },
      ],
    },
    practice: {
      instruction:
        'code = "PY-2026-WIN"에서 앞 2글자 "PY"와 가운데 연도 "2026"을 슬라이싱으로 출력해 보세요.',
      starterCode: 'code = "PY-2026-WIN"\nprint(code[____])\nprint(code[____])',
      missions: [
        { id: 'm1', label: '슬라이싱 기호 : 사용하기' },
        { id: 'm2', label: 'PY와 2026 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'code\\[[^\\]]*:[^\\]]*\\]',
          message: 'code[시작:끝] 모양으로 슬라이싱해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'PY\n2026',
          trim: true,
        },
      ],
      hints: [
        '앞 2글자는 0번과 1번 칸이므로 code[:2]예요.',
        '"2026"은 3번 칸부터 6번 칸까지이므로 code[3:7]이에요.',
        '두 빈칸에 :2 와 3:7 을 넣어 실행해 보세요.',
      ],
      solution: 'code = "PY-2026-WIN"\nprint(code[:2])\nprint(code[3:7])',
    },
  },
  {
    id: 'd240',
    day: 240,
    chapter: 9,
    week: 35,
    type: 'learn',
    title: '거꾸로 읽어도 똑같아! 문자열 뒤집기',
    goal: '슬라이싱 [::-1]로 문자열을 거꾸로 뒤집고 회문(앞뒤가 같은 말)을 판별할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '슬라이싱 뒤에 간격 `-1`을 붙여 `word[::-1]`이라고 쓰면 문자열이 통째로 거꾸로 뒤집혀요! 뒤집은 글자가 원래 글자와 같으면 "토마토", "기러기" 같은 **회문**이랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🪞',
          body: '단어를 거울에 비춰 거꾸로 읽어 보고 원래 글자와 똑같은지 비교하는 거울 놀이예요!',
        },
        {
          kind: 'tip',
          body: 'word == word[::-1] 한 줄이면 회문인지 True/False로 바로 확인할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'w = "토마토"\nrev = w[::-1]\nprint(rev, w == rev)',
      expectedOutput: '토마토 True',
      notes: [
        { line: 2, text: '[::-1]은 끝에서 처음으로 거꾸로 읽어요.' },
      ],
    },
    practice: {
      instruction:
        '단어 word가 회문이면 True, 아니면 False를 돌려주는 is_palindrome(word) 함수를 완성해 보세요.',
      starterCode:
        'def is_palindrome(word):\n    return word == ____\n\nprint(is_palindrome("기러기"), is_palindrome("파이썬"))',
      missions: [
        { id: 'm1', label: 'word[::-1]로 회문 판별하기' },
        { id: 'm2', label: 'True False 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert is_palindrome("기러기") is True and is_palindrome("파이썬") is False',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True False',
          trim: true,
        },
      ],
      hints: [
        '문자열을 뒤집는 표현은 word[::-1]이에요.',
        '2번째 줄 빈칸에 word[::-1]을 넣어 주세요.',
        '실행해서 True False가 나오는지 확인해요.',
      ],
      solution:
        'def is_palindrome(word):\n    return word == word[::-1]\n\nprint(is_palindrome("기러기"), is_palindrome("파이썬"))',
    },
  },
  {
    id: 'd241',
    day: 241,
    chapter: 9,
    week: 35,
    type: 'learn',
    title: '대문자·소문자 변신: upper, lower, title',
    goal: 'upper(), lower(), title()로 영어 문자열의 대소문자를 자유롭게 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`upper()`는 모든 알파벳을 대문자로, `lower()`는 소문자로 바꿔 줘요! `title()`은 단어의 첫 글자만 멋지게 대문자로 만들어 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔤',
          body: '영어 글자 모자를 모두 큰 모자(upper)나 작은 모자(lower)로 한 번에 갈아 씌우는 버튼이에요!',
        },
        {
          kind: 'tip',
          body: '사용자 입력을 lower()로 통일해 비교하면 "YES"나 "yes" 모두 정답으로 처리할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'msg = "hello pyquest"\nprint(msg.upper())\nprint(msg.title())',
      expectedOutput: 'HELLO PYQUEST\nHello Pyquest',
      notes: [
        { line: 2, text: '전부 대문자로 바꿔요.' },
        { line: 3, text: '각 단어의 첫 글자만 대문자로 바꿔요.' },
      ],
    },
    practice: {
      instruction:
        'name = "PyThOn"을 모두 소문자로, 그리고 모두 대문자로 차례대로 출력해 보세요.',
      starterCode: 'name = "PyThOn"\nprint(name.____())\nprint(name.____())',
      missions: [
        { id: 'm1', label: 'lower()와 upper() 사용하기' },
        { id: 'm2', label: 'python과 PYTHON 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'name\\.lower\\s*\\(\\s*\\)[\\s\\S]*name\\.upper\\s*\\(\\s*\\)',
          message: 'name.lower()와 name.upper()를 순서대로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'python\nPYTHON',
          trim: true,
        },
      ],
      hints: [
        '소문자는 lower(), 대문자는 upper()예요.',
        '2번째 줄에 lower, 3번째 줄에 upper를 적어 주세요.',
        '실행해서 결과를 확인해요.',
      ],
      solution: 'name = "PyThOn"\nprint(name.lower())\nprint(name.upper())',
    },
  },
  {
    id: 'd242',
    day: 242,
    chapter: 9,
    week: 35,
    type: 'learn',
    title: '앞뒤 공백 청소와 글자 바꾸기: strip과 replace',
    goal: 'strip()으로 앞뒤 공백을 없애고 replace(옛글자, 새글자)로 원하는 글자를 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`strip()`은 문자열 맨 앞과 맨 뒤에 실수로 들어간 띄어쓰기를 깔끔하게 털어 내요! `replace(옛글자, 새글자)`는 문장 속 특정 글자를 새 글자로 모두 바꿔 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧹',
          body: 'strip()은 양쪽 먼지 털이개, replace()는 틀린 글자를 새 스티커로 덮어 붙이는 도구예요!',
        },
        {
          kind: 'tip',
          body: 'text.strip().replace(" ", "_")처럼 점(.)으로 이어서 두 작업을 한 줄에 할 수도 있어요.',
        },
      ],
    },
    example: {
      code: 'raw = "  안녕 파이!  "\nclean = raw.strip().replace("파이", "탐험가")\nprint(clean)',
      expectedOutput: '안녕 탐험가!',
      notes: [
        { line: 2, text: '먼저 앞뒤 공백을 없애고 "파이"를 "탐험가"로 바꿔요.' },
      ],
    },
    practice: {
      instruction:
        'raw = "  파이-코딩-탐험대  "의 앞뒤 공백을 없애고 "-"를 띄어쓰기 " "로 바꿔 출력해 보세요.',
      starterCode:
        'raw = "  파이-코딩-탐험대  "\nfixed = raw.____().replace("-", " ")\nprint(fixed)',
      missions: [
        { id: 'm1', label: 'strip()으로 앞뒤 공백 제거하기' },
        { id: 'm2', label: '파이 코딩 탐험대 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'raw\\.strip\\s*\\(\\s*\\)',
          message: 'raw.strip()으로 앞뒤 공백을 지워 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이 코딩 탐험대',
          trim: true,
        },
      ],
      hints: [
        '양쪽 공백을 지우는 메서드는 strip이에요.',
        '2번째 줄 빈칸에 strip을 넣어 주세요.',
        '실행해서 깔끔한 문장을 확인해요!',
      ],
      solution:
        'raw = "  파이-코딩-탐험대  "\nfixed = raw.strip().replace("-", " ")\nprint(fixed)',
    },
  },
  {
    id: 'd243',
    day: 243,
    chapter: 9,
    week: 35,
    type: 'learn',
    title: '글자 찾고 세기: startswith, endswith, count',
    goal: 'startswith(), endswith(), count()로 문자열의 패턴과 등장 횟수를 검사할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`startswith("앞")`은 특정 글자로 시작하는지, `endswith("뒤")`는 끝나는지 참·거짓으로 알려 줘요! `count("글자")`는 그 글자가 몇 번 들어 있는지 정확히 세어 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔎',
          body: '파일 이름이 ".png"로 끝나는 그림 파일인지, 문장에 "파이"가 몇 번 나오는지 찾는 돋보기예요!',
        },
        {
          kind: 'tip',
          body: 'find("글자")는 처음 나오는 위치 번호를 알려 주고, 없으면 -1을 돌려줘요.',
        },
      ],
    },
    example: {
      code: 'file_name = "cat_photo.png"\nprint(file_name.startswith("cat"))\nprint(file_name.endswith(".png"))\nprint("banana".count("a"))',
      expectedOutput: 'True\nTrue\n3',
      notes: [
        { line: 3, text: '파일 확장자(.png)를 확인할 때 자주 써요.' },
      ],
    },
    practice: {
      instruction:
        'files 리스트에서 ".py"로 끝나는 파이썬 파일만 골라 새 리스트로 출력해 보세요.',
      starterCode:
        'files = ["game.py", "memo.txt", "quiz.py", "pic.png"]\npy_files = [f for f in files if f.____(".py")]\nprint(py_files)',
      missions: [
        { id: 'm1', label: 'endswith(".py")로 파이썬 파일 거르기' },
        { id: 'm2', label: "['game.py', 'quiz.py'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'f\\.endswith\\s*\\(\\s*["\']\\.py["\']\\s*\\)',
          message: 'f.endswith(".py")로 끝 글자를 확인해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['game.py', 'quiz.py']",
          trim: true,
        },
      ],
      hints: [
        '특정 글자로 끝나는지 확인하는 메서드는 endswith예요.',
        '2번째 줄 빈칸에 endswith를 넣어 주세요.',
        '실행해서 파이썬 파일 2개만 골라지는지 확인해요.',
      ],
      solution:
        'files = ["game.py", "memo.txt", "quiz.py", "pic.png"]\npy_files = [f for f in files if f.endswith(".py")]\nprint(py_files)',
    },
  },
  {
    id: 'd244',
    day: 244,
    chapter: 9,
    week: 35,
    type: 'review',
    title: '35주차 복습: 깔끔한 아이디 정리기',
    goal: 'strip(), lower(), replace()를 이어 붙여 사용자 아이디를 규칙에 맞게 정리할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '35주차에 배운 문자열 다듬기 도구들을 한 번에 복습해요! 앞뒤 공백을 없애고 소문자로 바꾼 뒤, 가운데 띄어쓰기를 밑줄(`_`)로 바꾸는 **아이디 정리 함수**를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🪪',
          body: '삐뚤빼뚤 적힌 닉네임을 깔끔한 게임 아이디 규칙에 맞게 다림질해 주는 기계예요!',
        },
        {
          kind: 'tip',
          body: 'raw.strip().lower().replace(" ", "_")처럼 순서대로 연결하면 한 줄로 끝나요.',
        },
      ],
    },
    example: {
      code: 'def clean_id(s):\n    return s.strip().lower().replace(" ", "_")\n\nprint(clean_id("  Star Hero  "))',
      expectedOutput: 'star_hero',
      notes: [
        { line: 2, text: '공백 제거 → 소문자 → 밑줄 치환을 차례대로 실행해요.' },
      ],
    },
    practice: {
      instruction:
        '앞뒤 공백을 지우고 대문자로 바꾼 뒤 띄어쓰기를 "-"로 바꾸는 make_code(s) 함수를 완성해 보세요.',
      starterCode:
        'def make_code(s):\n    return s.strip().____().replace(" ", "-")\n\nprint(make_code("  sky runner  "))',
      missions: [
        { id: 'm1', label: 'upper()로 대문자 코드 만들기' },
        { id: 'm2', label: 'SKY-RUNNER 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert make_code("  sky runner  ") == "SKY-RUNNER" and make_code(" py quest ") == "PY-QUEST"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'SKY-RUNNER',
          trim: true,
        },
      ],
      hints: [
        '모두 대문자로 바꾸는 메서드는 upper예요.',
        '2번째 줄 빈칸에 upper를 적어 주세요.',
        '실행해서 SKY-RUNNER가 나오는지 확인해요.',
      ],
      solution:
        'def make_code(s):\n    return s.strip().upper().replace(" ", "-")\n\nprint(make_code("  sky runner  "))',
    },
  },
  {
    id: 'd245',
    day: 245,
    chapter: 9,
    week: 35,
    type: 'project',
    title: '놀이: 비밀 닉네임·암호 태그 생성기',
    goal: '문자열 슬라이싱, 뒤집기, 대문자 변환으로 멋진 비밀 요원 태그를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '35주차 놀이 데이예요! 영어 이름과 좋아하는 단어를 조합하고 뒤집기·대문자 변환을 더해 나만의 **비밀 요원 암호 태그**를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🕵️',
          body: '비밀 요원 본부에서 내 이름과 코드명을 멋진 암호 번호표로 찍어 주는 발급기예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 요원 이름이나 코드 단어 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'agent = "  py explorer  "\nsecret = "star"\n\nclean = agent.strip().upper().replace(" ", "_")\nrev_code = secret[::-1].upper()\ntag = f"AGENT-{clean[:2]}-{rev_code}-{len(clean)}"\nprint(f"🕵️ 요원명: {clean}")\nprint(f"🔐 암호 태그: {tag}")',
      expectedOutput: '🕵️ 요원명: PY_EXPLORER\n🔐 암호 태그: AGENT-PY-RATS-11',
      notes: [
        { line: 4, text: '공백 정리, 대문자 변환, 밑줄 치환을 한 번에 해요.' },
        { line: 5, text: '비밀 단어를 거꾸로 뒤집어 암호 코드로 만들어요.' },
      ],
    },
    practice: {
      instruction:
        '요원 이름이나 비밀 단어를 바꿔 나만의 비밀 암호 태그를 생성해 보세요.',
      starterCode:
        'agent = "  py explorer  "\nsecret = "star"\n\nclean = agent.strip().upper().replace(" ", "_")\nrev_code = secret[::-1].upper()\ntag = f"AGENT-{clean[:2]}-{rev_code}-{len(clean)}"\nprint(f"🕵️ 요원명: {clean}")\nprint(f"🔐 암호 태그: {tag}")',
      missions: [
        { id: 'm1', label: '암호 태그 생성기 오류 없이 실행하기' },
        { id: 'm2', label: '요원 이름이나 비밀 단어를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 agent를 내 영어 닉네임으로 바꿔 보세요.',
        '2번째 줄 secret을 "nova"나 "wolf"로 바꿔 보아도 좋아요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'agent = "  luna knight  "\nsecret = "nova"\n\nclean = agent.strip().upper().replace(" ", "_")\nrev_code = secret[::-1].upper()\ntag = f"AGENT-{clean[:2]}-{rev_code}-{len(clean)}"\nprint(f"🕵️ 요원명: {clean}")\nprint(f"🔐 암호 태그: {tag}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'agent = "  py explorer  "\nsecret = "star"\n\nclean = agent.strip().upper().replace(" ", "_")\nrev_code = secret[::-1].upper()\ntag = f"AGENT-{clean[:2]}-{rev_code}-{len(clean)}"\nprint(f"🕵️ 요원명: {clean}")\nprint(f"🔐 암호 태그: {tag}")',
      remixSlots: [
        {
          line: 1,
          label: '요원 이름',
          options: ['  luna knight  ', '  sky coder  ', '  mint fox  '],
        },
        {
          line: 2,
          label: '비밀 단어',
          options: ['nova', 'wolf', 'hero'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '비밀 닉네임 생성기',
      },
    },
  },
];
