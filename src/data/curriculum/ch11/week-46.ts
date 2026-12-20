import type { Lesson } from '@/lib/schema';

export const week46Lessons: Lesson[] = [
  {
    id: 'd316',
    day: 316,
    chapter: 11,
    week: 46,
    type: 'learn',
    title: '안전한 값 지키기: 범위 제한 메서드',
    goal: '클래스 메서드 안에서 잘못된 음수나 초과 값을 막아 안전한 객체 상태를 유지할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스 안에 안전한 메서드를 두면 저금통 잔액이 마이너스가 되거나 체력이 100을 넘지 않게 지킬 수 있어요! 이것을 데이터를 안전하게 감싸는 **캡슐화**라고 부른답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔒',
          body: '잔액보다 많은 돈을 빼려 하면 "잔액이 부족해요!"라고 막아 주는 똑똑한 저금통이에요!',
        },
        {
          kind: 'tip',
          body: 'if amount > self.balance: return False 처럼 실패 여부를 True/False로 돌려주면 쓰기 좋아요.',
        },
      ],
    },
    example: {
      code: 'class Wallet:\n    def __init__(self, money): self.money = money\n    def spend(self, x):\n        if x > self.money: return False\n        self.money -= x; return True',
      expectedOutput: '',
      notes: [
        { line: 4, text: '잔액이 부족하면 돈을 빼지 않고 False를 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '가진 돈보다 많이 쓰려 하면 False를 돌려주고 잔액을 지키도록 Wallet.spend를 완성해 보세요.',
      starterCode:
        'class Wallet:\n    def __init__(self, money):\n        self.money = money\n    def spend(self, x):\n        if x > ____:\n            return False\n        self.money -= x\n        return True\n\nw = Wallet(5000)\nprint(w.spend(3000), w.spend(4000), w.money)',
      missions: [
        { id: 'm1', label: 'self.money와 비교해 초과 지출 막기' },
        { id: 'm2', label: 'True False 2000 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = Wallet(1000); assert t.spend(1500) is False and t.money == 1000 and t.spend(600) is True and t.money == 400',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'True False 2000',
          trim: true,
        },
      ],
      hints: [
        '현재 지갑에 들어 있는 돈은 self.money예요.',
        '5번째 줄 빈칸에 self.money를 넣어 주세요.',
        '실행해서 True False 2000을 확인해요!',
      ],
      solution:
        'class Wallet:\n    def __init__(self, money):\n        self.money = money\n    def spend(self, x):\n        if x > self.money:\n            return False\n        self.money -= x\n        return True\n\nw = Wallet(5000)\nprint(w.spend(3000), w.spend(4000), w.money)',
    },
  },
  {
    id: 'd317',
    day: 317,
    chapter: 11,
    week: 46,
    type: 'learn',
    title: '객체 안에 리스트 담기: 인벤토리 가방 클래스',
    goal: '클래스 안에 리스트 속성을 두고 add()와 total_price() 메서드로 아이템을 관리할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스 `__init__` 안에 `self.items = []`를 만들면 객체가 자기만의 목록을 관리할 수 있어요! 게임 인벤토리 가방이나 장바구니를 만들 때 가장 많이 쓰는 구조랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎒',
          body: '가방(Bag) 객체 안에 아이템들을 쏙쏙 넣고, 전체 개수와 총 무게를 스스로 계산하는 스마트 가방이에요!',
        },
        {
          kind: 'tip',
          body: 'self.items = [] 는 꼭 __init__ 안에서 만들어야 가방 객체마다 따로 목록을 가져요.',
        },
      ],
    },
    example: {
      code: 'class Bag:\n    def __init__(self): self.items = []\n    def put(self, item): self.items.append(item)\nb = Bag(); b.put("열쇠"); b.put("물약")\nprint(len(b.items), b.items)',
      expectedOutput: "2 ['열쇠', '물약']",
      notes: [
        { line: 2, text: '새 가방마다 빈 리스트 self.items를 만들어요.' },
      ],
    },
    practice: {
      instruction:
        '가방에 아이템을 넣는 add(item)와 아이템 개수를 돌려주는 count() 메서드를 완성해 보세요.',
      starterCode:
        'class Bag:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.____(item)\n    def count(self):\n        return len(self.items)\n\nbag = Bag()\nbag.add("지도")\nbag.add("나침반")\nprint(bag.count())',
      missions: [
        { id: 'm1', label: 'self.items.append(item)으로 추가하기' },
        { id: 'm2', label: '2 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = Bag(); t.add("a"); t.add("b"); t.add("c"); assert t.count() == 3',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '2',
          trim: true,
        },
      ],
      hints: [
        '리스트 맨 뒤에 항목을 추가하는 메서드는 append예요.',
        '5번째 줄 빈칸에 append를 넣어 주세요.',
        '실행해서 2가 나오는지 확인해요!',
      ],
      solution:
        'class Bag:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\n    def count(self):\n        return len(self.items)\n\nbag = Bag()\nbag.add("지도")\nbag.add("나침반")\nprint(bag.count())',
    },
  },
  {
    id: 'd318',
    day: 318,
    chapter: 11,
    week: 46,
    type: 'learn',
    title: '모두가 공유하는 변수: 클래스 변수',
    goal: '클래스 변수를 사용해 지금까지 생성된 펫 객체가 총 몇 마리인지 자동으로 셀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`self`에 붙인 변수는 객체마다 따로 갖지만, 클래스 바로 아래에 적은 **클래스 변수**(`total = 0`)는 모든 객체가 함께 공유해요! `__init__`에서 `Pet.total += 1`을 하면 전체 마릿수를 자동으로 셀 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔢',
          body: '펫이 태어날 때마다 목장 입구의 "현재 총 펫 수" 전광판 숫자가 1씩 올라가는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '클래스 변수를 올릴 때는 self.total이 아니라 클래스이름.total += 1 로 써야 공유돼요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    total = 0\n    def __init__(self, n): self.n = n; Pet.total += 1\nPet("파이"); Pet("별이"); Pet("코코")\nprint(Pet.total)',
      expectedOutput: '3',
      notes: [
        { line: 3, text: '객체가 생길 때마다 공유 카운터 Pet.total이 1 올라가요.' },
      ],
    },
    practice: {
      instruction:
        'Ticket 객체가 생성될 때마다 Ticket.issued가 1씩 늘어나도록 완성해 3을 출력해 보세요.',
      starterCode:
        'class Ticket:\n    issued = 0\n    def __init__(self, owner):\n        self.owner = owner\n        Ticket.____ += 1\n\nTicket("민수"); Ticket("서연"); Ticket("지우")\nprint(Ticket.issued)',
      missions: [
        { id: 'm1', label: 'Ticket.issued += 1로 발급 수 세기' },
        { id: 'm2', label: '3 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'Ticket\\.issued\\s*\\+=\\s*1',
          message: 'Ticket.issued += 1 로 전체 발급 수를 올려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3',
          trim: true,
        },
      ],
      hints: [
        '공유하는 클래스 변수 이름은 issued예요.',
        '5번째 줄 빈칸에 issued를 넣어 주세요.',
        '실행해서 3이 나오는지 확인해요!',
      ],
      solution:
        'class Ticket:\n    issued = 0\n    def __init__(self, owner):\n        self.owner = owner\n        Ticket.issued += 1\n\nTicket("민수"); Ticket("서연"); Ticket("지우")\nprint(Ticket.issued)',
    },
  },
  {
    id: 'd319',
    day: 319,
    chapter: 11,
    week: 46,
    type: 'learn',
    title: '메서드 속 예외 처리: 안전한 점수 입력',
    goal: '클래스 메서드 안에서 try/except를 써서 잘못된 입력은 무시하고 숫자 점수만 기록할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스 메서드 안에 `try / except`를 넣으면 외부에서 이상한 글자가 들어와도 객체 데이터가 망가지지 않아요! 숫자만 안전하게 받아 저장하는 튼튼한 점수판을 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: '점수함 입구에 거름망(try/except)을 달아 진짜 숫자 카드만 쏙 받아들이는 거예요!',
        },
        {
          kind: 'tip',
          body: '숫자가 아닌 입력은 except ValueError: return False 로 조용히 걸러낼 수 있어요.',
        },
      ],
    },
    example: {
      code: 'class ScoreBox:\n    def __init__(self): self.scores = []\n    def add_raw(self, text):\n        try: self.scores.append(int(text)); return True\n        except ValueError: return False',
      expectedOutput: '',
      notes: [
        { line: 4, text: 'int(text)가 성공할 때만 리스트에 추가해요.' },
      ],
    },
    practice: {
      instruction:
        'ScoreBox에 ["90", "오류", "100"]을 넣었을 때 숫자 90과 100만 저장되도록 try/except를 완성해 보세요.',
      starterCode:
        'class ScoreBox:\n    def __init__(self): self.scores = []\n    def add_raw(self, text):\n        try:\n            self.scores.append(int(text))\n        except ____:\n            pass\n\nbox = ScoreBox()\nfor raw in ["90", "오류", "100"]:\n    box.add_raw(raw)\nprint(box.scores)',
      missions: [
        { id: 'm1', label: 'except ValueError로 잘못된 글자 무시하기' },
        { id: 'm2', label: '[90, 100] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'except\\s+ValueError\\s*:',
          message: 'except ValueError: 로 숫자 변환 실패를 잡아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[90, 100]',
          trim: true,
        },
      ],
      hints: [
        'int("오류")가 발생시키는 오류 이름은 ValueError예요.',
        '6번째 줄 빈칸에 ValueError를 넣어 주세요.',
        '실행해서 [90, 100]만 깔끔하게 담기는지 확인해요!',
      ],
      solution:
        'class ScoreBox:\n    def __init__(self): self.scores = []\n    def add_raw(self, text):\n        try:\n            self.scores.append(int(text))\n        except ValueError:\n            pass\n\nbox = ScoreBox()\nfor raw in ["90", "오류", "100"]:\n    box.add_raw(raw)\nprint(box.scores)',
    },
  },
  {
    id: 'd320',
    day: 320,
    chapter: 11,
    week: 46,
    type: 'learn',
    title: '객체 리스트 정렬하기: 레벨 랭킹',
    goal: 'sorted(객체리스트, key=lambda p: p.lv, reverse=True)로 객체들을 원하는 속성순으로 정렬할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '객체가 담긴 리스트도 `sorted(pets, key=lambda p: p.lv, reverse=True)`로 원하는 속성 기준 정렬할 수 있어요! 목장에서 레벨이 가장 높은 에이스 펫을 바로 뽑을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏅',
          body: '목장 펫들을 레벨 높은 순서대로 한 줄로 세워 대장 펫을 뽑는 거예요!',
        },
        {
          kind: 'tip',
          body: 'max(pets, key=lambda p: p.lv)를 쓰면 정렬 없이 1등 펫 객체 1마리만 바로 꺼내요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, n, lv): self.n = n; self.lv = lv\npets = [Pet("파이", 4), Pet("루나", 9), Pet("코코", 6)]\ntop = sorted(pets, key=lambda p: p.lv, reverse=True)\nprint([p.n for p in top])',
      expectedOutput: "['루나', '코코', '파이']",
      notes: [
        { line: 4, text: '각 펫 객체의 lv 속성을 기준으로 내림차순 정렬해요.' },
      ],
    },
    practice: {
      instruction:
        'pets 리스트에서 레벨(lv)이 가장 높은 1등 펫의 이름("용용이")을 max()와 lambda로 출력해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name, lv): self.name = name; self.lv = lv\n\npets = [Pet("초코", 5), Pet("용용이", 12), Pet("나비", 8)]\nbest = max(pets, key=lambda p: ____)\nprint(best.name)',
      missions: [
        { id: 'm1', label: 'lambda p: p.lv 기준으로 최강 펫 찾기' },
        { id: 'm2', label: '용용이 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'lambda\\s+p\\s*:\\s*p\\.lv',
          message: 'lambda p: p.lv 로 레벨을 비교 기준으로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '용용이',
          trim: true,
        },
      ],
      hints: [
        '각 펫 객체 p의 레벨 속성은 p.lv예요.',
        '5번째 줄 빈칸에 p.lv를 넣어 주세요.',
        '실행해서 용용이가 나오는지 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name, lv): self.name = name; self.lv = lv\n\npets = [Pet("초코", 5), Pet("용용이", 12), Pet("나비", 8)]\nbest = max(pets, key=lambda p: p.lv)\nprint(best.name)',
    },
  },
  {
    id: 'd321',
    day: 321,
    chapter: 11,
    week: 46,
    type: 'review',
    title: '챕터 11 총복습: 용돈 저금통 BankAccount',
    goal: '입금(deposit), 안전한 출금(withdraw), __str__을 갖춘 BankAccount 클래스를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '펫 목장(챕터 11)에서 배운 클래스 설계와 안전한 메서드 검증을 총복습해요! 입금과 잔액 부족 방어 출금, 그리고 예쁜 출력(`__str__`)까지 갖춘 **용돈 저금통 클래스**를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🐷',
          body: '돈을 넣고 뺄 때마다 잔액을 정확히 지켜 주는 나만의 디지털 돼지 저금통이에요!',
        },
        {
          kind: 'tip',
          body: 'withdraw에서 0 이하 금액이나 잔액 초과 금액은 False로 막아 주면 안전해요.',
        },
      ],
    },
    example: {
      code: 'class Bank:\n    def __init__(self, owner, bal=0): self.owner = owner; self.bal = bal\n    def deposit(self, m): self.bal += m\n    def __str__(self): return f"{self.owner}: {self.bal:,}원"\nb = Bank("파이", 1000); b.deposit(500); print(b)',
      expectedOutput: '파이: 1,500원',
      notes: [
        { line: 4, text: '천 단위 쉼표까지 깔끔하게 출력해요.' },
      ],
    },
    practice: {
      instruction:
        'deposit(m)과 잔액 이내만 출금하는 withdraw(m) 메서드를 완성해 "파이: 7,000원"을 출력해 보세요.',
      starterCode:
        'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n    def withdraw(self, amount):\n        if amount <= ____:\n            self.balance -= amount\n    def __str__(self):\n        return f"{self.owner}: {self.balance:,}원"\n\nacc = BankAccount("파이", 5000)\nacc.deposit(4000)\nacc.withdraw(2000)\nacc.withdraw(99999)\nprint(acc)',
      missions: [
        { id: 'm1', label: 'self.balance 이내만 출금하도록 조건 완성하기' },
        { id: 'm2', label: '파이: 7,000원 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = BankAccount("a", 1000); t.withdraw(5000); assert t.balance == 1000; t.withdraw(400); assert t.balance == 600',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이: 7,000원',
          trim: true,
        },
      ],
      hints: [
        '출금하려는 금액이 현재 잔액(self.balance) 이하여야 해요.',
        '8번째 줄 빈칸에 self.balance를 넣어 주세요.',
        '실행해서 파이: 7,000원이 나오는지 확인해요!',
      ],
      solution:
        'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n    def withdraw(self, amount):\n        if amount <= self.balance:\n            self.balance -= amount\n    def __str__(self):\n        return f"{self.owner}: {self.balance:,}원"\n\nacc = BankAccount("파이", 5000)\nacc.deposit(4000)\nacc.withdraw(2000)\nacc.withdraw(99999)\nprint(acc)',
    },
  },
  {
    id: 'd322',
    day: 322,
    chapter: 11,
    week: 46,
    type: 'project',
    title: '챕터 11 보스: 나만의 파이 펫 목장 시뮬레이터',
    goal: '상속, 객체 리스트, 상태 메서드, 정렬, assert 검사를 모두 결합한 펫 목장 시뮬레이터를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '펫 목장의 **챕터 11 보스 프로젝트**예요! 여러 종족의 펫을 목장에 등록해 훈련시키고, 최고 레벨 에이스 펫을 발표하는 **파이 펫 목장 시뮬레이터**를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🐾',
          body: '내가 만든 클래스 설계도로 살아 움직이는 작은 펫 목장 세계를 운영하는 보스 작품이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 목장 이름, 내 파트너 펫 이름, 훈련 횟수 중 한 곳만 바꿔 실행해도 보스 클리어 + 챕터 11 배지를 받아요!',
        },
      ],
    },
    example: {
      code: 'ranch_name = "별빛 목장"\npartner_name = "루비"\ntrain_times = 3\n\nclass Pet:\n    def __init__(self, name, kind, lv=1):\n        self.name = name\n        self.kind = kind\n        self.lv = lv\n    def train(self, times=1):\n        self.lv += times\n    def __str__(self):\n        return f"{self.name}({self.kind}) Lv.{self.lv}"\n\nclass Ranch:\n    def __init__(self, title):\n        self.title = title\n        self.pets = []\n    def adopt(self, pet):\n        self.pets.append(pet)\n    def ace(self):\n        return max(self.pets, key=lambda p: p.lv)\n\nmy_ranch = Ranch(ranch_name)\np1 = Pet("초코", "강아지", 4)\np2 = Pet(partner_name, "별빛용", 3)\np2.train(train_times)\nmy_ranch.adopt(p1)\nmy_ranch.adopt(p2)\nprint(f"🏡 [{my_ranch.title}] 전체 {len(my_ranch.pets)}마리")\nfor p in my_ranch.pets:\n    print("  🐾", p)\nprint(f"👑 목장 에이스: {my_ranch.ace()}")',
      expectedOutput:
        '🏡 [별빛 목장] 전체 2마리\n  🐾 초코(강아지) Lv.4\n  🐾 루비(별빛용) Lv.6\n👑 목장 에이스: 루비(별빛용) Lv.6',
      notes: [
        { line: 15, text: 'Ranch 클래스가 여러 Pet 객체를 품고 에이스를 찾아 줘요.' },
      ],
    },
    practice: {
      instruction:
        '목장 이름, 파트너 펫 이름, 훈련 횟수를 바꿔 나만의 파이 펫 목장 시뮬레이터를 완성해 보세요!',
      starterCode:
        'ranch_name = "별빛 목장"\npartner_name = "루비"\ntrain_times = 3\n\nclass Pet:\n    def __init__(self, name, kind, lv=1):\n        self.name = name\n        self.kind = kind\n        self.lv = lv\n    def train(self, times=1):\n        self.lv += times\n    def __str__(self):\n        return f"{self.name}({self.kind}) Lv.{self.lv}"\n\nclass Ranch:\n    def __init__(self, title):\n        self.title = title\n        self.pets = []\n    def adopt(self, pet):\n        self.pets.append(pet)\n    def ace(self):\n        return max(self.pets, key=lambda p: p.lv)\n\nmy_ranch = Ranch(ranch_name)\np1 = Pet("초코", "강아지", 4)\np2 = Pet(partner_name, "별빛용", 3)\np2.train(train_times)\nmy_ranch.adopt(p1)\nmy_ranch.adopt(p2)\nprint(f"🏡 [{my_ranch.title}] 전체 {len(my_ranch.pets)}마리")\nfor p in my_ranch.pets:\n    print("  🐾", p)\nprint(f"👑 목장 에이스: {my_ranch.ace()}")',
      missions: [
        { id: 'm1', label: '펫 목장 시뮬레이터 오류 없이 실행하기' },
        { id: 'm2', label: '목장 이름·파트너 이름·훈련 횟수 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 ranch_name을 나만의 목장 이름으로 바꿔 보세요.',
        '3번째 줄 train_times를 5로 올리면 파트너 펫이 Lv.8이 돼요!',
        '한 곳 이상 바꾸고 실행하면 챕터 11 보스 클리어예요!',
      ],
      solution:
        'ranch_name = "무지개 펫 농장"\npartner_name = "드라코"\ntrain_times = 5\n\nclass Pet:\n    def __init__(self, name, kind, lv=1):\n        self.name = name\n        self.kind = kind\n        self.lv = lv\n    def train(self, times=1):\n        self.lv += times\n    def __str__(self):\n        return f"{self.name}({self.kind}) Lv.{self.lv}"\n\nclass Ranch:\n    def __init__(self, title):\n        self.title = title\n        self.pets = []\n    def adopt(self, pet):\n        self.pets.append(pet)\n    def ace(self):\n        return max(self.pets, key=lambda p: p.lv)\n\nmy_ranch = Ranch(ranch_name)\np1 = Pet("초코", "강아지", 4)\np2 = Pet(partner_name, "별빛용", 3)\np2.train(train_times)\nmy_ranch.adopt(p1)\nmy_ranch.adopt(p2)\nprint(f"🏡 [{my_ranch.title}] 전체 {len(my_ranch.pets)}마리")\nfor p in my_ranch.pets:\n    print("  🐾", p)\nprint(f"👑 목장 에이스: {my_ranch.ace()}")',
    },
    project: {
      level: 'create',
      isBoss: true,
      baseCode:
        'ranch_name = "별빛 목장"\npartner_name = "루비"\ntrain_times = 3\n\nclass Pet:\n    def __init__(self, name, kind, lv=1):\n        self.name = name\n        self.kind = kind\n        self.lv = lv\n    def train(self, times=1):\n        self.lv += times\n    def __str__(self):\n        return f"{self.name}({self.kind}) Lv.{self.lv}"\n\nclass Ranch:\n    def __init__(self, title):\n        self.title = title\n        self.pets = []\n    def adopt(self, pet):\n        self.pets.append(pet)\n    def ace(self):\n        return max(self.pets, key=lambda p: p.lv)\n\nmy_ranch = Ranch(ranch_name)\np1 = Pet("초코", "강아지", 4)\np2 = Pet(partner_name, "별빛용", 3)\np2.train(train_times)\nmy_ranch.adopt(p1)\nmy_ranch.adopt(p2)\nprint(f"🏡 [{my_ranch.title}] 전체 {len(my_ranch.pets)}마리")\nfor p in my_ranch.pets:\n    print("  🐾", p)\nprint(f"👑 목장 에이스: {my_ranch.ace()}")',
      remixSlots: [
        {
          line: 1,
          label: '목장 이름',
          options: ['무지개 펫 농장', '구름 숲 목장', '파이 랜드'],
        },
        {
          line: 2,
          label: '파트너 펫 이름',
          options: ['드라코', '별콩이', '하늘이'],
        },
        {
          line: 3,
          label: '훈련 횟수',
          options: ['1', '5', '8'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '파이 펫 목장 시뮬레이터',
      },
    },
    reward: {
      badgeId: 'chapter-11',
      chestTier: 'chapter',
    },
  },
];
