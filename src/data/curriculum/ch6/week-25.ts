import type { Lesson } from '@/lib/schema';

/**
 * Chapter 6 · Week 25 (Day 169~175)
 * 개념 계획: 빈도수 카운터 → 장바구니 총액 → 리스트 속 딕셔너리 → 중첩 딕셔너리 → KeyError 탐정 / Ch6 총복습 / Ch6 보스: 파이 몬스터 도감 검색기
 */
export const ch6Week25Lessons: Lesson[] = [
  {
    id: 'd169',
    day: 169,
    chapter: 6,
    week: 25,
    type: 'learn',
    title: '투표 개수 세기: 빈도수 딕셔너리',
    goal: 'counts[x] = counts.get(x, 0) + 1 패턴으로 각 항목이 몇 번 나왔는지 셀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '반장 투표나 인기 간식 투표를 집계할 때는 `counts[x] = counts.get(x, 0) + 1` 한 줄 마법을 써요! 처음 나온 항목은 0에서 시작해 1이 되고, 다시 나오면 1씩 올라간답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗳️',
          body: '투표 용지를 한 장씩 펼칠 때마다 칠판 이름 옆에 바를 정(正) 획을 하나씩 긋는 거예요!',
        },
        {
          kind: 'tip',
          body: 'get(x, 0) 덕분에 키가 처음 등장해도 KeyError 없이 0 + 1 = 1로 안전하게 시작해요.',
        },
      ],
    },
    example: {
      code: 'counts = {}\nfor f in ["사과", "배", "사과"]:\n    counts[f] = counts.get(f, 0) + 1\nprint(counts)',
      expectedOutput: "{'사과': 2, '배': 1}",
      notes: [
        { line: 3, text: '사과가 두 번, 배가 한 번으로 자동 집계돼요.' },
      ],
    },
    practice: {
      instruction:
        'votes 리스트의 표를 counts 딕셔너리에 집계해 {\'피자\': 3, \'치킨\': 2}를 출력해 보세요.',
      starterCode:
        'votes = ["피자", "치킨", "피자", "피자", "치킨"]\ncounts = {}\nfor v in votes:\n    counts[v] = ____\nprint(counts)',
      missions: [
        { id: 'm1', label: 'counts.get(v, 0) + 1 패턴 사용하기' },
        { id: 'm2', label: "{'피자': 3, '치킨': 2} 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert counts == {"피자": 3, "치킨": 2}',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "{'피자': 3, '치킨': 2}",
          trim: true,
        },
      ],
      hints: [
        '기존 표 수에 1을 더하려면 counts.get(v, 0) + 1을 써요.',
        '4번째 줄 빈칸에 counts.get(v, 0) + 1을 넣어 주세요.',
        '채운 뒤 실행해 보세요.',
      ],
      solution:
        'votes = ["피자", "치킨", "피자", "피자", "치킨"]\ncounts = {}\nfor v in votes:\n    counts[v] = counts.get(v, 0) + 1\nprint(counts)',
    },
  },
  {
    id: 'd170',
    day: 170,
    chapter: 6,
    week: 25,
    type: 'learn',
    title: '가격표 딕셔너리로 총액 계산하기',
    goal: '가격표 딕셔너리와 주문 리스트를 함께 사용해 결제 총액을 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '메뉴판 가격표(`menu`)를 딕셔너리로 만들어 두고, 주문 리스트(`order`)를 반복하면서 `total += menu[item]`으로 더하면 멋진 자동 계산대가 완성돼요!',
        },
        {
          kind: 'analogy',
          emoji: '🧾',
          body: '카페 메뉴판 가격표를 보고 손님이 고른 음료 가격을 차례대로 더하는 포스기예요!',
        },
        {
          kind: 'tip',
          body: 'menu.get(item, 0)을 쓰면 메뉴판에 없는 이름이 들어와도 0원으로 안전하게 계산해요.',
        },
      ],
    },
    example: {
      code: 'menu = {"우유": 1000, "빵": 1500}\ntotal = 0\nfor item in ["우유", "빵", "우유"]:\n    total += menu[item]\nprint(f"총액: {total}원")',
      expectedOutput: '총액: 3500원',
      notes: [
        { line: 4, text: '주문한 품목 이름으로 가격표에서 가격을 찾아 더해요.' },
      ],
    },
    practice: {
      instruction:
        'prices 가격표와 cart 주문을 사용해 총 결제 금액 "총액: 4500원"을 출력해 보세요.',
      starterCode:
        'prices = {"김밥": 2000, "어묵": 1000, "주스": 1500}\ncart = ["김밥", "어묵", "주스"]\ntotal = 0\nfor item in cart:\n    ____\nprint(f"총액: {total}원")',
      missions: [
        { id: 'm1', label: 'prices[item]으로 total 누적하기' },
        { id: 'm2', label: '총액: 4500원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert total == 4500',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '총액: 4500원',
          trim: true,
        },
      ],
      hints: [
        'item의 가격은 prices[item]이에요.',
        'total += prices[item] 으로 합계에 더해 주세요.',
        '5번째 줄 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'prices = {"김밥": 2000, "어묵": 1000, "주스": 1500}\ncart = ["김밥", "어묵", "주스"]\ntotal = 0\nfor item in cart:\n    total += prices[item]\nprint(f"총액: {total}원")',
    },
  },
  {
    id: 'd171',
    day: 171,
    chapter: 6,
    week: 25,
    type: 'learn',
    title: '리스트 속 딕셔너리: 캐릭터 도감',
    goal: '딕셔너리가 여러 개 담긴 리스트를 반복문으로 순회해 조건에 맞는 캐릭터를 찾을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 캐릭터나 책 목록처럼 같은 형식의 정보가 여러 개일 때는 **리스트 안에 딕셔너리**를 담아요. `for p in pets:`로 하나씩 꺼낸 뒤 `p["이름"]`처럼 값을 읽으면 돼요!',
        },
        {
          kind: 'analogy',
          emoji: '🃏',
          body: '이름·속성·힘이 적힌 몬스터 카드 여러 장을 카드 바인더(리스트)에 꽂아 둔 거예요!',
        },
        {
          kind: 'tip',
          body: '실제 앱과 게임의 데이터 대부분이 바로 이 "리스트 속 딕셔너리" 구조로 되어 있어요.',
        },
      ],
    },
    example: {
      code: 'pets = [{"name": "파이", "lv": 5}, {"name": "별이", "lv": 8}]\nfor p in pets:\n    if p["lv"] >= 6:\n        print(p["name"])',
      expectedOutput: '별이',
      notes: [
        { line: 3, text: '레벨이 6 이상인 캐릭터의 이름만 출력해요.' },
      ],
    },
    practice: {
      instruction:
        'cards 리스트에서 힘(power)이 80 이상인 캐릭터의 이름을 모두 출력해 보세요.',
      starterCode:
        'cards = [{"name": "불꽃룡", "power": 90}, {"name": "아기새", "power": 40}, {"name": "번개곰", "power": 85}]\nfor c in cards:\n    if ____:\n        print(c["name"])',
      missions: [
        { id: 'm1', label: 'c["power"] >= 80 조건 작성하기' },
        { id: 'm2', label: '불꽃룡과 번개곰 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'c\\[\\s*["\']power["\']\\s*\\]\\s*>=\\s*80',
          message: 'c["power"] >= 80 으로 힘이 80 이상인 캐릭터를 골라 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '불꽃룡\n번개곰',
          trim: true,
        },
      ],
      hints: [
        '각 캐릭터 c의 힘은 c["power"]로 꺼내요.',
        '80 이상이므로 c["power"] >= 80이라고 적어 주세요.',
        '3번째 줄 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'cards = [{"name": "불꽃룡", "power": 90}, {"name": "아기새", "power": 40}, {"name": "번개곰", "power": 85}]\nfor c in cards:\n    if c["power"] >= 80:\n        print(c["name"])',
    },
  },
  {
    id: 'd172',
    day: 172,
    chapter: 6,
    week: 25,
    type: 'learn',
    title: '딕셔너리 안의 딕셔너리 (중첩 사전)',
    goal: 'd[키1][키2]로 중첩 딕셔너리 속 세부 정보를 꺼낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리 값 자리에 또 딕셔너리를 넣으면 이름별로 여러 정보를 묶어 둘 수 있어요. `dex["파이"]["속성"]`처럼 대괄호를 두 번 이어 써서 안쪽 값을 꺼낸답니다!',
        },
        {
          kind: 'analogy',
          emoji: '🗄️',
          body: '"파이" 서랍을 먼저 열고, 그 안의 "속성" 작은 상자를 한 번 더 열어 보는 거예요!',
        },
        {
          kind: 'tip',
          body: '바깥 키로 먼저 딕셔너리를 꺼내고, 두 번째 대괄호로 안쪽 키를 찾아요.',
        },
      ],
    },
    example: {
      code: 'dex = {"여우": {"속성": "불", "레벨": 4}}\nprint(dex["여우"]["속성"], dex["여우"]["레벨"])',
      expectedOutput: '불 4',
      notes: [
        { line: 2, text: 'dex["여우"] 안의 "속성"과 "레벨"을 꺼냈어요.' },
      ],
    },
    practice: {
      instruction:
        'dex 중첩 딕셔너리에서 "고래"의 "기술" 값인 "파도타기"를 꺼내 출력해 보세요.',
      starterCode:
        'dex = {"여우": {"기술": "불꽃"}, "고래": {"기술": "파도타기"}}\nprint(dex[____][____])',
      missions: [
        { id: 'm1', label: 'dex["고래"]["기술"] 인덱싱 작성하기' },
        { id: 'm2', label: '파도타기 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'dex\\[\\s*["\']고래["\']\\s*\\]\\[\\s*["\']기술["\']\\s*\\]',
          message: 'dex["고래"]["기술"] 로 안쪽 값을 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파도타기',
          trim: true,
        },
      ],
      hints: [
        '바깥 키는 "고래", 안쪽 키는 "기술"이에요.',
        'dex["고래"]["기술"] 이라고 적어 주세요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'dex = {"여우": {"기술": "불꽃"}, "고래": {"기술": "파도타기"}}\nprint(dex["고래"]["기술"])',
    },
  },
  {
    id: 'd173',
    day: 173,
    chapter: 6,
    week: 25,
    type: 'learn',
    title: '딕셔너리 오류 탐정: KeyError 잡기',
    goal: '딕셔너리에 없는 키를 조회할 때 나는 KeyError를 get()으로 안전하게 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '딕셔너리에서 가장 자주 만나는 오류는 존재하지 않는 키를 찾을 때 뜨는 `KeyError`예요. 키 이름 오타를 고치거나 `.get(키, 기본값)`을 쓰면 오류 없이 깔끔하게 해결돼요!',
        },
        {
          kind: 'analogy',
          emoji: '🔎',
          body: '사전에 없는 단어를 억지로 펼치려다 걸린 오류를 get() 보호막으로 부드럽게 막아 주는 거예요!',
        },
        {
          kind: 'tip',
          body: '사용자 입력으로 딕셔너리를 검색할 때는 언제나 get()을 쓰는 습관이 좋아요.',
        },
      ],
    },
    example: {
      code: 'info = {"name": "파이"}\nprint(info.get("grade", "미등록"))',
      expectedOutput: '미등록',
      notes: [
        { line: 2, text: '"grade" 키가 없어도 오류 대신 "미등록"이 출력돼요.' },
      ],
    },
    practice: {
      instruction:
        '아래 코드는 없는 키 "망고"를 찾아 KeyError가 나요. get()을 써서 "품절"이 출력되도록 고쳐 보세요.',
      starterCode: 'stock = {"사과": 5, "배": 3}\nprint(stock["망고"])',
      missions: [
        { id: 'm1', label: 'stock.get("망고", "품절")로 고치기' },
        { id: 'm2', label: '품절 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'stock\\.get\\s*\\(\\s*["\']망고["\']\\s*,\\s*["\']품절["\']\\s*\\)',
          message: 'stock.get("망고", "품절") 로 KeyError를 막아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '품절',
          trim: true,
        },
      ],
      hints: [
        '대괄호 대신 .get(키, 기본값) 메서드를 써요.',
        'stock["망고"]를 stock.get("망고", "품절")로 바꿔 주세요.',
        '수정 후 실행해 보세요.',
      ],
      solution: 'stock = {"사과": 5, "배": 3}\nprint(stock.get("망고", "품절"))',
    },
  },
  {
    id: 'd174',
    day: 174,
    chapter: 6,
    week: 25,
    type: 'review',
    title: '챕터 6 총복습 퀴즈',
    goal: '집합으로 중복을 없애고 딕셔너리로 합계를 계산하는 종합 퀴즈를 풀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '사전 도서관의 보스 프로젝트 바로 전 단계예요! 튜플·집합·딕셔너리를 함께 써서 중복 없는 주문 품목의 총액을 계산해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📚',
          body: '사전 도서관에서 배운 세 가지 자료구조를 한 번에 점검하는 최종 시험이에요!',
        },
        {
          kind: 'tip',
          body: 'set(order)로 중복 주문을 1개씩만 남긴 뒤 가격표 딕셔너리에서 가격을 더해 봐요.',
        },
      ],
    },
    example: {
      code: 'prices = {"별": 10, "달": 20}\nitems = set(["별", "별", "달"])\nprint(sum(prices[x] for x in items))',
      expectedOutput: '30',
      notes: [
        { line: 2, text: '중복된 "별"을 1개로 줄여 10 + 20 = 30이 돼요.' },
      ],
    },
    practice: {
      instruction:
        'picked = ["사과", "포도", "사과"]에서 중복을 set()으로 없앤 뒤, prices 가격표의 합계(3000)를 total에 구해 출력해 보세요.',
      starterCode:
        'prices = {"사과": 1000, "포도": 2000}\npicked = ["사과", "포도", "사과"]\ntotal = 0\nfor item in ____:\n    total += ____\nprint(total)',
      missions: [
        { id: 'm1', label: 'set(picked) 순회와 prices[item] 누적하기' },
        { id: 'm2', label: '3000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'set\\s*\\(\\s*picked\\s*\\)[\\s\\S]*prices\\[\\s*item\\s*\\]',
          message: 'set(picked) 와 prices[item] 을 사용해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3000',
          trim: true,
        },
      ],
      hints: [
        '4번째 줄 빈칸에는 중복을 없애는 set(picked)를 넣어요.',
        '5번째 줄 빈칸에는 가격표에서 꺼내는 prices[item]을 넣어요.',
        '두 빈칸을 채우고 실행해 보세요.',
      ],
      solution:
        'prices = {"사과": 1000, "포도": 2000}\npicked = ["사과", "포도", "사과"]\ntotal = 0\nfor item in set(picked):\n    total += prices[item]\nprint(total)',
    },
  },
  {
    id: 'd175',
    day: 175,
    chapter: 6,
    week: 25,
    type: 'project',
    title: 'Ch6 보스: 파이 몬스터 도감 검색기',
    goal: '중첩 딕셔너리와 get()으로 나만의 몬스터를 등록하고 검색하는 도감 앱을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '와! 사전 도서관의 마지막 **보스 프로젝트**까지 왔어요! 내가 만든 새 몬스터를 중첩 딕셔너리 도감에 등록하고 이름으로 능력치를 검색하는 **파이 몬스터 도감 검색기**를 완성해 👑 챕터 6 보물상자를 열어 보세요!',
        },
        {
          kind: 'analogy',
          emoji: '👑',
          body: '몬스터 이름만 입력하면 속성·기술·힘을 척척 보여 주는 나만의 포켓 도감 기계예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 내 몬스터 이름이나 기술 중 한 곳만 바꿔 실행해도 성공이에요!',
        },
      ],
    },
    example: {
      code: 'my_mon = "별빛용"\nmy_skill = "은하수 브레스"\ndex = {\n    "불꽃여우": {"속성": "불", "기술": "불꽃 꼬리", "힘": 75},\n    "파도고래": {"속성": "물", "기술": "무지개 물보라", "힘": 82},\n}\ndex[my_mon] = {"속성": "별빛", "기술": my_skill, "힘": 95}\nquery = input()\ninfo = dex.get(query)\nprint(f"📚 파이 몬스터 도감 (총 {len(dex)}마리)")\nif info:\n    print(f"🔎 [{query}] 속성: {info[\'속성\']} · 기술: {info[\'기술\']} · 힘: {info[\'힘\']}")\nelse:\n    print(f"❓ {query}는 아직 발견되지 않은 몬스터예요!")',
      expectedOutput:
        '📚 파이 몬스터 도감 (총 3마리)\n🔎 [불꽃여우] 속성: 불 · 기술: 불꽃 꼬리 · 힘: 75',
      notes: [
        { line: 1, text: '내가 새로 발명한 몬스터의 이름을 지어 주세요.' },
        { line: 2, text: '새 몬스터의 필살기 기술 이름을 멋지게 정해 보세요.' },
        { line: 9, text: 'dex.get(query)로 없는 몬스터를 검색해도 안전해요!' },
      ],
    },
    practice: {
      instruction:
        '노랑 줄의 새 몬스터 이름(my_mon)이나 기술(my_skill) 중 한 곳 이상을 바꿔 나만의 몬스터 도감을 완성하고 갤러리에 저장해 보세요!',
      starterCode:
        'my_mon = "별빛용"\nmy_skill = "은하수 브레스"\ndex = {\n    "불꽃여우": {"속성": "불", "기술": "불꽃 꼬리", "힘": 75},\n    "파도고래": {"속성": "물", "기술": "무지개 물보라", "힘": 82},\n}\ndex[my_mon] = {"속성": "별빛", "기술": my_skill, "힘": 95}\nquery = input()\ninfo = dex.get(query)\nprint(f"📚 파이 몬스터 도감 (총 {len(dex)}마리)")\nif info:\n    print(f"🔎 [{query}] 속성: {info[\'속성\']} · 기술: {info[\'기술\']} · 힘: {info[\'힘\']}")\nelse:\n    print(f"❓ {query}는 아직 발견되지 않은 몬스터예요!")',
      stdinSample: ['불꽃여우'],
      missions: [
        { id: 'm1', label: '오류 없이 몬스터 도감 검색기 실행하기' },
        { id: 'm2', label: '원본에서 한 곳 이상 나만의 몬스터로 꾸미기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 my_mon이나 2번째 줄 my_skill을 내 상상력대로 바꿔 보세요.',
        '에디터 아래 추천 칩을 누르면 바로 새 몬스터를 등록할 수 있어요.',
        '수정 후 ▶ 실행 → ✔ 제출을 누르면 👑 챕터 6 보물상자가 열려요!',
      ],
      solution:
        'my_mon = "번개호랑이"\nmy_skill = "천둥 질주"\ndex = {\n    "불꽃여우": {"속성": "불", "기술": "불꽃 꼬리", "힘": 75},\n    "파도고래": {"속성": "물", "기술": "무지개 물보라", "힘": 82},\n}\ndex[my_mon] = {"속성": "별빛", "기술": my_skill, "힘": 95}\nquery = input()\ninfo = dex.get(query)\nprint(f"📚 파이 몬스터 도감 (총 {len(dex)}마리)")\nif info:\n    print(f"🔎 [{query}] 속성: {info[\'속성\']} · 기술: {info[\'기술\']} · 힘: {info[\'힘\']}")\nelse:\n    print(f"❓ {query}는 아직 발견되지 않은 몬스터예요!")',
    },
    project: {
      level: 'extend',
      isBoss: true,
      baseCode:
        'my_mon = "별빛용"\nmy_skill = "은하수 브레스"\ndex = {\n    "불꽃여우": {"속성": "불", "기술": "불꽃 꼬리", "힘": 75},\n    "파도고래": {"속성": "물", "기술": "무지개 물보라", "힘": 82},\n}\ndex[my_mon] = {"속성": "별빛", "기술": my_skill, "힘": 95}\nquery = input()\ninfo = dex.get(query)\nprint(f"📚 파이 몬스터 도감 (총 {len(dex)}마리)")\nif info:\n    print(f"🔎 [{query}] 속성: {info[\'속성\']} · 기술: {info[\'기술\']} · 힘: {info[\'힘\']}")\nelse:\n    print(f"❓ {query}는 아직 발견되지 않은 몬스터예요!")',
      remixSlots: [
        {
          line: 1,
          label: '내 몬스터 이름',
          options: ['번개호랑이', '구름토끼', '무지개피닉스'],
        },
        {
          line: 2,
          label: '필살기 기술',
          options: ['천둥 질주', '솜사탕 점프', '태양빛 날개'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '👑 Ch6 보스: 파이 몬스터 도감 검색기',
      },
    },
    reward: {
      badgeId: 'chapter-6',
      chestTier: 'chapter',
    },
  },
];
