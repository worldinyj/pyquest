import type { Lesson } from '@/lib/schema';

/**
 * Chapter 6 · Week 24 (Day 162~168)
 * 개념 계획: 첫 딕셔너리 → 조회/get() → 추가·수정 → del/pop() → keys/values/items / 복습 / 나만의 영어·한국어 단어장
 */
export const ch6Week24Lessons: Lesson[] = [
  {
    id: 'd162',
    day: 162,
    chapter: 6,
    week: 24,
    type: 'learn',
    title: '이름표와 값이 짝꿍: 첫 딕셔너리',
    goal: '중괄호({키: 값})로 딕셔너리를 만들고 키 이름으로 값을 꺼낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리(`dict`)는 번호 대신 **키(이름표)**와 **값**을 콜론(`:`)으로 짝지어 저장하는 사전이에요. `pet["이름"]`처럼 키 이름을 부르면 짝꿍 값이 바로 나온답니다!',
        },
        {
          kind: 'analogy',
          emoji: '📚',
          body: '사전 도서관에서 "apple" 단어를 찾으면 바로 "사과" 뜻이 펼쳐지는 영한사전과 같아요!',
        },
        {
          kind: 'tip',
          body: '키와 값 사이는 콜론(:), 항목과 항목 사이는 쉼표(,)로 나누어 적어요.',
        },
      ],
    },
    example: {
      code: 'hero = {"이름": "파이", "레벨": 5}\nprint(hero["이름"])\nprint(hero["레벨"])',
      expectedOutput: '파이\n5',
      notes: [
        { line: 1, text: '"이름" 키에는 "파이", "레벨" 키에는 5를 짝지었어요.' },
        { line: 2, text: '대괄호 안에 키 이름을 넣어 값을 꺼내요.' },
      ],
    },
    practice: {
      instruction:
        'pet 딕셔너리에 "종류": "여우", "나이": 3을 저장하고 pet["종류"]를 출력해 보세요.',
      starterCode: 'pet = {"종류": ____, "나이": ____}\nprint(pet["종류"])',
      missions: [
        { id: 'm1', label: 'pet 딕셔너리에 종류와 나이 저장하기' },
        { id: 'm2', label: '여우 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert pet == {"종류": "여우", "나이": 3}',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '여우',
          trim: true,
        },
      ],
      hints: [
        '"종류" 뒤에는 문자열 "여우"를, "나이" 뒤에는 숫자 3을 넣어요.',
        'pet = {"종류": "여우", "나이": 3} 이라고 써 주세요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'pet = {"종류": "여우", "나이": 3}\nprint(pet["종류"])',
    },
  },
  {
    id: 'd163',
    day: 163,
    chapter: 6,
    week: 24,
    type: 'learn',
    title: '안전하게 꺼내기: get() 메서드',
    goal: 'dict.get(키, 기본값)으로 없는 키를 찾아도 오류 없이 기본값을 받을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리에 없는 키를 `d["없는키"]`로 찾으면 `KeyError` 오류가 나요. 대신 `d.get("없는키", "없음")`을 쓰면 키가 없을 때도 안전하게 기본값을 돌려준답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: '도서관에 찾는 책이 없어도 화내지 않고 "아직 입고 전이에요!" 하고 친절히 알려 주는 사서예요!',
        },
        {
          kind: 'tip',
          body: '키가 있으면 원래 값을, 키가 없으면 두 번째로 적은 기본값을 돌려줘요.',
        },
      ],
    },
    example: {
      code: 'menu = {"김밥": 3000}\nprint(menu.get("김밥", 0))\nprint(menu.get("피자", 0))',
      expectedOutput: '3000\n0',
      notes: [
        { line: 2, text: '"김밥"이 있어서 3000이 나와요.' },
        { line: 3, text: '"피자"는 없어서 기본값 0이 안전하게 나와요.' },
      ],
    },
    practice: {
      instruction:
        'words 딕셔너리에서 "star"의 뜻과 없는 단어 "moon"의 뜻(기본값 "모름")을 get()으로 꺼내 출력해 보세요.',
      starterCode:
        'words = {"star": "별", "sun": "해"}\nprint(words.get("star", "모름"))\nprint(____)',
      missions: [
        { id: 'm1', label: 'words.get("moon", "모름") 호출하기' },
        { id: 'm2', label: '별과 모름 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'words\\.get\\s*\\(\\s*["\']moon["\']\\s*,\\s*["\']모름["\']\\s*\\)',
          message: 'words.get("moon", "모름") 으로 안전하게 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별\n모름',
          trim: true,
        },
      ],
      hints: [
        'get(찾을 키, 기본값) 순서로 적어요.',
        '3번째 줄 빈칸에 words.get("moon", "모름")을 넣어 주세요.',
        '채운 뒤 실행해 보세요.',
      ],
      solution:
        'words = {"star": "별", "sun": "해"}\nprint(words.get("star", "모름"))\nprint(words.get("moon", "모름"))',
    },
  },
  {
    id: 'd164',
    day: 164,
    chapter: 6,
    week: 24,
    type: 'learn',
    title: '딕셔너리에 추가하고 값 바꾸기',
    goal: 'd[키] = 값 문법으로 새 키를 추가하거나 기존 키의 값을 수정할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리에 `d["새키"] = 값`처럼 쓰면 없던 키는 새로 추가되고, 이미 있던 키는 새 값으로 쏙 바뀌어요! 똑같은 한 가지 문법으로 추가와 수정을 모두 해결할 수 있어요.',
        },
        {
          kind: 'analogy',
          emoji: '✏️',
          body: '단어장에 새 단어를 적거나, 이미 적힌 점수를 지우개로 고쳐 쓰는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '딕셔너리의 키는 중복될 수 없으므로 같은 키에 값을 다시 넣으면 최신 값으로 덮어써져요.',
        },
      ],
    },
    example: {
      code: 'stat = {"레벨": 1}\nstat["레벨"] = 2\nstat["코인"] = 50\nprint(stat)',
      expectedOutput: "{'레벨': 2, '코인': 50}",
      notes: [
        { line: 2, text: '이미 있던 "레벨"이 2로 수정됐어요.' },
        { line: 3, text: '없던 "코인" 키가 새로 추가됐어요.' },
      ],
    },
    practice: {
      instruction:
        'bag 딕셔너리에서 "사과" 개수를 5로 바꾸고, "포도": 2를 새로 추가해 출력해 보세요.',
      starterCode: 'bag = {"사과": 3}\n____\n____\nprint(bag)',
      missions: [
        { id: 'm1', label: 'bag["사과"] = 5 와 bag["포도"] = 2 작성하기' },
        { id: 'm2', label: "{'사과': 5, '포도': 2} 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert bag == {"사과": 5, "포도": 2}',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "{'사과': 5, '포도': 2}",
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에는 bag["사과"] = 5 를 써요.',
        '3번째 줄에는 bag["포도"] = 2 를 써요.',
        '두 줄을 채우고 실행해 보세요.',
      ],
      solution: 'bag = {"사과": 3}\nbag["사과"] = 5\nbag["포도"] = 2\nprint(bag)',
    },
  },
  {
    id: 'd165',
    day: 165,
    chapter: 6,
    week: 24,
    type: 'learn',
    title: '딕셔너리에서 지우기: del과 pop()',
    goal: 'del d[키]와 d.pop(키)로 딕셔너리의 특정 항목을 지울 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리에서 필요 없는 항목을 지울 때는 `del d["키"]`를 쓰거나, 값을 꺼내면서 지우는 `d.pop("키")`를 써요. `pop("키")`는 지운 값을 변수에 받아 활용할 수 있어요!',
        },
        {
          kind: 'analogy',
          emoji: '🗑️',
          body: '메뉴판에서 품절된 음식을 깔끔하게 지워 내는 거예요!',
        },
        {
          kind: 'tip',
          body: 'd.pop("없는키", None)처럼 기본값을 함께 주면 키가 없어도 오류가 나지 않아요.',
        },
      ],
    },
    example: {
      code: 'shop = {"빵": 1500, "우유": 1200}\nprice = shop.pop("빵")\nprint(price, shop)',
      expectedOutput: "1500 {'우유': 1200}",
      notes: [
        { line: 2, text: '"빵"을 지우면서 가격 1500을 price에 담았어요.' },
      ],
    },
    practice: {
      instruction:
        'items에서 "잡초"를 del 또는 pop()으로 지워 {"물약": 3, "열쇠": 1}만 남기고 출력해 보세요.',
      starterCode: 'items = {"물약": 3, "잡초": 9, "열쇠": 1}\n____\nprint(items)',
      missions: [
        { id: 'm1', label: '"잡초" 항목 삭제하기' },
        { id: 'm2', label: "{'물약': 3, '열쇠': 1} 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert items == {"물약": 3, "열쇠": 1}',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "{'물약': 3, '열쇠': 1}",
          trim: true,
        },
      ],
      hints: [
        'del items["잡초"] 또는 items.pop("잡초")를 써요.',
        '2번째 줄 빈칸에 items.pop("잡초")를 넣어 주세요.',
        '실행해서 "잡초"가 사라졌는지 확인해 보세요.',
      ],
      solution: 'items = {"물약": 3, "잡초": 9, "열쇠": 1}\nitems.pop("잡초")\nprint(items)',
    },
  },
  {
    id: 'd166',
    day: 166,
    chapter: 6,
    week: 24,
    type: 'learn',
    title: '딕셔너리 한꺼번에 꺼내기: items()',
    goal: 'for k, v in d.items():로 딕셔너리의 키와 값을 짝지어 차례대로 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리 안의 모든 키와 값을 한꺼번에 꺼낼 때는 `items()`를 써요! 키만 필요하면 `keys()`, 값만 필요하면 `values()`를 사용할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '가게 진열대의 (상품 이름표, 가격표)를 첫 칸부터 끝 칸까지 차례대로 읽어 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'sum(scores.values())처럼 values()에 sum()을 쓰면 모든 값의 합계를 한 줄로 구해요.',
        },
      ],
    },
    example: {
      code: 'prices = {"사과": 1000, "배": 2000}\nfor k, v in prices.items():\n    print(f"{k}: {v}원")',
      expectedOutput: '사과: 1000원\n배: 2000원',
      notes: [
        { line: 2, text: 'k에는 과일 이름, v에는 가격이 차례대로 들어와요.' },
      ],
    },
    practice: {
      instruction:
        'scores.items()를 사용해 "파이 95점", "별이 100점"을 차례대로 출력해 보세요.',
      starterCode:
        'scores = {"파이": 95, "별이": 100}\nfor name, score in ____:\n    print(f"{name} {score}점")',
      missions: [
        { id: 'm1', label: 'scores.items()로 순회하기' },
        { id: 'm2', label: '파이 95점과 별이 100점 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'scores\\.items\\s*\\(\\s*\\)',
          message: 'scores.items() 로 이름과 점수를 함께 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이 95점\n별이 100점',
          trim: true,
        },
      ],
      hints: [
        '키와 값을 함께 꺼내는 메서드는 .items()예요.',
        '2번째 줄 빈칸에 scores.items()를 넣어 주세요.',
        '채운 뒤 실행해 보세요.',
      ],
      solution:
        'scores = {"파이": 95, "별이": 100}\nfor name, score in scores.items():\n    print(f"{name} {score}점")',
    },
  },
  {
    id: 'd167',
    day: 167,
    chapter: 6,
    week: 24,
    type: 'review',
    title: '24주차 복습: 딕셔너리 수정과 합계',
    goal: '딕셔너리 값 추가와 values() 합계를 조합해 총점을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '24주차에 배운 딕셔너리 추가, 조회, `values()`를 복습해요! 과목 점수 딕셔너리에 코딩 점수를 추가한 뒤 전체 과목 합계를 구해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📒',
          body: '성적표 딕셔너리에 새 과목 점수를 적어 넣고 총점을 바로 계산하는 복습이에요!',
        },
        {
          kind: 'tip',
          body: '딕셔너리의 값만 모두 더할 때는 sum(d.values()) 한 줄이면 충분해요.',
        },
      ],
    },
    example: {
      code: 'pts = {"국어": 80, "수학": 90}\npts["과학"] = 100\nprint(sum(pts.values()))',
      expectedOutput: '270',
      notes: [
        { line: 3, text: '80 + 90 + 100 = 270이 한 번에 계산돼요.' },
      ],
    },
    practice: {
      instruction:
        'pts 딕셔너리에 "코딩": 100을 추가한 뒤 sum(pts.values())로 총점 285를 출력해 보세요.',
      starterCode: 'pts = {"국어": 90, "수학": 95}\n____\nprint(____)',
      missions: [
        { id: 'm1', label: 'pts["코딩"] = 100 추가와 sum(pts.values()) 사용하기' },
        { id: 'm2', label: '285 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert pts.get("코딩") == 100',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '285',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄에는 pts["코딩"] = 100 을 적어 주세요.',
        '3번째 줄에는 sum(pts.values())를 넣어요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution: 'pts = {"국어": 90, "수학": 95}\npts["코딩"] = 100\nprint(sum(pts.values()))',
    },
  },
  {
    id: 'd168',
    day: 168,
    chapter: 6,
    week: 24,
    type: 'project',
    title: '놀이: 나만의 영어·한국어 단어장',
    goal: '딕셔너리에 새 단어를 추가하고 get()으로 뜻을 검색하는 전자 단어장을 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '24주차 놀이 데이예요! 영어 단어를 입력하면 한국어 뜻을 알려 주고, 내가 외우고 싶은 새 단어도 쏙 추가할 수 있는 **나만의 전자 단어장**을 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📖',
          body: '사전 도서관에서 내가 직접 단어를 채워 넣는 똑똑한 미니 전자사전이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 새 단어·뜻이나 검색어 중 한 곳만 바꿔 실행해도 미션 통과예요.',
        },
      ],
    },
    example: {
      code: 'new_word = "star"\nnew_meaning = "별"\nbook = {"apple": "사과", "cat": "고양이", "sky": "하늘"}\nbook[new_word] = new_meaning\nquery = input()\nprint(f"📖 내 단어장 (총 {len(book)}단어)")\nprint(f"🔎 {query}의 뜻: {book.get(query, \'아직 없는 단어예요!\')}")\nfor eng, kor in book.items():\n    print(f"  • {eng} = {kor}")',
      expectedOutput:
        '📖 내 단어장 (총 4단어)\n🔎 star의 뜻: 별\n  • apple = 사과\n  • cat = 고양이\n  • sky = 하늘\n  • star = 별',
      notes: [
        { line: 1, text: '단어장에 새로 넣을 영어 단어를 바꿔 보세요.' },
        { line: 2, text: '새 영어 단어의 한국어 뜻을 적어 보세요.' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 새 단어(new_word)나 뜻(new_meaning) 중 한 곳 이상을 바꿔 나만의 전자 단어장을 실행해 보세요!',
      starterCode:
        'new_word = "star"\nnew_meaning = "별"\nbook = {"apple": "사과", "cat": "고양이", "sky": "하늘"}\nbook[new_word] = new_meaning\nquery = input()\nprint(f"📖 내 단어장 (총 {len(book)}단어)")\nprint(f"🔎 {query}의 뜻: {book.get(query, \'아직 없는 단어예요!\')}")\nfor eng, kor in book.items():\n    print(f"  • {eng} = {kor}")',
      stdinSample: ['star'],
      missions: [
        { id: 'm1', label: '오류 없이 전자 단어장 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 단어로 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 new_word나 2번째 줄 new_meaning을 바꿔 보세요.',
        '아래 추천 칩을 누르면 바로 새 영어 단어가 추가돼요.',
        '수정 후 ▶ 실행 → ✔ 제출을 눌러 갤러리에도 저장해 보세요!',
      ],
      solution:
        'new_word = "dream"\nnew_meaning = "꿈"\nbook = {"apple": "사과", "cat": "고양이", "sky": "하늘"}\nbook[new_word] = new_meaning\nquery = input()\nprint(f"📖 내 단어장 (총 {len(book)}단어)")\nprint(f"🔎 {query}의 뜻: {book.get(query, \'아직 없는 단어예요!\')}")\nfor eng, kor in book.items():\n    print(f"  • {eng} = {kor}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'new_word = "star"\nnew_meaning = "별"\nbook = {"apple": "사과", "cat": "고양이", "sky": "하늘"}\nbook[new_word] = new_meaning\nquery = input()\nprint(f"📖 내 단어장 (총 {len(book)}단어)")\nprint(f"🔎 {query}의 뜻: {book.get(query, \'아직 없는 단어예요!\')}")\nfor eng, kor in book.items():\n    print(f"  • {eng} = {kor}")',
      remixSlots: [
        {
          line: 1,
          label: '추가할 영어 단어',
          options: ['dream', 'robot', 'magic'],
        },
        {
          line: 2,
          label: '한국어 뜻',
          options: ['꿈', '로봇', '마법'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '📖 나만의 영어·한국어 단어장',
      },
    },
  },
];
