import type { Lesson } from '@/lib/schema';

/**
 * Chapter 1 · Week 4 (Day 22~28)
 * 개념 계획: 오류 종류(SyntaxError 등) → 괄호·따옴표 짝 → 들여쓰기 맛보기 → 디버깅 습관 → Ch1 정리 / 복습 / Ch1 보스: 나만의 명함
 */
export const ch1Week04Lessons: Lesson[] = [
  {
    id: 'd022',
    day: 22,
    chapter: 1,
    week: 4,
    type: 'learn',
    title: '자주 만나는 오류 친구들',
    goal: 'NameError와 TypeError가 왜 생기는지 알고 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오류에도 이름이 있어요! `NameError`는 파이썬이 모르는 이름(오타)을 썼을 때, `TypeError`는 글자와 숫자를 `+`로 억지 합치려 할 때 나타나요.',
        },
        {
          kind: 'analogy',
          emoji: '🩺',
          body: '오류 이름은 병원에서 "감기예요"처럼 어디가 아픈지 딱 알려 주는 진단명이에요!',
        },
        {
          kind: 'tip',
          body: '글자와 숫자를 같이 출력할 때는 `+` 대신 쉼표(,)를 쓰면 TypeError를 피할 수 있어요.',
        },
      ],
    },
    example: {
      code: '# 글자와 숫자는 쉼표(,)로 안전하게 출력해요\nprint("내 점수:", 100)',
      expectedOutput: '내 점수: 100',
      notes: [
        { line: 2, text: '+ 대신 쉼표(,)를 써서 TypeError 없이 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        'TypeError가 나는 아래 코드에서 +를 쉼표(,)로 고쳐 레벨: 5를 출력해 보세요.',
      starterCode: 'print("레벨:" + 5)',
      missions: [
        { id: 'm1', label: '오류 없이 코드 실행하기' },
        { id: 'm2', label: '화면에 레벨: 5 출력하기' },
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
          expected: '레벨: 5',
          trim: true,
        },
      ],
      hints: [
        '글자 "레벨:"과 숫자 5를 +로 더하려고 해서 TypeError가 생겼어요.',
        '+ 자리를 쉼표(,)로 바꾸면 자동으로 한 칸 띄워져 출력돼요.',
        'print("레벨:", 5) 로 고쳐서 실행해 보세요.',
      ],
      solution: 'print("레벨:", 5)',
    },
  },
  {
    id: 'd023',
    day: 23,
    chapter: 1,
    week: 4,
    type: 'learn',
    title: '괄호와 따옴표 짝 맞추기',
    goal: '빠진 괄호나 따옴표를 찾아 SyntaxError를 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여는 괄호 `(`가 있으면 반드시 닫는 괄호 `)`가 있어야 하고, 따옴표도 앞뒤 짝이 맞아야 해요. 짝이 하나라도 빠지면 `SyntaxError`가 나타나요.',
        },
        {
          kind: 'analogy',
          emoji: '👟',
          body: '신발을 왼쪽만 신고 나갈 수 없듯, 괄호와 따옴표도 항상 양쪽 짝이 맞아야 해요!',
        },
        {
          kind: 'tip',
          body: '오류 줄 번호가 2번째 줄이라고 나와도, 사실 1번째 줄 끝의 괄호가 빠져 있을 때가 많아요.',
        },
      ],
    },
    example: {
      code: 'print("짝이 맞으면")\nprint((10 + 5) * 2)',
      expectedOutput: '짝이 맞으면\n30',
      notes: [
        { line: 1, text: '따옴표 2개와 괄호 2개가 모두 짝을 이뤄요.' },
        { line: 2, text: '안쪽 괄호 (10 + 5)와 바깥 print(...) 모두 짝이 맞아요.' },
      ],
    },
    practice: {
      instruction:
        '빠진 따옴표와 닫는 괄호를 찾아 고쳐서 첫 줄에 짝 맞춤 성공!, 둘째 줄에 20을 출력해 보세요.',
      starterCode: 'print("짝 맞춤 성공!)\nprint((7 + 3) * 2',
      missions: [
        { id: 'm1', label: '첫 줄에 짝 맞춤 성공! 출력하기' },
        { id: 'm2', label: '둘째 줄에 20 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'stdoutIncludes',
          text: '짝 맞춤 성공!',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '짝 맞춤 성공!\n20',
          trim: true,
        },
      ],
      hints: [
        '1번째 줄 끝에는 닫는 큰따옴표(")가 빠져 있어요.',
        '2번째 줄 끝에는 print를 닫아 주는 )가 하나 더 필요해요.',
        'print("짝 맞춤 성공!") 와 print((7 + 3) * 2) 로 고쳐 보세요.',
      ],
      solution: 'print("짝 맞춤 성공!")\nprint((7 + 3) * 2)',
    },
  },
  {
    id: 'd024',
    day: 24,
    chapter: 1,
    week: 4,
    type: 'learn',
    title: '줄 앞 빈칸(들여쓰기) 주의하기',
    goal: '불필요한 줄 앞 빈칸으로 생기는 IndentationError를 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬은 줄 맨 앞의 빈칸(들여쓰기)을 아주 중요하게 봐요. 이유 없이 줄 앞에 빈칸을 넣으면 `IndentationError`가 나니, 보통 코드는 맨 왼쪽 벽에 딱 붙여 써요.',
        },
        {
          kind: 'analogy',
          emoji: '📏',
          body: '줄을 맞춰 서야 하는 체육 시간처럼, 파이썬 코드도 맨 왼쪽 출발선에 딱 맞춰 서야 해요!',
        },
        {
          kind: 'tip',
          body: '코드를 복사해 붙여넣을 때 줄 앞에 스페이스가 하나 들어가지 않았는지 확인해 보세요.',
        },
      ],
    },
    example: {
      code: 'print("첫째 줄 맞춤!")\nprint("둘째 줄 맞춤!")',
      expectedOutput: '첫째 줄 맞춤!\n둘째 줄 맞춤!',
      notes: [
        { line: 1, text: '줄 맨 앞 빈칸 없이 딱 붙어 있어요.' },
        { line: 2, text: '두 번째 줄도 똑같이 맨 왼쪽에서 시작해요.' },
      ],
    },
    practice: {
      instruction:
        '줄 앞에 숨어 있는 빈칸을 지워 IndentationError를 고치고, 첫 줄에 줄 맞추기, 둘째 줄에 완벽해!를 출력해 보세요.',
      starterCode: 'print("줄 맞추기")\n  print("완벽해!")',
      missions: [
        { id: 'm1', label: '들여쓰기 오류 없이 실행하기' },
        { id: 'm2', label: '줄 맞추기와 완벽해! 두 줄 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '^print\\(',
          message: '줄 맨 앞의 빈칸을 지워 왼쪽에 딱 붙여 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '줄 맞추기\n완벽해!',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄 print 앞에 빈칸 두 칸이 들어 있어요.',
        '2번째 줄 맨 앞의 공백을 Backspace로 모두 지워 주세요.',
        'print("줄 맞추기") 바로 아래 줄 맨 왼쪽에 print("완벽해!")가 오게 고쳐 보세요.',
      ],
      solution: 'print("줄 맞추기")\nprint("완벽해!")',
    },
  },
  {
    id: 'd025',
    day: 25,
    chapter: 1,
    week: 4,
    type: 'learn',
    title: '탐정처럼 오류 찾는 습관',
    goal: '버그가 여러 개 섞인 코드를 한 줄씩 점검해 모두 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오류를 찾아 고치는 일을 디버깅(Debugging)이라고 불러요. 한 번에 다 고치려 하지 말고 실행해서 나오는 첫 번째 오류부터 차근차근 고치면 훨씬 쉬워요.',
        },
        {
          kind: 'analogy',
          emoji: '🕵️',
          body: '디버깅은 1번째 줄부터 돋보기로 단서를 하나씩 찾아내는 코딩 탐정 놀이예요!',
        },
        {
          kind: 'tip',
          body: '한 줄 고칠 때마다 ▶ 실행을 눌러 확인하면 어떤 부분이 해결됐는지 바로 알 수 있어요.',
        },
      ],
    },
    example: {
      code: '# 1줄씩 점검 완료!\nprint("탐정 출동!")\nprint("버그 개수:", 0)',
      expectedOutput: '탐정 출동!\n버그 개수: 0',
      notes: [
        { line: 2, text: '명령어 철자와 따옴표 짝을 확인했어요.' },
        { line: 3, text: '글자와 숫자 사이에 쉼표(,)를 썼어요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드에 숨은 버그 3개를 모두 찾아 고쳐서 디버깅 성공!과 점수: 100을 출력해 보세요.',
      starterCode: 'Print("디버깅 성공!)\n  print("점수:" + 100)',
      missions: [
        { id: 'm1', label: '모든 오류 고쳐서 실행하기' },
        { id: 'm2', label: '디버깅 성공!과 점수: 100 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'print\\("디버깅 성공!"\\)',
          message: '1번째 줄의 Print 대문자와 빠진 따옴표를 확인해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '디버깅 성공!\n점수: 100',
          trim: true,
        },
      ],
      hints: [
        '1번째 줄에는 Print 대문자와 닫는 따옴표(") 누락, 이렇게 2가지가 있어요.',
        '2번째 줄에는 줄 앞 빈칸과 + 대신 쉼표(,)를 써야 하는 부분이 있어요.',
        'print("디버깅 성공!") 과 print("점수:", 100) 으로 고쳐 보세요.',
      ],
      solution: 'print("디버깅 성공!")\nprint("점수:", 100)',
    },
  },
  {
    id: 'd026',
    day: 26,
    chapter: 1,
    week: 4,
    type: 'learn',
    title: '챕터 1 핵심 총정리',
    goal: '출력, 문자열 꾸미기, 계산을 조합해 탐험 일지를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '지금까지 `print()`, 문자열 `+`·`*`·`\\n`, 사칙연산, 오류 고치기까지 모두 익혔어요! 배운 기술을 조합해 나만의 탐험 일지를 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎒',
          body: '인사의 숲에서 모은 모든 도구를 배낭에 착착 정리해 확인하는 날이에요!',
        },
        {
          kind: 'tip',
          body: '출력해야 할 글자와 계산 결과가 미션 안내와 정확히 같은지 확인해 보세요.',
        },
      ],
    },
    example: {
      code: 'print("*" * 12)\nprint("인사의 숲", "완료!")\nprint("모은 별:", 3 * 5, "개")',
      expectedOutput: '************\n인사의 숲 완료!\n모은 별: 15 개',
      notes: [
        { line: 1, text: '문자열 곱하기로 장식 줄을 만들었어요.' },
        { line: 3, text: '곱셈 계산 결과와 글자를 함께 출력했어요.' },
      ],
    },
    practice: {
      instruction:
        '첫 줄에 # 10개, 둘째 줄에 인사의 숲 탐험 완료!, 셋째 줄에 총 4 * 7일 계산 결과(총 28 일)를 출력해 보세요.',
      starterCode:
        'print("#" * ____)\nprint("인사의 숲", "____")\nprint("총", ____, "일")',
      missions: [
        { id: 'm1', label: '장식 줄과 곱셈식(4 * 7) 사용하기' },
        { id: 'm2', label: '3줄 탐험 일지 정확히 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '4\\s*\\*\\s*7|7\\s*\\*\\s*4',
          message: '셋째 줄에서 4 * 7 곱셈식을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '##########\n인사의 숲 탐험 완료!\n총 28 일',
          trim: true,
        },
      ],
      hints: [
        '첫 줄 빈칸에는 10, 둘째 줄 빈칸에는 탐험 완료!를 넣어 보세요.',
        '셋째 줄 빈칸에는 4 * 7을 따옴표 없이 적어 주세요.',
        'print("#" * 10), print("인사의 숲", "탐험 완료!"), print("총", 4 * 7, "일")을 실행해 보세요.',
      ],
      solution:
        'print("#" * 10)\nprint("인사의 숲", "탐험 완료!")\nprint("총", 4 * 7, "일")',
    },
  },
  {
    id: 'd027',
    day: 27,
    chapter: 1,
    week: 4,
    type: 'review',
    title: '4주차 복습: 인사의 숲 최종 점검',
    goal: '내일 보스 프로젝트를 앞두고 챕터 1 전체 내용을 가볍게 점검해요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '드디어 내일은 챕터 1 보스 프로젝트 날이에요! 오늘 복습 미션으로 괄호, 계산, 줄 바꾸기를 마지막으로 점검하고 보스 준비를 마쳐 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: '보스 성문 앞에 서기 전에 방패와 검을 반짝반짝 닦는 마지막 준비 운동이에요!',
        },
        {
          kind: 'tip',
          body: '괄호 계산 (3 + 2) * 4의 결과는 20이에요. 줄 앞 빈칸이 없는지도 함께 봐 주세요.',
        },
      ],
    },
    example: {
      code: 'print("보스 준비!\\n출발!")\nprint("공격력:", (4 + 1) * 10)',
      expectedOutput: '보스 준비!\n출발!\n공격력: 50',
      notes: [
        { line: 1, text: '\\n으로 두 줄을 한 번에 출력했어요.' },
        { line: 2, text: '괄호로 먼저 더한 뒤 10을 곱했어요.' },
      ],
    },
    practice: {
      instruction:
        '오류가 숨은 코드를 고쳐서 첫 줄에 보스 도전!, 둘째 줄에 준비 완료!, 셋째 줄에 파워: 20이 나오게 만들어 보세요.',
      starterCode: 'print("보스 도전!\\n준비 완료!\')\n  print("파워:", (3 + 2) * 4',
      missions: [
        { id: 'm1', label: '\\n 줄 바꾸기와 괄호 계산 유지하기' },
        { id: 'm2', label: '3줄 결과 정확히 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\\\n[\\s\\S]*\\(\\s*3\\s*\\+\\s*2\\s*\\)',
          message: '\\n과 (3 + 2) 계산을 그대로 살려 두어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '보스 도전!\n준비 완료!\n파워: 20',
          trim: true,
        },
      ],
      hints: [
        '1번째 줄 끝 따옴표 모양이 앞의 큰따옴표(")와 달라요.',
        '2번째 줄 맨 앞의 빈칸을 지우고, 맨 끝에 닫는 괄호 )를 하나 붙여 주세요.',
        'print("보스 도전!\\n준비 완료!") 와 print("파워:", (3 + 2) * 4) 로 고쳐 보세요.',
      ],
      solution: 'print("보스 도전!\\n준비 완료!")\nprint("파워:", (3 + 2) * 4)',
    },
  },
  {
    id: 'd028',
    day: 28,
    chapter: 1,
    week: 4,
    type: 'project',
    title: 'Ch1 보스: 나만의 명함',
    goal: '챕터 1에서 배운 모든 출력 기술을 모아 나만의 탐험가 명함을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '축하해요! 인사의 숲 마지막 보스 프로젝트에 도착했어요. 테두리 장식, 여러 줄 출력, 계산을 모두 담은 나만의 멋진 탐험가 명함을 꾸미고 👑 챕터 보물상자를 받아 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '👑',
          body: '인사의 숲을 정복한 탐험가에게 주어지는 황금 탐험가 명함을 직접 디자인하는 거예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄에서 한 곳만 바꿔도 성공! 원한다면 나만의 한 줄을 더 덧붙여 봐도 좋아요.',
        },
      ],
    },
    example: {
      code: 'print("╔" + "═" * 20 + "╗")\nprint("  🌟 파이 탐험가 명함")\nprint("  이름: 파이")\nprint("  특기: print 마법사")\nprint("  인사의 숲 정복:", 4 * 7, "일!")\nprint("╚" + "═" * 20 + "╝")',
      expectedOutput:
        '╔════════════════════╗\n  🌟 파이 탐험가 명함\n  이름: 파이\n  특기: print 마법사\n  인사의 숲 정복: 28 일!\n╚════════════════════╝',
      notes: [
        { line: 1, text: '+와 *를 합쳐 멋진 명함 위쪽 테두리를 만들었어요.' },
        { line: 3, text: '내 멋진 탐험가 별명으로 바꿔 보세요.' },
        { line: 4, text: '내가 자신 있는 특기를 적어 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 이름·특기·명함 제목 중 한 곳 이상을 바꿔 나만의 황금 명함을 완성하고, 갤러리에도 저장해 보세요!',
      starterCode:
        'print("╔" + "═" * 20 + "╗")\nprint("  🌟 파이 탐험가 명함")\nprint("  이름: 파이")\nprint("  특기: print 마법사")\nprint("  인사의 숲 정복:", 4 * 7, "일!")\nprint("╚" + "═" * 20 + "╝")',
      missions: [
        { id: 'm1', label: '오류 없이 나만의 명함 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 스타일로 꾸미기' },
      ],
      checks: [],
      hints: [
        '2, 3, 4번째 줄 중 하나를 골라 내 이름이나 특기로 바꿔 보세요.',
        '에디터 아래 칩을 콕 눌러 빠르게 꾸민 뒤, 원하면 한 줄을 더 추가해도 좋아요.',
        '한 곳 이상 바꾼 뒤 ▶ 실행 → ✔ 제출을 누르면 👑 챕터 상자와 다음 지역이 열려요!',
      ],
      solution:
        'print("╔" + "═" * 20 + "╗")\nprint("  🚀 우주 코딩 탐험가 명함")\nprint("  이름: 파이")\nprint("  특기: print 마법사")\nprint("  인사의 숲 정복:", 4 * 7, "일!")\nprint("╚" + "═" * 20 + "╝")',
    },
    project: {
      level: 'extend',
      isBoss: true,
      baseCode:
        'print("╔" + "═" * 20 + "╗")\nprint("  🌟 파이 탐험가 명함")\nprint("  이름: 파이")\nprint("  특기: print 마법사")\nprint("  인사의 숲 정복:", 4 * 7, "일!")\nprint("╚" + "═" * 20 + "╝")',
      remixSlots: [
        {
          line: 2,
          label: '명함 제목',
          options: [
            '  🚀 우주 코딩 탐험가 명함',
            '  🎨 창의력 대장 명함',
            '  👑 인사의 숲 챔피언 명함',
          ],
        },
        {
          line: 3,
          label: '내 이름',
          options: ['  이름: 하준', '  이름: 서연', '  이름: 지호'],
        },
        {
          line: 4,
          label: '내 특기',
          options: [
            '  특기: 버그 탐정',
            '  특기: 초고속 계산기',
            '  특기: 글자 그림 화가',
          ],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👑 Ch1 보스: 나만의 명함',
      },
    },
    reward: {
      badgeId: 'ch1-clear',
      chestTier: 'chapter',
    },
  },
];
