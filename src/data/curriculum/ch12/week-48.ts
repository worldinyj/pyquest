import type { Lesson } from '@/lib/schema';

export const week48Lessons: Lesson[] = [
  {
    id: 'd330',
    day: 330,
    chapter: 12,
    week: 48,
    type: 'learn',
    title: '프로젝트 2 ①: 수입·지출 기록 Entry 클래스',
    goal: '종류(수입/지출), 분류, 금액을 담는 Entry 클래스를 만들고 부호 포함 금액을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '두 번째 종합 프로젝트는 **스마트 용돈 기입장**이에요! 한 줄 기록을 `Entry(kind, cat, amount)` 클래스로 만들고, 수입이면 `+금액`, 지출이면 `-금액`을 돌려주는 메서드를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📒',
          body: '용돈 기입장의 한 줄 한 줄을 깔끔한 영수증 카드 객체로 저장하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'signed() 메서드가 수입은 양수, 지출은 음수를 돌려주면 잔액 합계가 sum 한 줄로 끝나요.',
        },
      ],
    },
    example: {
      code: 'class Entry:\n    def __init__(self, kind, cat, amt): self.kind = kind; self.cat = cat; self.amt = amt\n    def signed(self): return self.amt if self.kind == "수입" else -self.amt\nprint(Entry("수입", "용돈", 5000).signed(), Entry("지출", "간식", 1500).signed())',
      expectedOutput: '5000 -1500',
      notes: [
        { line: 3, text: '수입은 양수(+), 지출은 음수(-)로 바꿔 줘요.' },
      ],
    },
    practice: {
      instruction:
        'Entry 객체 리스트의 모든 signed() 값을 더해 현재 잔액 6500을 출력해 보세요.',
      starterCode:
        'class Entry:\n    def __init__(self, kind, cat, amt): self.kind = kind; self.cat = cat; self.amt = amt\n    def signed(self): return self.amt if self.kind == "수입" else -self.amt\n\nlogs = [Entry("수입", "용돈", 10000), Entry("지출", "간식", 2000), Entry("지출", "문구", 1500)]\nbalance = sum(e.____() for e in logs)\nprint(balance)',
      missions: [
        { id: 'm1', label: 'e.signed()로 잔액 합산하기' },
        { id: 'm2', label: '6500 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'e\\.signed\\s*\\(\\s*\\)',
          message: 'e.signed()를 모두 더해 잔액을 구해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '6500',
          trim: true,
        },
      ],
      hints: [
        '수입(+)과 지출(-) 부호를 붙여 돌려주는 메서드 이름은 signed예요.',
        '6번째 줄 빈칸에 signed를 넣어 주세요.',
        '실행해서 6500이 나오는지 확인해요!',
      ],
      solution:
        'class Entry:\n    def __init__(self, kind, cat, amt): self.kind = kind; self.cat = cat; self.amt = amt\n    def signed(self): return self.amt if self.kind == "수입" else -self.amt\n\nlogs = [Entry("수입", "용돈", 10000), Entry("지출", "간식", 2000), Entry("지출", "문구", 1500)]\nbalance = sum(e.signed() for e in logs)\nprint(balance)',
    },
  },
  {
    id: 'd331',
    day: 331,
    chapter: 12,
    week: 48,
    type: 'learn',
    title: '프로젝트 2 ②: 총 수입·총 지출·잔액 요약',
    goal: '조건부 합산으로 용돈 기록에서 총 수입, 총 지출, 현재 잔액을 따로 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '잔액뿐 아니라 **총 수입**과 **총 지출**을 따로 알면 소비 습관이 한눈에 보여요! `sum(e["amt"] for e in logs if e["kind"] == "지출")`처럼 조건을 붙여 깔끔하게 계산할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '💰',
          body: '들어온 돈 주머니와 나간 돈 주머니를 각각 따로 세어 용돈 영수증을 정리하는 거예요!',
        },
        {
          kind: 'tip',
          body: '잔액은 총 수입에서 총 지출을 뺀 값(income - expense)과 항상 같아요.',
        },
      ],
    },
    example: {
      code: 'logs = [("수입", 8000), ("지출", 1500), ("지출", 2500)]\ninc = sum(a for k, a in logs if k == "수입")\nexp = sum(a for k, a in logs if k == "지출")\nprint(inc, exp, inc - exp)',
      expectedOutput: '8000 4000 4000',
      notes: [
        { line: 2, text: '수입 항목만 골라 합계를 구해요.' },
        { line: 3, text: '지출 항목만 골라 합계를 구해요.' },
      ],
    },
    practice: {
      instruction:
        'logs에서 총 지출(expense)과 남은 잔액(income - expense)을 구해 "지출 4500 / 잔액 7500"을 출력해 보세요.',
      starterCode:
        'logs = [("수입", 12000), ("지출", 3000), ("지출", 1500)]\nincome = sum(a for k, a in logs if k == "수입")\nexpense = sum(a for k, a in logs if k == ____)\nprint(f"지출 {expense} / 잔액 {income - expense}")',
      missions: [
        { id: 'm1', label: '지출 항목만 필터링해 합산하기' },
        { id: 'm2', label: '지출 4500 / 잔액 7500 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'k\\s*==\\s*["\']지출["\']',
          message: 'k == "지출" 조건으로 지출만 더해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '지출 4500 / 잔액 7500',
          trim: true,
        },
      ],
      hints: [
        '지출 기록의 종류 문자열은 "지출"이에요.',
        '3번째 줄 빈칸에 "지출"을 넣어 주세요.',
        '실행해서 지출 4500 / 잔액 7500을 확인해요!',
      ],
      solution:
        'logs = [("수입", 12000), ("지출", 3000), ("지출", 1500)]\nincome = sum(a for k, a in logs if k == "수입")\nexpense = sum(a for k, a in logs if k == "지출")\nprint(f"지출 {expense} / 잔액 {income - expense}")',
    },
  },
  {
    id: 'd332',
    day: 332,
    chapter: 12,
    week: 48,
    type: 'learn',
    title: '프로젝트 2 ③: 카테고리별 지출 집계',
    goal: '딕셔너리 누적 패턴으로 간식·문구·책 등 카테고리별 지출 합계를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '어디에 용돈을 제일 많이 썼는지 알려면 카테고리별 합계 딕셔너리를 만들어요! `by_cat[cat] = by_cat.get(cat, 0) + amt` 패턴으로 각 항목을 차곡차곡 더할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧾',
          body: '영수증을 간식 바구니, 문구 바구니, 책 바구니로 분류해 바구니별 합계를 세는 거예요!',
        },
        {
          kind: 'tip',
          body: 'get(cat, 0)을 쓰면 처음 나오는 카테고리도 오류 없이 0원에서 시작해 더해져요.',
        },
      ],
    },
    example: {
      code: 'spends = [("간식", 1500), ("문구", 2000), ("간식", 1000)]\nby_cat = {}\nfor c, a in spends: by_cat[c] = by_cat.get(c, 0) + a\nprint(by_cat)',
      expectedOutput: "{'간식': 2500, '문구': 2000}",
      notes: [
        { line: 3, text: '간식 두 번의 지출이 2500원으로 합쳐졌어요.' },
      ],
    },
    practice: {
      instruction:
        '카테고리별 지출 합계를 구해 간식 총 지출 3500을 출력해 보세요.',
      starterCode:
        'spends = [("간식", 2000), ("책", 5000), ("간식", 1500)]\nby_cat = {}\nfor cat, amt in spends:\n    by_cat[cat] = by_cat.get(cat, ____) + amt\nprint(by_cat["간식"])',
      missions: [
        { id: 'm1', label: 'by_cat.get(cat, 0)으로 안전하게 누적하기' },
        { id: 'm2', label: '3500 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'by_cat\\.get\\s*\\(\\s*cat\\s*,\\s*0\\s*\\)',
          message: '처음 등장한 카테고리는 기본값 0에서 시작해야 해요!',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3500',
          trim: true,
        },
      ],
      hints: [
        '아직 기록이 없는 카테고리의 시작 금액은 0이에요.',
        '4번째 줄 빈칸에 0을 넣어 주세요.',
        '실행해서 3500이 나오는지 확인해요!',
      ],
      solution:
        'spends = [("간식", 2000), ("책", 5000), ("간식", 1500)]\nby_cat = {}\nfor cat, amt in spends:\n    by_cat[cat] = by_cat.get(cat, 0) + amt\nprint(by_cat["간식"])',
    },
  },
  {
    id: 'd333',
    day: 333,
    chapter: 12,
    week: 48,
    type: 'learn',
    title: '프로젝트 2 ④: 저축 목표 달성률과 게이지',
    goal: '현재 저축액과 목표 금액으로 달성률(%)과 10칸 진행 게이지 막대를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '목표 금액까지 얼마나 모았는지 `pct = min(100, saved * 100 // goal)`로 백분율(%)을 계산해요! 10칸 중 채운 칸은 `"█"`, 남은 칸은 `"░"`로 그리면 진짜 앱 같은 진행 막대가 완성된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎯',
          body: '자전거 사기 저축 통장에 목표까지 몇 퍼센트 찼는지 반짝이는 게이지로 보여 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'filled = pct // 10 이면 채운 칸은 "█" * filled, 빈 칸은 "░" * (10 - filled)예요.',
        },
      ],
    },
    example: {
      code: 'def goal_bar(saved, goal):\n    pct = min(100, saved * 100 // goal)\n    f = pct // 10\n    return f"{\'█\' * f}{\'░\' * (10 - f)} {pct}%"\nprint(goal_bar(14000, 20000))',
      expectedOutput: '███████░░░ 70%',
      notes: [
        { line: 2, text: '목표를 넘겨도 100%를 초과하지 않게 min(100, ...)으로 고정해요.' },
      ],
    },
    practice: {
      instruction:
        'saved=15000, goal=20000일 때 달성률 75%와 7칸 채워진 게이지를 돌려주는 함수를 완성해 보세요.',
      starterCode:
        'def progress_pct(saved, goal):\n    return min(100, saved * 100 // ____)\n\nprint(progress_pct(15000, 20000), progress_pct(25000, 20000))',
      missions: [
        { id: 'm1', label: 'goal로 나누어 달성률 계산하기' },
        { id: 'm2', label: '75 100 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert progress_pct(15000, 20000) == 75 and progress_pct(25000, 20000) == 100',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '75 100',
          trim: true,
        },
      ],
      hints: [
        '목표 금액 매개변수 이름은 goal이에요.',
        '2번째 줄 빈칸에 goal을 넣어 주세요.',
        '실행해서 75 100을 확인해요!',
      ],
      solution:
        'def progress_pct(saved, goal):\n    return min(100, saved * 100 // goal)\n\nprint(progress_pct(15000, 20000), progress_pct(25000, 20000))',
    },
  },
  {
    id: 'd334',
    day: 334,
    chapter: 12,
    week: 48,
    type: 'learn',
    title: '프로젝트 2 ⑤: 용돈 기록 JSON 저장과 복원',
    goal: '용돈 기록 리스트를 json.dumps로 직렬화하고 json.loads로 다시 복원해 합계를 검증할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '용돈 기입장을 껐다 켜도 기록이 남게 하려면 딕셔너리 리스트를 **JSON 문자열**로 저장해요! `dumps()`로 내보낸 글자를 `loads()`로 다시 읽어 원래와 똑같은지 확인해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '💾',
          body: '용돈 장부를 안전한 JSON 파일로 저장했다가 다음 날 똑같이 다시 펼쳐 보는 저장 기능이에요!',
        },
        {
          kind: 'tip',
          body: 'json.loads(json.dumps(data)) == data 로 저장과 복원이 완벽한지 assert 검사할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'import json\nlogs = [{"cat": "용돈", "amt": 5000}, {"cat": "간식", "amt": -1200}]\nsaved = json.dumps(logs, ensure_ascii=False)\nloaded = json.loads(saved)\nprint(sum(x["amt"] for x in loaded))',
      expectedOutput: '3800',
      notes: [
        { line: 4, text: 'JSON 문자열에서 원래 리스트를 완벽하게 복원했어요.' },
      ],
    },
    practice: {
      instruction:
        'ledger 리스트를 JSON으로 저장했다가 다시 불러온 뒤 잔액 합계 8500을 출력해 보세요.',
      starterCode:
        'import json\nledger = [{"cat": "용돈", "amt": 10000}, {"cat": "문구", "amt": -1500}]\ntext = json.dumps(ledger, ensure_ascii=False)\nrestored = json.____(text)\nprint(sum(x["amt"] for x in restored))',
      missions: [
        { id: 'm1', label: 'json.loads(text)로 장부 복원하기' },
        { id: 'm2', label: '8500 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'json\\.loads\\s*\\(\\s*text\\s*\\)',
          message: 'json.loads(text)로 복원해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '8500',
          trim: true,
        },
      ],
      hints: [
        'JSON 문자열을 파이썬 데이터로 읽는 함수는 loads예요.',
        '4번째 줄 빈칸에 loads를 넣어 주세요.',
        '실행해서 8500을 확인해요!',
      ],
      solution:
        'import json\nledger = [{"cat": "용돈", "amt": 10000}, {"cat": "문구", "amt": -1500}]\ntext = json.dumps(ledger, ensure_ascii=False)\nrestored = json.loads(text)\nprint(sum(x["amt"] for x in restored))',
    },
  },
  {
    id: 'd335',
    day: 335,
    chapter: 12,
    week: 48,
    type: 'review',
    title: '48주차 복습: 가장 많이 쓴 지출 항목 찾기',
    goal: '카테고리별 지출을 집계하고 가장 많이 쓴 카테고리와 금액을 찾아 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '48주차에 만든 용돈 기입장 핵심 기능을 복습해요! 카테고리별 지출 합계를 구한 뒤 이번 주에 가장 돈을 많이 쓴 1위 카테고리를 찾아 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🔎',
          body: '"이번 주에 간식에 제일 많이 썼네!" 하고 소비 습관을 돌아보게 해 주는 분석 리포트예요!',
        },
        {
          kind: 'tip',
          body: 'top = max(by_cat, key=by_cat.get) 로 최대 지출 카테고리를 한 줄에 찾아요.',
        },
      ],
    },
    example: {
      code: 'by_cat = {"간식": 4500, "문구": 2000, "책": 3000}\ntop = max(by_cat, key=by_cat.get)\nprint(f"최대 지출: {top} {by_cat[top]:,}원")',
      expectedOutput: '최대 지출: 간식 4,500원',
      notes: [
        { line: 2, text: '가장 금액이 큰 카테고리 키를 찾아요.' },
      ],
    },
    practice: {
      instruction:
        'spends를 카테고리별로 합산해 최대 지출 카테고리 "문구 5,500원"을 출력해 보세요.',
      starterCode:
        'spends = [("간식", 2000), ("문구", 3000), ("문구", 2500), ("간식", 1500)]\nby_cat = {}\nfor c, a in spends:\n    by_cat[c] = by_cat.get(c, 0) + a\ntop = max(by_cat, key=by_cat.____)\nprint(f"{top} {by_cat[top]:,}원")',
      missions: [
        { id: 'm1', label: 'by_cat.get으로 최대 지출 항목 찾기' },
        { id: 'm2', label: '문구 5,500원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'by_cat\\.get',
          message: 'key=by_cat.get 으로 가장 큰 지출을 찾아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '문구 5,500원',
          trim: true,
        },
      ],
      hints: [
        '값을 꺼내는 딕셔너리 메서드는 get이에요.',
        '5번째 줄 빈칸에 get을 넣어 주세요.',
        '실행해서 문구 5,500원을 확인해요!',
      ],
      solution:
        'spends = [("간식", 2000), ("문구", 3000), ("문구", 2500), ("간식", 1500)]\nby_cat = {}\nfor c, a in spends:\n    by_cat[c] = by_cat.get(c, 0) + a\ntop = max(by_cat, key=by_cat.get)\nprint(f"{top} {by_cat[top]:,}원")',
    },
  },
  {
    id: 'd336',
    day: 336,
    chapter: 12,
    week: 48,
    type: 'project',
    title: '프로젝트 2: 나만의 스마트 용돈 기입장',
    goal: '수입·지출 집계, 카테고리 분석, 저축 목표 게이지를 결합한 스마트 용돈 기입장을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '48주차 종합 프로젝트 2예요! 내 저축 목표(예: 보드게임, 자전거)와 용돈 기록을 분석해 잔액, 최대 지출 항목, 목표 달성 게이지까지 보여 주는 **스마트 용돈 기입장**을 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '💳',
          body: '은행 앱처럼 내 용돈 잔액과 저축 목표 달성률을 한눈에 보여 주는 나만의 용돈 관리 앱이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 저축 목표 이름, 목표 금액, 이번 주 용돈 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'goal_item = "미니 드론"\ngoal_price = 20000\nweekly_income = 18000\n\nlogs = [("수입", "용돈", weekly_income), ("지출", "간식", 2500), ("지출", "문구", 1500)]\nincome = sum(a for k, _, a in logs if k == "수입")\nexpense = sum(a for k, _, a in logs if k == "지출")\nbalance = income - expense\npct = min(100, max(0, balance * 100 // goal_price))\nbar = "█" * (pct // 10) + "░" * (10 - pct // 10)\nprint(f"📒 스마트 용돈 기입장 · 목표: {goal_item} ({goal_price:,}원)")\nprint(f"💰 수입 {income:,}원 · 지출 {expense:,}원 · 잔액 {balance:,}원")\nprint(f"🎯 목표 달성률: {bar} {pct}%")',
      expectedOutput:
        '📒 스마트 용돈 기입장 · 목표: 미니 드론 (20,000원)\n💰 수입 18,000원 · 지출 4,000원 · 잔액 14,000원\n🎯 목표 달성률: ███████░░░ 70%',
      notes: [
        { line: 9, text: '현재 잔액으로 목표 금액 대비 달성률과 게이지를 그려요.' },
      ],
    },
    practice: {
      instruction:
        '저축 목표 물건, 목표 금액, 이번 주 용돈을 바꿔 나만의 스마트 용돈 기입장을 실행해 보세요.',
      starterCode:
        'goal_item = "미니 드론"\ngoal_price = 20000\nweekly_income = 18000\n\nlogs = [("수입", "용돈", weekly_income), ("지출", "간식", 2500), ("지출", "문구", 1500)]\nincome = sum(a for k, _, a in logs if k == "수입")\nexpense = sum(a for k, _, a in logs if k == "지출")\nbalance = income - expense\npct = min(100, max(0, balance * 100 // goal_price))\nbar = "█" * (pct // 10) + "░" * (10 - pct // 10)\nprint(f"📒 스마트 용돈 기입장 · 목표: {goal_item} ({goal_price:,}원)")\nprint(f"💰 수입 {income:,}원 · 지출 {expense:,}원 · 잔액 {balance:,}원")\nprint(f"🎯 목표 달성률: {bar} {pct}%")',
      missions: [
        { id: 'm1', label: '스마트 용돈 기입장 오류 없이 실행하기' },
        { id: 'm2', label: '목표 물건·목표 금액·용돈 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 goal_item을 내가 사고 싶은 물건으로 바꿔 보세요.',
        '3번째 줄 weekly_income을 24000으로 바꾸면 목표 100% 달성!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'goal_item = "레고 로봇"\ngoal_price = 20000\nweekly_income = 24000\n\nlogs = [("수입", "용돈", weekly_income), ("지출", "간식", 2500), ("지출", "문구", 1500)]\nincome = sum(a for k, _, a in logs if k == "수입")\nexpense = sum(a for k, _, a in logs if k == "지출")\nbalance = income - expense\npct = min(100, max(0, balance * 100 // goal_price))\nbar = "█" * (pct // 10) + "░" * (10 - pct // 10)\nprint(f"📒 스마트 용돈 기입장 · 목표: {goal_item} ({goal_price:,}원)")\nprint(f"💰 수입 {income:,}원 · 지출 {expense:,}원 · 잔액 {balance:,}원")\nprint(f"🎯 목표 달성률: {bar} {pct}%")',
    },
    project: {
      level: 'extend',
      baseCode:
        'goal_item = "미니 드론"\ngoal_price = 20000\nweekly_income = 18000\n\nlogs = [("수입", "용돈", weekly_income), ("지출", "간식", 2500), ("지출", "문구", 1500)]\nincome = sum(a for k, _, a in logs if k == "수입")\nexpense = sum(a for k, _, a in logs if k == "지출")\nbalance = income - expense\npct = min(100, max(0, balance * 100 // goal_price))\nbar = "█" * (pct // 10) + "░" * (10 - pct // 10)\nprint(f"📒 스마트 용돈 기입장 · 목표: {goal_item} ({goal_price:,}원)")\nprint(f"💰 수입 {income:,}원 · 지출 {expense:,}원 · 잔액 {balance:,}원")\nprint(f"🎯 목표 달성률: {bar} {pct}%")',
      remixSlots: [
        {
          line: 1,
          label: '저축 목표 물건',
          options: ['레고 로봇', '보드게임 세트', '무선 헤드폰'],
        },
        {
          line: 2,
          label: '목표 금액',
          options: ['15000', '25000', '30000'],
        },
        {
          line: 3,
          label: '수입 용돈',
          options: ['12000', '20000', '24000'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '스마트 용돈 기입장',
      },
    },
  },
];
