import type { Lesson } from '@/lib/schema';

export const week43Lessons: Lesson[] = [
  {
    id: 'd295',
    day: 295,
    chapter: 11,
    week: 43,
    type: 'learn',
    title: '설계도 만들기: class와 객체 첫걸음',
    goal: 'class 키워드로 설계도를 만들고 괄호()를 붙여 객체(인스턴스)를 생성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '**클래스(`class`)**는 붕어빵 틀 같은 설계도이고, 그 틀로 찍어 낸 진짜 결과물을 **객체(인스턴스)**라고 해요! 클래스 이름은 관례상 `Pet`, `Hero`처럼 첫 글자를 대문자로 적는답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🐾',
          body: '강아지 인형 설계도(class Pet) 하나로 뽀삐, 초코, 파이 인형(객체)을 얼마든지 만들어 내는 거예요!',
        },
        {
          kind: 'tip',
          body: '클래스 안에 미리 넣은 변수(kind = "강아지")는 객체.kind로 바로 꺼내 볼 수 있어요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    kind = "강아지"\n\nmy_pet = Pet()\nprint(my_pet.kind)',
      expectedOutput: '강아지',
      notes: [
        { line: 1, text: 'Pet이라는 이름의 설계도를 만들어요.' },
        { line: 4, text: 'Pet()으로 실제 펫 객체 1마리를 찍어 내요.' },
      ],
    },
    practice: {
      instruction:
        'kind = "고양이"를 가진 Cat 클래스를 만들고, 객체 kitty를 생성해 kitty.kind를 출력해 보세요.',
      starterCode: 'class Cat:\n    kind = "고양이"\n\nkitty = ____()\nprint(kitty.kind)',
      missions: [
        { id: 'm1', label: 'Cat()으로 kitty 객체 생성하기' },
        { id: 'm2', label: '고양이 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert isinstance(kitty, Cat) and kitty.kind == "고양이"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '고양이',
          trim: true,
        },
      ],
      hints: [
        '클래스 이름 뒤에 괄호 ()를 붙이면 객체가 태어나요.',
        '4번째 줄 빈칸에 Cat을 넣어 주세요.',
        '실행해서 고양이가 나오는지 확인해요!',
      ],
      solution: 'class Cat:\n    kind = "고양이"\n\nkitty = Cat()\nprint(kitty.kind)',
    },
  },
  {
    id: 'd296',
    day: 296,
    chapter: 11,
    week: 43,
    type: 'learn',
    title: '태어날 때 이름 붙이기: __init__ 생성자',
    goal: '__init__(self, name) 생성자로 객체마다 서로 다른 이름과 나이를 저장할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`def __init__(self, name):`은 객체가 태어나는 순간 자동으로 실행되는 **생성자**예요! `self`는 "나 자신"을 뜻하므로 `self`에 이름표를 붙여 객체마다 고유한 정보를 저장한답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🪪',
          body: '아기 펫이 태어나자마자 목걸이에 내 이름과 나이를 새겨 주는 출생 신고서예요!',
        },
        {
          kind: 'tip',
          body: '호출할 때 Pet("파이", 2)처럼 self는 빼고 나머지 값만 넘기면 파이썬이 self를 자동 연결해요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, name, age):\n        self.name = name; self.age = age\np = Pet("초코", 3)\nprint(p.name, p.age)',
      expectedOutput: '초코 3',
      notes: [
        { line: 2, text: '밑줄 두 개씩(__init__) 써야 생성자로 인식돼요.' },
      ],
    },
    practice: {
      instruction:
        'name과 power를 저장하는 Hero 클래스를 완성해 Hero("파이", 50)의 이름과 힘을 출력해 보세요.',
      starterCode:
        'class Hero:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = ____\n\nh = Hero("파이", 50)\nprint(h.name, h.power)',
      missions: [
        { id: 'm1', label: 'self.power = power 저장하기' },
        { id: 'm2', label: '파이 50 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = Hero("별이", 80); assert t.name == "별이" and t.power == 80',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이 50',
          trim: true,
        },
      ],
      hints: [
        '전달받은 힘 매개변수 이름은 power예요.',
        '4번째 줄 빈칸에 power를 넣어 주세요.',
        '실행해서 파이 50이 나오는지 확인해요!',
      ],
      solution:
        'class Hero:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = power\n\nh = Hero("파이", 50)\nprint(h.name, h.power)',
    },
  },
  {
    id: 'd297',
    day: 297,
    chapter: 11,
    week: 43,
    type: 'learn',
    title: '펫에게 행동 가르치기: 메서드',
    goal: '클래스 안에 함수를 정의(메서드)해 객체가 스스로 인사하거나 소리를 내게 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스 안에 들어 있는 함수를 **메서드**라고 해요! 메서드의 첫 번째 매개변수는 항상 `self`이며, 그 안에서 자기 이름이나 속성을 꺼내 멋진 행동을 실행한답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🐶',
          body: '강아지 객체에게 "손!", "짖어!" 같은 개인기를 가르쳐 두고 이름으로 부르는 거예요!',
        },
        {
          kind: 'tip',
          body: 'p.hello()처럼 점(.)을 찍어 부르면 p 자신이 자동으로 self에 들어가요.',
        },
      ],
    },
    example: {
      code: 'class Dog:\n    def __init__(self, name): self.name = name\n    def bark(self): return f"{self.name}: 멍멍!"\nd = Dog("초코")\nprint(d.bark())',
      expectedOutput: '초코: 멍멍!',
      notes: [
        { line: 3, text: 'self.name을 꺼내 자기 이름으로 짖어요.' },
      ],
    },
    practice: {
      instruction:
        '"{self.name} 로봇 출동!"을 돌려주는 launch(self) 메서드를 완성해 보세요.',
      starterCode:
        'class Robot:\n    def __init__(self, name):\n        self.name = name\n    def launch(____):\n        return f"{self.name} 로봇 출동!"\n\nr = Robot("아톰")\nprint(r.launch())',
      missions: [
        { id: 'm1', label: '메서드 매개변수 self 작성하기' },
        { id: 'm2', label: '아톰 로봇 출동! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert Robot("파이").launch() == "파이 로봇 출동!"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '아톰 로봇 출동!',
          trim: true,
        },
      ],
      hints: [
        '클래스 메서드의 첫 번째 매개변수는 항상 self예요.',
        '4번째 줄 빈칸에 self를 넣어 주세요.',
        '실행해서 아톰 로봇 출동!을 확인해요.',
      ],
      solution:
        'class Robot:\n    def __init__(self, name):\n        self.name = name\n    def launch(self):\n        return f"{self.name} 로봇 출동!"\n\nr = Robot("아톰")\nprint(r.launch())',
    },
  },
  {
    id: 'd298',
    day: 298,
    chapter: 11,
    week: 43,
    type: 'learn',
    title: '펫의 상태 바꾸기: 먹이 주기와 레벨업',
    goal: '메서드 안에서 self 속성을 변경해 펫의 행복도나 에너지를 올릴 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '메서드는 출력만 하는 게 아니라 객체 내부의 값(`energy`, `happy`)을 바꿀 수도 있어요! `feed()`를 부를 때마다 에너지가 올라가는 살아 움직이는 펫을 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🍖',
          body: '펫에게 간식을 줄 때마다 하트 게이지가 쑥쑥 차오르는 다마고치 버튼이에요!',
        },
        {
          kind: 'tip',
          body: '메서드 안에서 값을 바꿀 때는 꼭 self.energy += 10 처럼 self.을 붙여야 해요.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, name): self.name = name; self.energy = 50\n    def feed(self, food): self.energy += food\np = Pet("파이"); p.feed(20)\nprint(p.name, p.energy)',
      expectedOutput: '파이 70',
      notes: [
        { line: 3, text: 'feed 메서드가 객체의 energy 속성을 직접 올려 줘요.' },
      ],
    },
    practice: {
      instruction:
        'play(self) 메서드를 부를 때마다 self.happy가 15씩 오르는 Pet 클래스를 완성해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name):\n        self.name = name\n        self.happy = 40\n    def play(self):\n        self.happy += ____\n\np = Pet("코코")\np.play()\np.play()\nprint(p.happy)',
      missions: [
        { id: 'm1', label: 'play()에서 self.happy 15 올리기' },
        { id: 'm2', label: '70 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = Pet("별"); t.play(); assert t.happy == 55',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '70',
          trim: true,
        },
      ],
      hints: [
        '놀아 줄 때마다 행복도가 15 올라가야 해요.',
        '6번째 줄 빈칸에 15를 넣어 주세요.',
        '실행해서 40 + 15 + 15 = 70이 나오는지 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name):\n        self.name = name\n        self.happy = 40\n    def play(self):\n        self.happy += 15\n\np = Pet("코코")\np.play()\np.play()\nprint(p.happy)',
    },
  },
  {
    id: 'd299',
    day: 299,
    chapter: 11,
    week: 43,
    type: 'learn',
    title: '설계도 하나로 여러 친구 만들기',
    goal: '같은 클래스로 2개 이상의 독립된 객체를 만들고 각각 상태를 다르게 관리할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스 하나로 `p1`, `p2` 두 객체를 만들면 각자 **독립된 기억 상자**를 가져요! 그래서 `p1`에게만 간식을 줘도 `p2`의 점수는 그대로 유지된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '👯',
          body: '똑같은 공책 두 권을 사서 내 공책에 그림을 그려도 친구 공책에는 그림이 안 생기는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: '객체마다 서로 다른 상태를 깔끔하게 관리할 수 있는 게 클래스의 가장 큰 힘이에요.',
        },
      ],
    },
    example: {
      code: 'class Counter:\n    def __init__(self): self.val = 0\n    def up(self): self.val += 1\na, b = Counter(), Counter()\na.up(); a.up(); b.up(); print(a.val, b.val)',
      expectedOutput: '2 1',
      notes: [
        { line: 5, text: 'a와 b는 서로 독립적이라 2와 1을 따로 기억해요.' },
      ],
    },
    practice: {
      instruction:
        'Player 클래스로 "파이"와 "별이" 두 객체를 만들고, 파이만 30점 올려 "30 0"을 출력해 보세요.',
      starterCode:
        'class Player:\n    def __init__(self, name):\n        self.name = name\n        self.score = 0\n    def add(self, pts):\n        self.score += pts\n\np1 = Player("파이")\np2 = Player("별이")\np1.____(30)\nprint(p1.score, p2.score)',
      missions: [
        { id: 'm1', label: 'p1.add(30)으로 파이 점수만 올리기' },
        { id: 'm2', label: '30 0 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'p1\\.add\\s*\\(\\s*30\\s*\\)',
          message: 'p1.add(30)으로 p1의 점수만 올려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '30 0',
          trim: true,
        },
      ],
      hints: [
        '점수를 올리는 메서드 이름은 add예요.',
        '10번째 줄 빈칸에 add를 넣어 주세요.',
        '실행해서 30 0이 나오는지 확인해요!',
      ],
      solution:
        'class Player:\n    def __init__(self, name):\n        self.name = name\n        self.score = 0\n    def add(self, pts):\n        self.score += pts\n\np1 = Player("파이")\np2 = Player("별이")\np1.add(30)\nprint(p1.score, p2.score)',
    },
  },
  {
    id: 'd300',
    day: 300,
    chapter: 11,
    week: 43,
    type: 'review',
    title: '43주차 복습: 레벨업하는 펫 클래스',
    goal: '__init__과 메서드를 조합해 경험치가 쌓이면 레벨이 오르는 Pet 클래스를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '43주차에 배운 클래스, `__init__`, 메서드, 상태 변경을 복습해요! `train()` 메서드를 부를 때마다 레벨이 1씩 오르는 펫 클래스를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⭐',
          body: '훈련 버튼을 누를 때마다 펫이 쑥쑥 성장해 레벨이 올라가는 육성 시뮬레이터예요!',
        },
        {
          kind: 'tip',
          body: 'Day 300 돌파 축하해요! 이제 파이썬의 객체지향 세계까지 들어왔답니다.',
        },
      ],
    },
    example: {
      code: 'class Pet:\n    def __init__(self, name): self.name = name; self.lv = 1\n    def train(self): self.lv += 1\np = Pet("루나"); p.train()\nprint(f"{p.name} Lv.{p.lv}")',
      expectedOutput: '루나 Lv.2',
      notes: [
        { line: 3, text: '훈련할 때마다 self.lv가 1 올라가요.' },
      ],
    },
    practice: {
      instruction:
        'level_up(self) 메서드를 호출할 때마다 self.lv가 1 오르고 현재 레벨을 돌려주는 Pet 클래스를 완성해 보세요.',
      starterCode:
        'class Pet:\n    def __init__(self, name):\n        self.name = name\n        self.lv = 1\n    def level_up(self):\n        self.lv += 1\n        return ____\n\np = Pet("별이")\np.level_up()\nprint(p.name, p.level_up())',
      missions: [
        { id: 'm1', label: 'level_up()에서 self.lv 반환하기' },
        { id: 'm2', label: '별이 3 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = Pet("a"); assert t.level_up() == 2 and t.level_up() == 3',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별이 3',
          trim: true,
        },
      ],
      hints: [
        '객체의 현재 레벨 속성은 self.lv예요.',
        '7번째 줄 빈칸에 self.lv를 넣어 주세요.',
        '실행해서 별이 3이 나오는지 확인해요!',
      ],
      solution:
        'class Pet:\n    def __init__(self, name):\n        self.name = name\n        self.lv = 1\n    def level_up(self):\n        self.lv += 1\n        return self.lv\n\np = Pet("별이")\np.level_up()\nprint(p.name, p.level_up())',
    },
  },
  {
    id: 'd301',
    day: 301,
    chapter: 11,
    week: 43,
    type: 'project',
    title: '놀이: 나만의 다마고치 펫 키우기',
    goal: 'Pet 클래스에 먹이 주기, 놀기, 잠자기 메서드를 만들어 하루 일과를 시뮬레이션할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '43주차 놀이 데이예요! 내가 지어 준 이름과 종족의 펫에게 밥을 주고 놀아 주고 재우며 상태를 확인하는 **다마고치 펫 키우기**를 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🐣',
          body: '주머니 속 미니 게임기처럼 펫을 돌보며 행복도와 에너지를 키우는 나만의 첫 클래스 작품이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 펫 이름이나 종류 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'pet_name = "몽실이"\npet_kind = "구름여우"\n\nclass Tamagotchi:\n    def __init__(self, name, kind):\n        self.name = name\n        self.kind = kind\n        self.energy = 50\n        self.happy = 60\n    def feed(self):\n        self.energy = min(100, self.energy + 30)\n    def play(self):\n        self.happy = min(100, self.happy + 25)\n        self.energy = max(0, self.energy - 10)\n\nmy_pet = Tamagotchi(pet_name, pet_kind)\nmy_pet.feed()\nmy_pet.play()\nprint(f"🐾 {my_pet.name} ({my_pet.kind})")\nprint(f"⚡ 에너지: {my_pet.energy} · 💖 행복도: {my_pet.happy}")',
      expectedOutput: '🐾 몽실이 (구름여우)\n⚡ 에너지: 70 · 💖 행복도: 85',
      notes: [
        { line: 4, text: '펫의 상태와 행동을 한 클래스 안에 깔끔하게 모았어요.' },
      ],
    },
    practice: {
      instruction:
        '펫 이름과 종류를 내 마음대로 바꿔 나만의 다마고치 펫을 키워 보세요.',
      starterCode:
        'pet_name = "몽실이"\npet_kind = "구름여우"\n\nclass Tamagotchi:\n    def __init__(self, name, kind):\n        self.name = name\n        self.kind = kind\n        self.energy = 50\n        self.happy = 60\n    def feed(self):\n        self.energy = min(100, self.energy + 30)\n    def play(self):\n        self.happy = min(100, self.happy + 25)\n        self.energy = max(0, self.energy - 10)\n\nmy_pet = Tamagotchi(pet_name, pet_kind)\nmy_pet.feed()\nmy_pet.play()\nprint(f"🐾 {my_pet.name} ({my_pet.kind})")\nprint(f"⚡ 에너지: {my_pet.energy} · 💖 행복도: {my_pet.happy}")',
      missions: [
        { id: 'm1', label: '다마고치 펫 코드 오류 없이 실행하기' },
        { id: 'm2', label: '펫 이름이나 종류를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 pet_name을 내가 짓고 싶은 펫 이름으로 바꿔 보세요.',
        '2번째 줄 pet_kind를 "별빛고양이"나 "아기용"으로 바꿔 보아도 좋아요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'pet_name = "별콩이"\npet_kind = "별빛고양이"\n\nclass Tamagotchi:\n    def __init__(self, name, kind):\n        self.name = name\n        self.kind = kind\n        self.energy = 50\n        self.happy = 60\n    def feed(self):\n        self.energy = min(100, self.energy + 30)\n    def play(self):\n        self.happy = min(100, self.happy + 25)\n        self.energy = max(0, self.energy - 10)\n\nmy_pet = Tamagotchi(pet_name, pet_kind)\nmy_pet.feed()\nmy_pet.play()\nprint(f"🐾 {my_pet.name} ({my_pet.kind})")\nprint(f"⚡ 에너지: {my_pet.energy} · 💖 행복도: {my_pet.happy}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'pet_name = "몽실이"\npet_kind = "구름여우"\n\nclass Tamagotchi:\n    def __init__(self, name, kind):\n        self.name = name\n        self.kind = kind\n        self.energy = 50\n        self.happy = 60\n    def feed(self):\n        self.energy = min(100, self.energy + 30)\n    def play(self):\n        self.happy = min(100, self.happy + 25)\n        self.energy = max(0, self.energy - 10)\n\nmy_pet = Tamagotchi(pet_name, pet_kind)\nmy_pet.feed()\nmy_pet.play()\nprint(f"🐾 {my_pet.name} ({my_pet.kind})")\nprint(f"⚡ 에너지: {my_pet.energy} · 💖 행복도: {my_pet.happy}")',
      remixSlots: [
        {
          line: 1,
          label: '펫 이름',
          options: ['별콩이', '보리', '코코'],
        },
        {
          line: 2,
          label: '펫 종류',
          options: ['별빛고양이', '아기용', '민트토끼'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '다마고치 펫 키우기',
      },
    },
  },
];
