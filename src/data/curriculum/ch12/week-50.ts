import type { Lesson } from '@/lib/schema';

export const week50Lessons: Lesson[] = [
  {
    id: 'd344',
    day: 344,
    chapter: 12,
    week: 50,
    type: 'learn',
    title: '프로젝트 4 ①: 성의 방 지도 그래프 설계',
    goal: '딕셔너리 그래프로 성 안의 방과 연결 통로를 표현하고 이동할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '네 번째 종합 프로젝트는 **졸업의 성 미니 RPG**예요! 성 안의 방들을 딕셔너리 그래프 `rooms = {"현관": {"북": "복도"}}`로 연결하면 플레이어가 명령대로 자유롭게 탐험할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗺️',
          body: '방마다 어느 방향 문이 어느 방으로 이어지는지 적어 둔 보물지도와 똑같아요!',
        },
        {
          kind: 'tip',
          body: '현재 방의 방향 사전에 입력한 방향이 있으면 rooms[here][way]로 안전하게 이동해요.',
        },
      ],
    },
    example: {
      code: 'rooms = {"현관": {"북": "복도"}, "복도": {"동": "보물실"}}\nhere = "현관"\nfor d in ["북", "동"]:\n    here = rooms[here].get(d, here)\nprint("도착:", here)',
      expectedOutput: '도착: 보물실',
      notes: [
        { line: 4, text: '막힌 방향이면 현재 방을 그대로 유지해요.' },
      ],
    },
    practice: {
      instruction:
        '현관에서 ["북", "동", "남"] 순서대로 이동해 최종 도착 방("왕좌")을 출력해 보세요.',
      starterCode:
        'rooms = {\n    "현관": {"북": "복도"},\n    "복도": {"동": "도서관", "남": "현관"},\n    "도서관": {"남": "왕좌"},\n    "왕좌": {}\n}\nhere = "현관"\nfor d in ["북", "동", "남"]:\n    here = rooms[here].get(____, here)\nprint("현재 위치:", here)',
      missions: [
        { id: 'm1', label: '방향 d로 다음 방 조회하기' },
        { id: 'm2', label: '현재 위치: 왕좌 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert here == "왕좌"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '현재 위치: 왕좌',
          trim: true,
        },
      ],
      hints: [
        '반복 변수 d에 이동할 방향 문자열이 들어 있어요.',
        '9번째 줄 빈칸에 d를 넣어 주세요.',
        '실행해서 "현재 위치: 왕좌"가 나오는지 확인해요!',
      ],
      solution:
        'rooms = {\n    "현관": {"북": "복도"},\n    "복도": {"동": "도서관", "남": "현관"},\n    "도서관": {"남": "왕좌"},\n    "왕좌": {}\n}\nhere = "현관"\nfor d in ["북", "동", "남"]:\n    here = rooms[here].get(d, here)\nprint("현재 위치:", here)',
    },
  },
  {
    id: 'd345',
    day: 345,
    chapter: 12,
    week: 50,
    type: 'learn',
    title: '프로젝트 4 ②: 인벤토리 열쇠로 잠긴 문 열기',
    goal: '집합(set) 인벤토리에 아이템을 추가하고 열쇠 보유 여부로 잠긴 문을 열 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: 'RPG에서 아이템 가방을 **집합(set)**으로 만들면 `"황금열쇠" in bag`처럼 순식간에 열쇠가 있는지 검사할 수 있어요! 열쇠가 있으면 문을 열고, 없으면 안내 메시지를 띄워 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🗝️',
          body: '보물 창고 문 앞에서 주머니를 뒤져 황금열쇠가 있는지 바로 확인하는 장면이에요!',
        },
        {
          kind: 'tip',
          body: '집합에 아이템을 넣을 때는 bag.add("황금열쇠")를 써요.',
        },
      ],
    },
    example: {
      code: 'bag = set()\nbag.add("황금열쇠")\ndef open_door(inv):\n    return "문이 열렸어요!" if "황금열쇠" in inv else "열쇠가 필요해요"\nprint(open_door(bag))',
      expectedOutput: '문이 열렸어요!',
      notes: [
        { line: 2, text: '가방 집합에 황금열쇠를 주워 담았어요.' },
      ],
    },
    practice: {
      instruction:
        '가방에 "은열쇠"를 주워 담고, "은열쇠"가 있으면 "비밀문 오픈!"을 돌려주는 함수를 완성해 보세요.',
      starterCode:
        'bag = set()\nbag.add("은열쇠")\ndef unlock(inv):\n    if ____ in inv:\n        return "비밀문 오픈!"\n    return "잠겨 있어요"\n\nprint(unlock(bag))',
      missions: [
        { id: 'm1', label: '"은열쇠" 보유 여부 검사하기' },
        { id: 'm2', label: '비밀문 오픈! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert unlock(set()) == "잠겨 있어요" and unlock({"은열쇠"}) == "비밀문 오픈!"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '비밀문 오픈!',
          trim: true,
        },
      ],
      hints: [
        '가방에 들어 있는지 확인할 열쇠 이름은 "은열쇠"예요.',
        '4번째 줄 빈칸에 "은열쇠"를 넣어 주세요.',
        '실행해서 "비밀문 오픈!"이 출력되는지 확인해요!',
      ],
      solution:
        'bag = set()\nbag.add("은열쇠")\ndef unlock(inv):\n    if "은열쇠" in inv:\n        return "비밀문 오픈!"\n    return "잠겨 있어요"\n\nprint(unlock(bag))',
    },
  },
  {
    id: 'd346',
    day: 346,
    chapter: 12,
    week: 50,
    type: 'learn',
    title: '프로젝트 4 ③: 용사와 보스 클래스 전투',
    goal: 'Fighter 클래스로 용사와 몬스터 객체를 만들고 턴제 전투를 시뮬레이션할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '용사와 몬스터 모두 체력(`hp`)과 공격력(`atk`)이 있으니 하나의 `Fighter` 클래스로 설계할 수 있어요! 서로 `hit(target)` 메서드를 번갈아 호출하며 승자를 가려 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '⚔️',
          body: '체력과 공격력이 적힌 똑같은 양식의 카드 두 장을 만들어 턴마다 점수를 깎는 카드 배틀이에요!',
        },
        {
          kind: 'tip',
          body: '체력이 음수가 되지 않도록 max(0, target.hp - self.atk)로 막아 주면 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'class Fighter:\n    def __init__(self, name, hp, atk): self.name, self.hp, self.atk = name, hp, atk\n    def hit(self, other): other.hp = max(0, other.hp - self.atk)\nh, m = Fighter("파이", 30, 12), Fighter("슬라임", 20, 5)\nh.hit(m); h.hit(m); print(m.name, m.hp)',
      expectedOutput: '슬라임 0',
      notes: [
        { line: 3, text: '공격할 때 상대 체력이 0 아래로 내려가지 않게 보호해요.' },
      ],
    },
    practice: {
      instruction:
        '용사(HP 40, ATK 15)가 드래곤(HP 35, ATK 8)을 이길 때까지 반복 전투해 걸린 턴 수와 용사의 남은 HP를 출력해 보세요.',
      starterCode:
        'class Fighter:\n    def __init__(self, name, hp, atk):\n        self.name, self.hp, self.atk = name, hp, atk\n    def hit(self, other):\n        other.hp = max(0, other.hp - self.atk)\n\nhero = Fighter("파이", 40, 15)\nboss = Fighter("드래곤", 35, 8)\nturns = 0\nwhile hero.hp > 0 and boss.hp > ____:\n    turns += 1\n    hero.hit(boss)\n    if boss.hp > 0:\n        boss.hit(hero)\nprint(f"{turns}턴 승리! 남은 HP {hero.hp}")',
      missions: [
        { id: 'm1', label: 'boss.hp > 0 조건으로 전투 루프 완성하기' },
        { id: 'm2', label: '3턴 승리! 남은 HP 24 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert turns == 3 and boss.hp == 0 and hero.hp == 24',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3턴 승리! 남은 HP 24',
          trim: true,
        },
      ],
      hints: [
        '보스의 체력이 0보다 클 동안 계속 싸워야 해요.',
        '10번째 줄 빈칸에 0을 넣어 주세요.',
        '실행해서 "3턴 승리! 남은 HP 24"를 확인해요!',
      ],
      solution:
        'class Fighter:\n    def __init__(self, name, hp, atk):\n        self.name, self.hp, self.atk = name, hp, atk\n    def hit(self, other):\n        other.hp = max(0, other.hp - self.atk)\n\nhero = Fighter("파이", 40, 15)\nboss = Fighter("드래곤", 35, 8)\nturns = 0\nwhile hero.hp > 0 and boss.hp > 0:\n    turns += 1\n    hero.hit(boss)\n    if boss.hp > 0:\n        boss.hit(hero)\nprint(f"{turns}턴 승리! 남은 HP {hero.hp}")',
    },
  },
  {
    id: 'd347',
    day: 347,
    chapter: 12,
    week: 50,
    type: 'learn',
    title: '프로젝트 4 ④: 경험치 획득과 레벨업 시스템',
    goal: '경험치가 기준치에 도달할 때마다 레벨이 오르고 능력치가 강화되는 메서드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '경험치(`exp`)가 100 이상 모이면 레벨이 1 오르고 공격력도 강해지는 **레벨업 시스템**을 만들어 봐요! 한 번에 250 EXP를 얻어도 두 번 연속 레벨업되도록 `while` 반복문을 쓰면 완벽하답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⬆️',
          body: '쿠폰 도장 10개마다 선물을 받을 때, 한꺼번에 25개를 받으면 선물 2개를 받고 5개가 남는 것과 같아요!',
        },
        {
          kind: 'tip',
          body: 'while self.exp >= 100: 안에서 exp -= 100, lv += 1, atk += 5를 처리해요.',
        },
      ],
    },
    example: {
      code: 'class Hero:\n    def __init__(self): self.lv, self.exp, self.atk = 1, 0, 10\n    def gain(self, pts):\n        self.exp += pts\n        while self.exp >= 100: self.exp -= 100; self.lv += 1; self.atk += 5',
      expectedOutput: '',
      notes: [
        { line: 5, text: 'while문 덕분에 한 번에 여러 레벨도 연속 상승해요.' },
      ],
    },
    practice: {
      instruction:
        'gain_exp 메서드에서 경험치가 100 이상일 때마다 레벨업하도록 while 조건을 완성해 보세요.',
      starterCode:
        'class Hero:\n    def __init__(self, name):\n        self.name = name\n        self.lv = 1\n        self.exp = 0\n        self.atk = 10\n    def gain_exp(self, pts):\n        self.exp += pts\n        while self.exp >= ____:\n            self.exp -= 100\n            self.lv += 1\n            self.atk += 5\n\nh = Hero("파이")\nh.gain_exp(320)\nprint(f"{h.name} Lv.{h.lv} (ATK {h.atk}, 남은 EXP {h.exp})")',
      missions: [
        { id: 'm1', label: '100 EXP마다 반복 레벨업 구현하기' },
        { id: 'm2', label: '파이 Lv.4 (ATK 25, 남은 EXP 20) 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert h.lv == 4 and h.atk == 25 and h.exp == 20',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이 Lv.4 (ATK 25, 남은 EXP 20)',
          trim: true,
        },
      ],
      hints: [
        '레벨업 기준 경험치는 100이에요.',
        '9번째 줄 빈칸에 100을 넣어 주세요.',
        '실행해서 Lv.4와 공격력 25를 확인해요!',
      ],
      solution:
        'class Hero:\n    def __init__(self, name):\n        self.name = name\n        self.lv = 1\n        self.exp = 0\n        self.atk = 10\n    def gain_exp(self, pts):\n        self.exp += pts\n        while self.exp >= 100:\n            self.exp -= 100\n            self.lv += 1\n            self.atk += 5\n\nh = Hero("파이")\nh.gain_exp(320)\nprint(f"{h.name} Lv.{h.lv} (ATK {h.atk}, 남은 EXP {h.exp})")',
    },
  },
  {
    id: 'd348',
    day: 348,
    chapter: 12,
    week: 50,
    type: 'learn',
    title: '프로젝트 4 ⑤: JSON으로 RPG 세이브·불러오기',
    goal: '캐릭터 상태 딕셔너리를 json 문자열로 저장하고 다시 불러와 게임을 이어 할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '모험 도중 게임을 저장했다가 나중에 이어 하려면 캐릭터 정보를 **JSON 문자열**로 변환해 두어야 해요! `json` 모듈의 `dumps`로 저장하고 `loads`로 복원하면 모든 상태가 그대로 살아난답니다.',
        },
        {
          kind: 'analogy',
          emoji: '💾',
          body: '게임기 세이브 슬롯에 내 레벨과 아이템 목록을 메모해 두고 다음 날 그대로 불러오는 거예요!',
        },
        {
          kind: 'tip',
          body: '한글을 보기 좋게 저장하려면 json.dumps(data, ensure_ascii=False) 옵션을 써요.',
        },
      ],
    },
    example: {
      code: 'import json\nstate = {"name": "파이", "lv": 4, "room": "도서관"}\nsave_str = json.dumps(state, ensure_ascii=False)\nloaded = json.loads(save_str)\nprint(loaded["name"], loaded["room"])',
      expectedOutput: '파이 도서관',
      notes: [
        { line: 3, text: '딕셔너리를 세이브용 JSON 문자열로 바꿨어요.' },
      ],
    },
    practice: {
      instruction:
        '세이브 문자열 save_str을 json.loads()로 복원해 영웅 이름, 레벨, 보유 아이템 개수를 출력해 보세요.',
      starterCode:
        'import json\nsave_str = \'{"hero": "아린", "lv": 5, "items": ["검", "열쇠", "물약"]}\'\ndata = json.____(save_str)\nprint(f"{data[\'hero\']} Lv.{data[\'lv\']} / 아이템 {len(data[\'items\'])}개")',
      missions: [
        { id: 'm1', label: 'json.loads로 세이브 데이터 복원하기' },
        { id: 'm2', label: '아린 Lv.5 / 아이템 3개 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert data["hero"] == "아린" and len(data["items"]) == 3',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '아린 Lv.5 / 아이템 3개',
          trim: true,
        },
      ],
      hints: [
        'JSON 문자열을 파이썬 딕셔너리로 읽는 함수는 loads예요.',
        '3번째 줄 빈칸에 loads를 넣어 주세요.',
        '실행해서 복원된 영웅 정보를 확인해요!',
      ],
      solution:
        'import json\nsave_str = \'{"hero": "아린", "lv": 5, "items": ["검", "열쇠", "물약"]}\'\ndata = json.loads(save_str)\nprint(f"{data[\'hero\']} Lv.{data[\'lv\']} / 아이템 {len(data[\'items\'])}개")',
    },
  },
  {
    id: 'd349',
    day: 349,
    chapter: 12,
    week: 50,
    type: 'review',
    title: '50주차 복습: 3단계 성 탐험 리허설',
    goal: '방 이동, 아이템 줍기, 보스 전투를 하나의 함수 흐름으로 묶어 검증할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '내일 완성할 졸업의 성 미니 RPG를 미리 리허설해 봐요! 보물 상자에서 검을 주우면 공격력이 올라가고, 강화된 공격력으로 성문 골렘을 쓰러뜨리는 흐름을 점검해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🛡️',
          body: '본 게임 출시 전에 아이템 효과가 전투에 제대로 적용되는지 게임 테스터가 확인하는 단계예요!',
        },
        {
          kind: 'tip',
          body: '장비를 획득했을 때 atk += bonus가 먼저 반영된 뒤 전투가 시작되는지 확인해요.',
        },
      ],
    },
    example: {
      code: 'hero = {"hp": 30, "atk": 8, "bag": []}\nhero["bag"].append("빛의검"); hero["atk"] += 7\nprint("공격력:", hero["atk"], "가방:", hero["bag"])',
      expectedOutput: "공격력: 15 가방: ['빛의검']",
      notes: [
        { line: 2, text: '빛의검을 얻자마자 공격력이 7 올라갔어요.' },
      ],
    },
    practice: {
      instruction:
        '용사가 "별빛검"(ATK +10)을 장착한 뒤 HP 30 골렘을 몇 번 만에 쓰러뜨리는지 계산해 출력해 보세요.',
      starterCode:
        'atk = 5\ngolem_hp = 30\n# 별빛검 장착 (+10)\natk += ____\nhits = 0\nwhile golem_hp > 0:\n    golem_hp -= atk\n    hits += 1\nprint(f"골렘 처치! {hits}회 공격")',
      missions: [
        { id: 'm1', label: '별빛검 공격력 +10 적용하기' },
        { id: 'm2', label: '골렘 처치! 2회 공격 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert atk == 15 and hits == 2',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '골렘 처치! 2회 공격',
          trim: true,
        },
      ],
      hints: [
        '별빛검은 공격력을 10 올려 줘요.',
        '4번째 줄 빈칸에 10을 넣어 주세요.',
        '실행해서 2회 만에 골렘을 물리치는지 확인해요!',
      ],
      solution:
        'atk = 5\ngolem_hp = 30\n# 별빛검 장착 (+10)\natk += 10\nhits = 0\nwhile golem_hp > 0:\n    golem_hp -= atk\n    hits += 1\nprint(f"골렘 처치! {hits}회 공격")',
    },
  },
  {
    id: 'd350',
    day: 350,
    chapter: 12,
    week: 50,
    type: 'project',
    title: '프로젝트 4: 졸업의 성 미니 RPG 완성',
    goal: '방 탐험·열쇠 수집·보스 전투·레벨업·JSON 저장을 통합한 텍스트 RPG를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '50주차 종합 프로젝트 4이에요! 성의 방을 탐험해 열쇠와 무기를 모으고 최종 수호룡과 싸워 승리의 세이브 파일까지 기록하는 **졸업의 성 미니 RPG**를 나만의 영웅과 무기로 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏰',
          body: '지금까지 배운 딕셔너리, 집합, 클래스, JSON을 한 편에 모은 미니 판타지 모험 게임이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 영웅 이름, 무기 이름, 무기 공격력 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'hero_name = "파이"\nweapon = "별빛검"\nweapon_atk = 12\nimport json\nrooms = {"현관": "무기고", "무기고": "열쇠방", "열쇠방": "왕좌"}\nhp, atk, bag = 50, 8, set()\nroom = "현관"\nwhile room != "왕좌":\n    room = rooms[room]\n    if room == "무기고": bag.add(weapon); atk += weapon_atk\n    if room == "열쇠방": bag.add("황금열쇠")\nboss_hp, turns = 45, 0\nwhile boss_hp > 0:\n    turns += 1; boss_hp = max(0, boss_hp - atk)\n    if boss_hp > 0: hp -= 6\nsave = json.dumps({"hero": hero_name, "weapon": weapon, "hp": hp, "turns": turns}, ensure_ascii=False)\nprint(f"🏰 {hero_name}({weapon}) {turns}턴 만에 왕좌 정복! 남은 HP {hp}")\nprint("💾 세이브:", save)',
      expectedOutput:
        '🏰 파이(별빛검) 3턴 만에 왕좌 정복! 남은 HP 38\n💾 세이브: {"hero": "파이", "weapon": "별빛검", "hp": 38, "turns": 3}',
      notes: [
        { line: 10, text: '무기고와 열쇠방을 거치며 장비와 열쇠를 수집해요.' },
        { line: 16, text: '클리어 기록을 JSON 세이브 문자열로 저장해요.' },
      ],
    },
    practice: {
      instruction:
        '영웅 이름과 무기 이름, 공격력을 바꿔 나만의 졸업의 성 미니 RPG를 플레이해 보세요.',
      starterCode:
        'hero_name = "파이"\nweapon = "별빛검"\nweapon_atk = 12\nimport json\nrooms = {"현관": "무기고", "무기고": "열쇠방", "열쇠방": "왕좌"}\nhp, atk, bag = 50, 8, set()\nroom = "현관"\nwhile room != "왕좌":\n    room = rooms[room]\n    if room == "무기고": bag.add(weapon); atk += weapon_atk\n    if room == "열쇠방": bag.add("황금열쇠")\nboss_hp, turns = 45, 0\nwhile boss_hp > 0:\n    turns += 1; boss_hp = max(0, boss_hp - atk)\n    if boss_hp > 0: hp -= 6\nsave = json.dumps({"hero": hero_name, "weapon": weapon, "hp": hp, "turns": turns}, ensure_ascii=False)\nprint(f"🏰 {hero_name}({weapon}) {turns}턴 만에 왕좌 정복! 남은 HP {hp}")\nprint("💾 세이브:", save)',
      missions: [
        { id: 'm1', label: '미니 RPG 시뮬레이션 오류 없이 실행하기' },
        { id: 'm2', label: '영웅·무기·공격력을 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 hero_name을 내 이름으로 바꿔 보세요.',
        '2~3번째 줄 weapon과 weapon_atk를 바꾸면 전투 턴 수가 달라져요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'hero_name = "아린"\nweapon = "무지개지팡이"\nweapon_atk = 18\nimport json\nrooms = {"현관": "무기고", "무기고": "열쇠방", "열쇠방": "왕좌"}\nhp, atk, bag = 50, 8, set()\nroom = "현관"\nwhile room != "왕좌":\n    room = rooms[room]\n    if room == "무기고": bag.add(weapon); atk += weapon_atk\n    if room == "열쇠방": bag.add("황금열쇠")\nboss_hp, turns = 45, 0\nwhile boss_hp > 0:\n    turns += 1; boss_hp = max(0, boss_hp - atk)\n    if boss_hp > 0: hp -= 6\nsave = json.dumps({"hero": hero_name, "weapon": weapon, "hp": hp, "turns": turns}, ensure_ascii=False)\nprint(f"🏰 {hero_name}({weapon}) {turns}턴 만에 왕좌 정복! 남은 HP {hp}")\nprint("💾 세이브:", save)',
    },
    project: {
      level: 'extend',
      baseCode:
        'hero_name = "파이"\nweapon = "별빛검"\nweapon_atk = 12\nimport json\nrooms = {"현관": "무기고", "무기고": "열쇠방", "열쇠방": "왕좌"}\nhp, atk, bag = 50, 8, set()\nroom = "현관"\nwhile room != "왕좌":\n    room = rooms[room]\n    if room == "무기고": bag.add(weapon); atk += weapon_atk\n    if room == "열쇠방": bag.add("황금열쇠")\nboss_hp, turns = 45, 0\nwhile boss_hp > 0:\n    turns += 1; boss_hp = max(0, boss_hp - atk)\n    if boss_hp > 0: hp -= 6\nsave = json.dumps({"hero": hero_name, "weapon": weapon, "hp": hp, "turns": turns}, ensure_ascii=False)\nprint(f"🏰 {hero_name}({weapon}) {turns}턴 만에 왕좌 정복! 남은 HP {hp}")\nprint("💾 세이브:", save)',
      remixSlots: [
        {
          line: 1,
          label: '용사 이름',
          options: ['아린', '민수', '지우'],
        },
        {
          line: 2,
          label: '전설의 무기',
          options: ['무지개지팡이', '번개활', '용사의방패'],
        },
        {
          line: 3,
          label: '무기 공격력',
          options: ['15', '18', '22'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '졸업의 성 미니 RPG',
      },
    },
  },
];
