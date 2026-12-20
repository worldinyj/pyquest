import type { Lesson } from '@/lib/schema';

export const week44Lessons: Lesson[] = [
  {
    id: 'd302',
    day: 302,
    chapter: 11,
    week: 44,
    type: 'learn',
    title: '객체를 예쁘게 출력하기: __str__',
    goal: '__str__(self) 특수 메서드를 정의해 print(객체)만으로 예쁜 소개 문장을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스 안에 `def __str__(self):`를 만들어 문자열을 돌려주면 `print(객체)`만 써도 깔끔한 이름표처럼 출력돼요! 이상한 주소 글자 대신 읽기 좋은 설명을 보여 줄 때 꼭 쓴답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏷️',
          body: '객체가 "나를 출력할 때는 이 명함을 보여 줘!"라고 미리 준비해 둔 공식 명함이에요!',
        },
        {
          kind: 'tip',
          body: '__str__ 메서드는 반드시 문자열(str)을 return해야 해요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, name, lv): self.name = name; self.lv = lv\n    def __str__(self): return f"[{self.name} Lv.{self.lv}]"\nprint(Pet("파이", 5))',
      expectedOutput: '[파이 Lv.5]',
      notes: [
        { line: 3, text: 'print(객체)가 자동으로 __str__을 불러 문자열을 얻어요.' },
      ],
    },
    practice: {
      instruction:
        'print(Book("파이썬", 120))을 실행했을 때 "파이썬 (120쪽)"이 출력되도록 __str__ 메서드를 완성해 보세요.',
      starterCode:
        'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def ____(self):\n        return f"{self.title} ({self.pages}쪽)"\n\nprint(Book("파이썬", 120))',
      missions: [
        { id: 'm1', label: '__str__ 메서드 이름 완성하기' },
        { id: 'm2', label: '파이썬 (120쪽) 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert str(Book("동화", 80)) == "동화 (80쪽)"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이썬 (120쪽)',
          trim: true,
        },
      ],
      hints: [
        '문자열 표현을 담당하는 특수 메서드 이름은 __str__이에요.',
        '5번째 줄 빈칸에 __str__을 넣어 주세요.',
        '실행해서 파이썬 (120쪽)이 나오는지 확인해요!',
      ],
      solution:
        'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __str__(self):\n        return f"{self.title} ({self.pages}쪽)"\n\nprint(Book("파이썬", 120))',
    },
  },
  {
    id: 'd303',
    day: 303,
    chapter: 11,
    week: 44,
    type: 'learn',
    title: '기본값이 있는 생성자',
    goal: '__init__ 매개변수에 기본값(lv=1, hp=100)을 지정해 생략해도 안전하게 객체를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '함수처럼 `__init__(self, name, lv=1)`에도 기본값을 줄 수 있어요! 새로 태어난 펫은 레벨을 안 써도 자동으로 `Lv.1`로 시작하고, 필요할 때만 특별한 레벨을 넘겨줄 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎮',
          body: '새 캐릭터를 만들면 기본 체력 100·레벨 1로 시작하고, 보스만 체력 500을 따로 적어 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'Monster("슬라임")은 기본값 사용, Monster("드래곤", 500)은 직접 지정할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'class Unit:\n    def __init__(self, name, hp=100):\n        self.name = name; self.hp = hp\nu1, u2 = Unit("초보"), Unit("보스", 300)\nprint(u1.hp, u2.hp)',
      expectedOutput: '100 300',
      notes: [
        { line: 4, text: 'hp를 생략한 u1은 기본값 100을 받아요.' },
      ],
    },
    practice: {
      instruction:
        '기본 레벨이 1인 Pet(name, lv=1) 클래스를 완성해 Pet("파이")와 Pet("용용이", 10)의 레벨을 출력해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name, ____):\n        self.name = name\n        self.lv = lv\n\na = Pet("파이")\nb = Pet("용용이", 10)\nprint(a.lv, b.lv)',
      missions: [
        { id: 'm1', label: '기본값 매개변수 lv=1 설정하기' },
        { id: 'm2', label: '1 10 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert Pet("x").lv == 1 and Pet("y", 7).lv == 7',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1 10',
          trim: true,
        },
      ],
      hints: [
        '매개변수 lv의 기본값을 1로 정하려면 lv=1이에요.',
        '2번째 줄 빈칸에 lv=1을 넣어 주세요.',
        '실행해서 1 10이 나오는지 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name, lv=1):\n        self.name = name\n        self.lv = lv\n\na = Pet("파이")\nb = Pet("용용이", 10)\nprint(a.lv, b.lv)',
    },
  },
  {
    id: 'd304',
    day: 304,
    chapter: 11,
    week: 44,
    type: 'learn',
    title: '객체들을 리스트에 모아 관리하기',
    goal: '여러 개의 펫 객체를 리스트에 담아 반복문으로 한꺼번에 출력하고 합계를 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '객체도 숫자나 문자열처럼 리스트 `[Pet("파이"), Pet("별이")]` 안에 쏙 담을 수 있어요! `for p in ranch:` 반복문을 돌리면 목장의 모든 펫을 한꺼번에 돌보거나 레벨 합계를 구할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🏡',
          body: '펫 여러 마리를 목장 울타리(리스트) 안에 모아 두고 한 번에 간식을 나눠 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'sum(p.lv for p in ranch)처럼 쓰면 목장 전체 펫의 레벨 합계도 한 줄에 구해요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, n, lv): self.n = n; self.lv = lv\nranch = [Pet("파이", 3), Pet("별이", 5)]\nprint(sum(p.lv for p in ranch))',
      expectedOutput: '8',
      notes: [
        { line: 4, text: '리스트 안의 각 펫 객체에서 lv를 꺼내 더해요.' },
      ],
    },
    practice: {
      instruction:
        'ranch 리스트의 모든 펫 이름을 순서대로 뽑은 리스트 ["초코", "보리", "루나"]를 출력해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name): self.name = name\n\nranch = [Pet("초코"), Pet("보리"), Pet("루나")]\nnames = [____ for p in ranch]\nprint(names)',
      missions: [
        { id: 'm1', label: 'p.name으로 객체 이름 추출하기' },
        { id: 'm2', label: "['초코', '보리', '루나'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'p\\.name',
          message: '각 펫 객체 p에서 p.name을 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['초코', '보리', '루나']",
          trim: true,
        },
      ],
      hints: [
        '각 펫 객체 p의 이름 속성은 p.name이에요.',
        '5번째 줄 빈칸에 p.name을 넣어 주세요.',
        '실행해서 세 펫 이름 리스트를 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name): self.name = name\n\nranch = [Pet("초코"), Pet("보리"), Pet("루나")]\nnames = [p.name for p in ranch]\nprint(names)',
    },
  },
  {
    id: 'd305',
    day: 305,
    chapter: 11,
    week: 44,
    type: 'learn',
    title: '객체끼리 상호작용하기: 공격과 치유',
    goal: '한 객체의 메서드에 다른 객체를 매개변수로 넘겨 서로의 상태를 바꿀 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '메서드의 매개변수로 **다른 객체**를 넘기면 객체끼리 대화하거나 싸울 수 있어요! `hero.attack(monster)`를 부르면 영웅의 공격력만큼 몬스터의 체력이 줄어든답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⚔️',
          body: '영웅 카드가 몬스터 카드를 콕 가리키며 "내 공격력만큼 체력을 깎아!"라고 상호작용하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'def attack(self, target): 안에서 target.hp -= self.atk 처럼 상대 속성을 바꿔요.',
        },
      ],
    },
    example: {
      code: 'class Unit:\n    def __init__(self, hp, atk): self.hp = hp; self.atk = atk\n    def hit(self, other): other.hp = max(0, other.hp - self.atk)\nh, m = Unit(50, 15), Unit(40, 5)\nh.hit(m); print(m.hp)',
      expectedOutput: '25',
      notes: [
        { line: 5, text: 'h가 m을 공격해 m의 체력이 40에서 25로 줄었어요.' },
      ],
    },
    practice: {
      instruction:
        '힐러 객체가 다른 동료 객체 target의 hp를 20 올려 주는 heal(self, target) 메서드를 완성해 보세요.',
      starterCode:
        'class Hero:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n    def heal(self, target):\n        ____.hp += 20\n\ndoc = Hero("루나", 80)\nknight = Hero("파이", 50)\ndoc.heal(knight)\nprint(knight.hp)',
      missions: [
        { id: 'm1', label: 'target.hp += 20으로 동료 치유하기' },
        { id: 'm2', label: '70 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'a, b = Hero("a", 50), Hero("b", 30); a.heal(b); assert b.hp == 50',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '70',
          trim: true,
        },
      ],
      hints: [
        '치유를 받는 동료 객체 매개변수 이름은 target이에요.',
        '6번째 줄 빈칸에 target을 넣어 주세요.',
        '실행해서 파이 체력이 70이 되는지 확인해요!',
      ],
      solution:
        'class Hero:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n    def heal(self, target):\n        target.hp += 20\n\ndoc = Hero("루나", 80)\nknight = Hero("파이", 50)\ndoc.heal(knight)\nprint(knight.hp)',
    },
  },
  {
    id: 'd306',
    day: 306,
    chapter: 11,
    week: 44,
    type: 'learn',
    title: '능력 물려받기: 클래스 상속 맛보기',
    goal: 'class Dog(Pet): 문법으로 부모 클래스의 속성과 메서드를 물려받고 새 메서드를 추가할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`class Dog(Pet):`처럼 괄호 안에 부모 클래스를 적으면 부모의 `__init__`과 메서드를 그대로 물려받는 **상속**이 돼요! 공통 기능은 `Pet`에 한 번만 쓰고, 강아지만의 `bark()`를 덧붙이면 깔끔하답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🌳',
          body: '동물(Pet)의 기본 능력을 그대로 물려받은 뒤 강아지(Dog)는 멍멍, 고양이(Cat)는 야옹 특기를 추가하는 거예요!',
        },
        {
          kind: 'tip',
          body: '상속을 쓰면 같은 코드를 여러 클래스에 복사해 붙이지 않아도 돼요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, name): self.name = name\nclass Dog(Pet):\n    def speak(self): return f"{self.name}: 멍멍!"\nprint(Dog("보리").speak())',
      expectedOutput: '보리: 멍멍!',
      notes: [
        { line: 3, text: 'Dog가 Pet의 __init__을 자동으로 물려받았어요.' },
      ],
    },
    practice: {
      instruction:
        'Pet 클래스를 상속받는 Cat 클래스를 완성해 Cat("나비").speak()가 "나비: 야옹!"을 출력하게 해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name):\n        self.name = name\n\nclass Cat(____):\n    def speak(self):\n        return f"{self.name}: 야옹!"\n\nprint(Cat("나비").speak())',
      missions: [
        { id: 'm1', label: 'class Cat(Pet): 상속 선언하기' },
        { id: 'm2', label: '나비: 야옹! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert issubclass(Cat, Pet) and Cat("코코").speak() == "코코: 야옹!"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '나비: 야옹!',
          trim: true,
        },
      ],
      hints: [
        '물려받을 부모 클래스 이름은 Pet이에요.',
        '5번째 줄 빈칸에 Pet을 넣어 주세요.',
        '실행해서 나비: 야옹!이 나오는지 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name):\n        self.name = name\n\nclass Cat(Pet):\n    def speak(self):\n        return f"{self.name}: 야옹!"\n\nprint(Cat("나비").speak())',
    },
  },
  {
    id: 'd307',
    day: 307,
    chapter: 11,
    week: 44,
    type: 'review',
    title: '44주차 복습: 목장 친구들 합창하기',
    goal: '상속받은 여러 동물 객체를 하나의 리스트에 담아 같은 speak() 메서드로 다형성 있게 호출할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '44주차에 배운 객체 리스트와 상속을 함께 복습해요! `Dog`와 `Cat`을 같은 리스트에 담고 `for a in pets: print(a.speak())`를 부르면 각자 자기 목소리로 합창한답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎵',
          body: '지휘자가 "노래해(speak)!"라고 한 번 신호하면 강아지는 멍멍, 고양이는 야옹 각자 멋지게 노래하는 거예요!',
        },
        {
          kind: 'tip',
          body: '같은 메서드 이름(speak)으로 서로 다르게 동작하는 멋진 성질을 다형성이라고 불러요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, n): self.n = n\nclass Dog(Pet): speak = lambda self: f"{self.n} 멍!"\nclass Cat(Pet): speak = lambda self: f"{self.n} 야옹!"\nprint([p.speak() for p in [Dog("초코"), Cat("나비")]])',
      expectedOutput: "['초코 멍!', '나비 야옹!']",
      notes: [
        { line: 5, text: '둘 다 같은 speak()를 불러도 각자 다르게 답해요.' },
      ],
    },
    practice: {
      instruction:
        'Pet을 상속받은 Bird 클래스의 speak()를 완성해 "초코: 멍멍!"과 "파랑새: 짹짹!"을 차례대로 출력해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name): self.name = name\nclass Dog(Pet):\n    def speak(self): return f"{self.name}: 멍멍!"\nclass Bird(Pet):\n    def speak(self): return f"{self.name}: ____"\n\nfor p in [Dog("초코"), Bird("파랑새")]:\n    print(p.speak())',
      missions: [
        { id: 'm1', label: 'Bird.speak()에서 짹짹! 반환하기' },
        { id: 'm2', label: '초코: 멍멍!과 파랑새: 짹짹! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert Bird("참새").speak() == "참새: 짹짹!"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '초코: 멍멍!\n파랑새: 짹짹!',
          trim: true,
        },
      ],
      hints: [
        '파랑새가 내야 할 소리는 짹짹!이에요.',
        '6번째 줄 빈칸에 짹짹!을 넣어 주세요.',
        '실행해서 두 동물의 인사를 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name): self.name = name\nclass Dog(Pet):\n    def speak(self): return f"{self.name}: 멍멍!"\nclass Bird(Pet):\n    def speak(self): return f"{self.name}: 짹짹!"\n\nfor p in [Dog("초코"), Bird("파랑새")]:\n    print(p.speak())',
    },
  },
  {
    id: 'd308',
    day: 308,
    chapter: 11,
    week: 44,
    type: 'project',
    title: '놀이: 펫 목장 도감 매니저',
    goal: '상속과 __str__, 객체 리스트를 조합해 나만의 펫 목장 도감을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '44주차 놀이 데이예요! 강아지·고양이·아기용 클래스를 `Pet`에서 상속받아 목장 도감으로 한꺼번에 소개하는 **펫 목장 도감 매니저**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📖',
          body: '내 목장에 사는 동물 친구들을 한 줄씩 멋진 프로필과 울음소리로 소개하는 동물 도감이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 새 펫 이름이나 레벨 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'new_name = "루비"\nnew_lv = 5\n\nclass Pet:\n    def __init__(self, name, lv=1):\n        self.name = name\n        self.lv = lv\n    def __str__(self):\n        return f"{self.name} (Lv.{self.lv}) - {self.sound()}"\n\nclass Dog(Pet):\n    def sound(self): return "멍멍!"\nclass Dragon(Pet):\n    def sound(self): return "크앙🔥"\n\nranch = [Dog("초코", 3), Dragon(new_name, new_lv)]\nprint("🐾 파이 펫 목장 도감")\nfor p in ranch:\n    print(" ", p)',
      expectedOutput:
        '🐾 파이 펫 목장 도감\n  초코 (Lv.3) - 멍멍!\n  루비 (Lv.5) - 크앙🔥',
      notes: [
        { line: 8, text: '부모의 __str__이 자식의 sound()를 불러 깔끔하게 출력해요.' },
      ],
    },
    practice: {
      instruction:
        '아기용 펫의 이름과 레벨을 바꿔 나만의 펫 목장 도감을 완성해 보세요.',
      starterCode:
        'new_name = "루비"\nnew_lv = 5\n\nclass Pet:\n    def __init__(self, name, lv=1):\n        self.name = name\n        self.lv = lv\n    def __str__(self):\n        return f"{self.name} (Lv.{self.lv}) - {self.sound()}"\n\nclass Dog(Pet):\n    def sound(self): return "멍멍!"\nclass Dragon(Pet):\n    def sound(self): return "크앙🔥"\n\nranch = [Dog("초코", 3), Dragon(new_name, new_lv)]\nprint("🐾 파이 펫 목장 도감")\nfor p in ranch:\n    print(" ", p)',
      missions: [
        { id: 'm1', label: '펫 목장 도감 오류 없이 실행하기' },
        { id: 'm2', label: '아기용 이름이나 레벨을 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 new_name을 멋진 용 이름으로 바꿔 보세요.',
        '2번째 줄 new_lv를 9나 12로 올려 보아도 좋아요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'new_name = "드라코"\nnew_lv = 9\n\nclass Pet:\n    def __init__(self, name, lv=1):\n        self.name = name\n        self.lv = lv\n    def __str__(self):\n        return f"{self.name} (Lv.{self.lv}) - {self.sound()}"\n\nclass Dog(Pet):\n    def sound(self): return "멍멍!"\nclass Dragon(Pet):\n    def sound(self): return "크앙🔥"\n\nranch = [Dog("초코", 3), Dragon(new_name, new_lv)]\nprint("🐾 파이 펫 목장 도감")\nfor p in ranch:\n    print(" ", p)',
    },
    project: {
      level: 'remix',
      baseCode:
        'new_name = "루비"\nnew_lv = 5\n\nclass Pet:\n    def __init__(self, name, lv=1):\n        self.name = name\n        self.lv = lv\n    def __str__(self):\n        return f"{self.name} (Lv.{self.lv}) - {self.sound()}"\n\nclass Dog(Pet):\n    def sound(self): return "멍멍!"\nclass Dragon(Pet):\n    def sound(self): return "크앙🔥"\n\nranch = [Dog("초코", 3), Dragon(new_name, new_lv)]\nprint("🐾 파이 펫 목장 도감")\nfor p in ranch:\n    print(" ", p)',
      remixSlots: [
        {
          line: 1,
          label: '아기용 이름',
          options: ['드라코', '파이용', '별빛용'],
        },
        {
          line: 2,
          label: '아기용 레벨',
          options: ['3', '9', '12'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '펫 목장 도감 매니저',
      },
    },
  },
];
