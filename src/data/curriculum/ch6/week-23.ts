import type { Lesson } from '@/lib/schema';

/**
 * Chapter 6 · Week 23 (Day 155~161)
 * 개념 계획: 첫 집합(set) 중복 제거 → add()/remove() → 합집합(|) → 교집합(&) → 차집합(-) / 복습 / 친구와 공통 취미 찾기
 */
export const ch6Week23Lessons: Lesson[] = [
  {
    id: 'd155',
    day: 155,
    chapter: 6,
    week: 23,
    type: 'learn',
    title: '중복 없는 주머니: 첫 집합(set)',
    goal: 'set()으로 리스트 속 중복된 값을 한 번에 깔끔하게 없앨 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '집합(`set`)은 똑같은 값을 절대 두 번 담지 않는 주머니예요. 중복이 많은 리스트에 `set(리스트)`를 씌우면 겹치는 항목이 순식간에 사라진답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🎴',
          body: '스티커 도감에 같은 스티커가 여러 장 들어와도 딱 1장씩만 정리해 주는 마법 앨범이에요!',
        },
        {
          kind: 'tip',
          body: '집합은 순서가 따로 없어서 보기 좋게 출력할 때는 sorted(집합)으로 정렬해 출력하면 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'cards = ["별", "달", "별", "해", "달"]\nunique = set(cards)\nprint(sorted(unique), len(unique))',
      expectedOutput: "['달', '별', '해'] 3",
      notes: [
        { line: 2, text: '중복된 "별"과 "달"이 자동으로 1개씩만 남아요.' },
      ],
    },
    practice: {
      instruction:
        'nums = [3, 1, 2, 3, 2, 1]에서 set()으로 중복을 제거해 unique에 담고 sorted(unique)로 [1, 2, 3]을 출력해 보세요.',
      starterCode: 'nums = [3, 1, 2, 3, 2, 1]\nunique = ____\nprint(sorted(unique))',
      missions: [
        { id: 'm1', label: 'set(nums)로 중복 제거하기' },
        { id: 'm2', label: '[1, 2, 3] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert isinstance(unique, set) and unique == {1, 2, 3}',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[1, 2, 3]',
          trim: true,
        },
      ],
      hints: [
        '리스트를 집합으로 바꿀 때는 set(리스트)를 써요.',
        '2번째 줄 빈칸에 set(nums)를 넣어 주세요.',
        '실행해서 중복이 사라진 [1, 2, 3]이 나오는지 확인해 보세요.',
      ],
      solution: 'nums = [3, 1, 2, 3, 2, 1]\nunique = set(nums)\nprint(sorted(unique))',
    },
  },
  {
    id: 'd156',
    day: 156,
    chapter: 6,
    week: 23,
    type: 'learn',
    title: '집합에 넣고 빼기: add()와 remove()',
    goal: 'add()로 집합에 새 값을 추가하고 remove()로 원하는 값을 뺄 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '집합은 중괄호 `{ }`로 바로 만들 수 있어요. 새 값을 넣을 때는 `append` 대신 `add()`를 쓰고, 뺄 때는 `remove()`(또는 없어도 오류 안 나는 `discard()`)를 써요!',
        },
        {
          kind: 'analogy',
          emoji: '🎒',
          body: '배지 주머니에 새 배지를 쏙 넣고(add), 필요 없는 배지는 꺼내는(remove) 거예요!',
        },
        {
          kind: 'tip',
          body: '빈 집합을 만들 때는 {}가 아니라 반드시 set()이라고 써야 해요. ({}는 빈 딕셔너리예요!)',
        },
      ],
    },
    example: {
      code: 'badges = {"첫인사", "변수"}\nbadges.add("반복")\nbadges.remove("변수")\nprint(sorted(badges))',
      expectedOutput: "['반복', '첫인사']",
      notes: [
        { line: 2, text: '집합에 "반복"을 추가했어요.' },
        { line: 3, text: '"변수"를 집합에서 뺐어요.' },
      ],
    },
    practice: {
      instruction:
        'gems = {"루비", "돌"}에 "다이아"를 add()로 추가하고 "돌"을 remove()로 빼서 sorted(gems)를 출력해 보세요.',
      starterCode: 'gems = {"루비", "돌"}\n____\n____\nprint(sorted(gems))',
      missions: [
        { id: 'm1', label: 'add("다이아")와 remove("돌") 호출하기' },
        { id: 'm2', label: "['다이아', '루비'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert gems == {"다이아", "루비"}',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['다이아', '루비']",
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에는 gems.add("다이아")를 적어요.',
        '3번째 줄에는 gems.remove("돌")을 적어요.',
        '두 줄을 채우고 실행해 보세요.',
      ],
      solution:
        'gems = {"루비", "돌"}\ngems.add("다이아")\ngems.remove("돌")\nprint(sorted(gems))',
    },
  },
  {
    id: 'd157',
    day: 157,
    chapter: 6,
    week: 23,
    type: 'learn',
    title: '하나로 합치기: 합집합(|)',
    goal: '| 연산자로 두 집합의 모든 항목을 중복 없이 하나로 합칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 집합 `a`와 `b`를 하나로 합치면서 겹치는 항목은 한 번만 남기고 싶을 때 세로 막대 `a | b`(**합집합**)를 써요!',
        },
        {
          kind: 'analogy',
          emoji: '🤝',
          body: '내 카드 모음과 친구 카드 모음을 한 상자에 합쳐서 모든 종류를 모아 보는 거예요!',
        },
        {
          kind: 'tip',
          body: '세로 막대 기호 | 는 키보드 엔터 위쪽 백슬래시(\\) 키를 Shift와 함께 누르면 나와요.',
        },
      ],
    },
    example: {
      code: 'a = {"사과", "포도"}\nb = {"포도", "딸기"}\nprint(sorted(a | b))',
      expectedOutput: "['딸기', '사과', '포도']",
      notes: [
        { line: 3, text: '겹친 "포도"는 한 번만 남고 3종류가 합쳐졌어요.' },
      ],
    },
    practice: {
      instruction:
        'club_a와 club_b의 모든 학생을 합집합(|)으로 all_members에 담아 sorted(all_members)로 출력해 보세요.',
      starterCode:
        'club_a = {"파이", "민수"}\nclub_b = {"민수", "지우"}\nall_members = ____\nprint(sorted(all_members))',
      missions: [
        { id: 'm1', label: '합집합(|) 연산자 사용하기' },
        { id: 'm2', label: "['민수', '지우', '파이'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'club_a\\s*\\|\\s*club_b|club_b\\s*\\|\\s*club_a',
          message: 'club_a | club_b 로 두 집합을 합쳐 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['민수', '지우', '파이']",
          trim: true,
        },
      ],
      hints: [
        '두 집합을 합칠 때는 | 기호를 써요.',
        'all_members = club_a | club_b 라고 적어 주세요.',
        '빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'club_a = {"파이", "민수"}\nclub_b = {"민수", "지우"}\nall_members = club_a | club_b\nprint(sorted(all_members))',
    },
  },
  {
    id: 'd158',
    day: 158,
    chapter: 6,
    week: 23,
    type: 'learn',
    title: '둘 다 좋아하는 것: 교집합(&)',
    goal: '& 연산자로 두 집합에 공통으로 들어 있는 항목만 쏙 찾아낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 집합에 **공통으로** 들어 있는 항목만 뽑고 싶을 때는 `a & b`(**교집합**)를 써요. 친구와 똑같이 좋아하는 게임이나 음식을 찾을 때 딱이에요!',
        },
        {
          kind: 'analogy',
          emoji: '🎯',
          body: '두 동그라미가 겹치는 가운데 영역에서 공통 취미만 쏙 꺼내는 거예요!',
        },
        {
          kind: 'tip',
          body: '기호 & 는 숫자 7 키를 Shift와 함께 누르면 입력할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'me = {"코딩", "축구", "그림"}\nfriend = {"그림", "피아노", "코딩"}\nprint(sorted(me & friend))',
      expectedOutput: "['그림', '코딩']",
      notes: [
        { line: 3, text: '둘 다 가진 "그림"과 "코딩"만 골라졌어요.' },
      ],
    },
    practice: {
      instruction:
        'my_games와 friend_games의 공통 게임을 교집합(&)으로 common에 담아 sorted(common)으로 출력해 보세요.',
      starterCode:
        'my_games = {"체스", "퍼즐", "축구"}\nfriend_games = {"퍼즐", "야구", "체스"}\ncommon = ____\nprint(sorted(common))',
      missions: [
        { id: 'm1', label: '교집합(&) 연산자 사용하기' },
        { id: 'm2', label: "['체스', '퍼즐'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'my_games\\s*&\\s*friend_games|friend_games\\s*&\\s*my_games',
          message: 'my_games & friend_games 로 공통 항목을 찾아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['체스', '퍼즐']",
          trim: true,
        },
      ],
      hints: [
        '공통 항목을 찾는 교집합 연산자는 &예요.',
        'common = my_games & friend_games 라고 적어 주세요.',
        '빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'my_games = {"체스", "퍼즐", "축구"}\nfriend_games = {"퍼즐", "야구", "체스"}\ncommon = my_games & friend_games\nprint(sorted(common))',
    },
  },
  {
    id: 'd159',
    day: 159,
    chapter: 6,
    week: 23,
    type: 'learn',
    title: '나만 가진 것 찾기: 차집합(-)',
    goal: '- 연산자로 앞 집합에만 있고 뒤 집합에는 없는 항목을 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`a - b`(**차집합**)는 `a`에서 `b`와 겹치는 항목을 쏙 빼고, 오직 `a`에만 남아 있는 항목을 돌려줘요. 아직 안 모은 펫이나 남은 숙제를 찾을 때 정말 유용해요!',
        },
        {
          kind: 'analogy',
          emoji: '🧩',
          body: '전체 펫 도감에서 내가 이미 모은 펫을 빼면 아직 못 찾은 펫만 남는 거예요!',
        },
        {
          kind: 'tip',
          body: '차집합은 순서가 중요해요! a - b 와 b - a 는 서로 다른 결과가 나온답니다.',
        },
      ],
    },
    example: {
      code: 'all_pets = {"여우", "올빼미", "고래"}\nmy_pets = {"여우"}\nprint(sorted(all_pets - my_pets))',
      expectedOutput: "['고래', '올빼미']",
      notes: [
        { line: 3, text: '전체에서 이미 모은 "여우"를 뺀 나머지 펫이 나와요.' },
      ],
    },
    practice: {
      instruction:
        'todo 집합에서 done 집합을 차집합(-)으로 빼서 아직 남은 할 일을 sorted(left)로 출력해 보세요.',
      starterCode:
        'todo = {"수학", "영어", "코딩"}\ndone = {"영어"}\nleft = ____\nprint(sorted(left))',
      missions: [
        { id: 'm1', label: '차집합(todo - done) 사용하기' },
        { id: 'm2', label: "['수학', '코딩'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'todo\\s*-\\s*done',
          message: 'todo - done 으로 남은 할 일을 구해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['수학', '코딩']",
          trim: true,
        },
      ],
      hints: [
        '전체 할 일(todo)에서 끝낸 일(done)을 빼면 돼요.',
        'left = todo - done 이라고 써 주세요.',
        '빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'todo = {"수학", "영어", "코딩"}\ndone = {"영어"}\nleft = todo - done\nprint(sorted(left))',
    },
  },
  {
    id: 'd160',
    day: 160,
    chapter: 6,
    week: 23,
    type: 'review',
    title: '23주차 복습: 집합 3총사 (|, &, -)',
    goal: '합집합(|), 교집합(&), 차집합(-)을 한 번에 비교해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '23주차에 배운 집합 3총사 합집합(`|`), 교집합(`&`), 차집합(`-`)을 복습해요! 두 숫자 집합의 공통 숫자 개수와 차집합을 정확히 구해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⭕',
          body: '두 원을 합치고(|), 겹친 곳만 찾고(&), 빼는(-) 세 가지 집합 마법을 총정리해요!',
        },
        {
          kind: 'tip',
          body: '합집합은 |, 교집합은 &, 차집합은 - 기호를 써요.',
        },
      ],
    },
    example: {
      code: 'a = {1, 2, 3}\nb = {2, 3, 4}\nprint(sorted(a & b), sorted(a - b))',
      expectedOutput: '[2, 3] [1]',
      notes: [
        { line: 3, text: '공통 숫자는 [2, 3], a에만 있는 숫자는 [1]이에요.' },
      ],
    },
    practice: {
      instruction:
        'a = {1, 2, 3, 4}, b = {3, 4, 5}일 때 교집합과 a만의 차집합을 정렬해 [3, 4] [1, 2]를 출력해 보세요.',
      starterCode:
        'a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(____), sorted(____))',
      missions: [
        { id: 'm1', label: 'a & b와 a - b 사용하기' },
        { id: 'm2', label: '[3, 4] [1, 2] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'a\\s*&\\s*b[\\s\\S]*a\\s*-\\s*b',
          message: 'a & b 와 a - b 를 차례대로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[3, 4] [1, 2]',
          trim: true,
        },
      ],
      hints: [
        '첫 번째 빈칸은 교집합 a & b예요.',
        '두 번째 빈칸은 차집합 a - b예요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(a & b), sorted(a - b))',
    },
  },
  {
    id: 'd161',
    day: 161,
    chapter: 6,
    week: 23,
    type: 'project',
    title: '놀이: 친구와 공통 취미 찾기 기계',
    goal: '집합 연산(&, -, |)으로 친구와의 공통 취미와 새로 배워 볼 취미를 추천할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '23주차 놀이 데이예요! 나와 친구의 취미 집합을 비교해 **함께 놀 공통 취미(&)**와 **친구에게 배워 볼 새 취미(-)**를 알려 주는 매칭 기계를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '👯',
          body: '단짝 친구와 오늘 방과 후에 뭘 하고 놀지 딱 정해 주는 취미 매칭기예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 친구 이름이나 내 추가 취미 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'friend_name = "하준"\nmy_extra = "보드게임"\nme = {"코딩", "그림", my_extra}\nfriend = {"코딩", "축구", "보드게임"}\nprint(f"👯 나와 {friend_name}의 취미 분석!")\nprint("⭐ 같이 놀 공통 취미:", sorted(me & friend))\nprint("🌱 친구에게 배워 볼 취미:", sorted(friend - me))\nprint(f"🌈 둘이 합친 전체 취미 수: {len(me | friend)}개")',
      expectedOutput:
        "👯 나와 하준의 취미 분석!\n⭐ 같이 놀 공통 취미: ['보드게임', '코딩']\n🌱 친구에게 배워 볼 취미: ['축구']\n🌈 둘이 합친 전체 취미 수: 4개",
      notes: [
        { line: 1, text: '비교해 볼 친구의 이름을 적어 보세요.' },
        { line: 2, text: '내가 좋아하는 취미를 바꿔 공통 취미 변화를 확인해 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 친구 이름(friend_name)이나 내 취미(my_extra) 중 한 곳 이상을 바꿔 나만의 공통 취미 찾기 기계를 실행해 보세요!',
      starterCode:
        'friend_name = "하준"\nmy_extra = "보드게임"\nme = {"코딩", "그림", my_extra}\nfriend = {"코딩", "축구", "보드게임"}\nprint(f"👯 나와 {friend_name}의 취미 분석!")\nprint("⭐ 같이 놀 공통 취미:", sorted(me & friend))\nprint("🌱 친구에게 배워 볼 취미:", sorted(friend - me))\nprint(f"🌈 둘이 합친 전체 취미 수: {len(me | friend)}개")',
      missions: [
        { id: 'm1', label: '오류 없이 공통 취미 찾기 기계 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 내용으로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 friend_name이나 2번째 줄 my_extra를 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 친구와 취미를 바꿀 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'friend_name = "지민"\nmy_extra = "축구"\nme = {"코딩", "그림", my_extra}\nfriend = {"코딩", "축구", "보드게임"}\nprint(f"👯 나와 {friend_name}의 취미 분석!")\nprint("⭐ 같이 놀 공통 취미:", sorted(me & friend))\nprint("🌱 친구에게 배워 볼 취미:", sorted(friend - me))\nprint(f"🌈 둘이 합친 전체 취미 수: {len(me | friend)}개")',
    },
    project: {
      level: 'remix',
      baseCode:
        'friend_name = "하준"\nmy_extra = "보드게임"\nme = {"코딩", "그림", my_extra}\nfriend = {"코딩", "축구", "보드게임"}\nprint(f"👯 나와 {friend_name}의 취미 분석!")\nprint("⭐ 같이 놀 공통 취미:", sorted(me & friend))\nprint("🌱 친구에게 배워 볼 취미:", sorted(friend - me))\nprint(f"🌈 둘이 합친 전체 취미 수: {len(me | friend)}개")',
      remixSlots: [
        {
          line: 1,
          label: '친구 이름',
          options: ['지민', '서준', '파이'],
        },
        {
          line: 2,
          label: '내 취미 선택',
          options: ['축구', '레고 조립', '피아노'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👯 친구와 공통 취미 찾기 기계',
      },
    },
  },
];
