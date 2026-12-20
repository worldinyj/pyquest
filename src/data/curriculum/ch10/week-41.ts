import type { Lesson } from '@/lib/schema';

export const week41Lessons: Lesson[] = [
  {
    id: 'd281',
    day: 281,
    chapter: 10,
    week: 41,
    type: 'learn',
    title: '게임 엔진 첫걸음: 가위바위보 판정 함수',
    goal: '딕셔너리 상성표로 가위바위보 승·무·패를 판정하는 rps_judge 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '가위바위보 규칙을 `wins = {"가위": "보", "바위": "가위", "보": "바위"}` 딕셔너리로 적으면 `if` 문이 아주 짧아져요! 내가 낸 손이 이기는 상대(`wins[me]`)가 컴퓨터 손과 같으면 승리랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '✊',
          body: '"가위는 보를 이기고, 바위는 가위를 이긴다!"는 규칙표를 보고 심판이 1초 만에 판정하는 거예요!',
        },
        {
          kind: 'tip',
          body: '먼저 me == cpu 로 비김을 확인한 뒤 wins[me] == cpu 로 승리를 판정하면 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'wins = {"가위": "보", "바위": "가위", "보": "바위"}\ndef judge(me, cpu):\n    if me == cpu: return "비김"\n    return "승리" if wins[me] == cpu else "패배"\nprint(judge("가위", "보"), judge("가위", "바위"))',
      expectedOutput: '승리 패배',
      notes: [
        { line: 1, text: '키가 이기는 대상을 값으로 저장한 상성표예요.' },
      ],
    },
    practice: {
      instruction:
        '상성표 wins를 완성해 rps("바위", "가위")는 "승리", rps("보", "보")는 "비김", rps("가위", "바위")는 "패배"가 나오게 해 보세요.',
      starterCode:
        'wins = {"가위": "보", "바위": ____, "보": "바위"}\ndef rps(me, cpu):\n    if me == cpu:\n        return "비김"\n    return "승리" if wins[me] == cpu else "패배"\n\nprint(rps("바위", "가위"), rps("보", "보"), rps("가위", "바위"))',
      missions: [
        { id: 'm1', label: 'wins["바위"]에 이기는 상대 채우기' },
        { id: 'm2', label: '승리 비김 패배 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert rps("바위", "가위") == "승리" and rps("보", "보") == "비김" and rps("가위", "바위") == "패배"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '승리 비김 패배',
          trim: true,
        },
      ],
      hints: [
        '바위가 이기는 손은 무엇일까요?',
        '1번째 줄 빈칸에 "가위"를 넣어 주세요.',
        '실행해서 승리 비김 패배가 나오는지 확인해요.',
      ],
      solution:
        'wins = {"가위": "보", "바위": "가위", "보": "바위"}\ndef rps(me, cpu):\n    if me == cpu:\n        return "비김"\n    return "승리" if wins[me] == cpu else "패배"\n\nprint(rps("바위", "가위"), rps("보", "보"), rps("가위", "바위"))',
    },
  },
  {
    id: 'd282',
    day: 282,
    chapter: 10,
    week: 41,
    type: 'learn',
    title: '숫자 업다운(Up/Down) 힌트 엔진',
    goal: '비밀 숫자와 추측 숫자를 비교해 UP, DOWN, 정답을 돌려주는 게임 판정 함수를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '업다운 게임의 핵심은 추측한 숫자가 비밀 숫자보다 작으면 `"UP"`, 크면 `"DOWN"`, 같으면 `"정답!"`을 알려 주는 함수예요! 이 함수를 반복문과 합치면 완전한 숫자 맞추기 게임이 된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🎯',
          body: '숨겨진 숫자를 맞힐 때까지 "더 크게(UP)!", "더 작게(DOWN)!" 외쳐 주는 진행자예요!',
        },
        {
          kind: 'tip',
          body: '추측 < 정답이면 더 큰 수를 불러야 하므로 "UP", 추측 > 정답이면 "DOWN"이에요.',
        },
      ],
    },
    example: {
      code: 'def hint(secret, guess):\n    if guess < secret: return "UP"\n    if guess > secret: return "DOWN"\n    return "정답!"\nprint(hint(7, 4), hint(7, 9), hint(7, 7))',
      expectedOutput: 'UP DOWN 정답!',
      notes: [
        { line: 2, text: '추측이 작으면 더 큰 숫자를 부르도록 UP을 알려 줘요.' },
      ],
    },
    practice: {
      instruction:
        '비밀 숫자 secret=15에 대해 추측 목록 [10, 20, 15]를 차례대로 판정하는 up_down 함수를 완성해 보세요.',
      starterCode:
        'def up_down(secret, guess):\n    if guess < secret:\n        return "UP"\n    elif ____:\n        return "DOWN"\n    return "정답!"\n\nfor g in [10, 20, 15]:\n    print(g, up_down(15, g))',
      missions: [
        { id: 'm1', label: 'guess > secret 일 때 DOWN 반환하기' },
        { id: 'm2', label: '10 UP, 20 DOWN, 15 정답! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert up_down(15, 10) == "UP" and up_down(15, 20) == "DOWN" and up_down(15, 15) == "정답!"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '10 UP\n20 DOWN\n15 정답!',
          trim: true,
        },
      ],
      hints: [
        '추측 숫자가 비밀 숫자보다 클 때 DOWN을 돌려줘요.',
        '4번째 줄 빈칸에 guess > secret 을 넣어 주세요.',
        '실행해서 세 힌트를 확인해요!',
      ],
      solution:
        'def up_down(secret, guess):\n    if guess < secret:\n        return "UP"\n    elif guess > secret:\n        return "DOWN"\n    return "정답!"\n\nfor g in [10, 20, 15]:\n    print(g, up_down(15, g))',
    },
  },
  {
    id: 'd283',
    day: 283,
    chapter: 10,
    week: 41,
    type: 'learn',
    title: '게임 상태 관리하기: 영웅 딕셔너리',
    goal: '체력(hp), 골드(gold), 레벨(lv)을 딕셔너리에 담아 함수로 안전하게 업데이트할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 캐릭터의 체력·골드·레벨을 하나의 **상태 딕셔너리** `hero = {"hp": 100, "gold": 0}`에 모아 두면 관리가 아주 쉬워져요! `max(0, hp - dmg)`를 쓰면 체력이 0 아래로 떨어지지 않게 지킬 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '❤️',
          body: '게임 화면 위쪽에 떠 있는 하트(HP), 코인(Gold), 레벨 상태창을 한 딕셔너리에 담는 거예요!',
        },
        {
          kind: 'tip',
          body: 'min(100, hero["hp"] + 20)처럼 쓰면 최대 체력 100을 넘지 않게 회복할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'hero = {"hp": 30, "gold": 10}\ndef take_hit(h, dmg):\n    h["hp"] = max(0, h["hp"] - dmg)\ntake_hit(hero, 40)\nprint(hero)',
      expectedOutput: "{'hp': 0, 'gold': 10}",
      notes: [
        { line: 3, text: '30 - 40은 -10이지만 max(0, ...)으로 0에서 멈춰요.' },
      ],
    },
    practice: {
      instruction:
        '물약을 마셔 체력을 amount만큼 회복하되 최대 100을 넘지 않도록 하는 drink_potion 함수를 완성해 보세요.',
      starterCode:
        'hero = {"hp": 85, "gold": 20}\ndef drink_potion(h, amount):\n    h["hp"] = ____(100, h["hp"] + amount)\n\ndrink_potion(hero, 30)\nprint(hero["hp"])',
      missions: [
        { id: 'm1', label: 'min(100, ...)으로 최대 체력 100 제한하기' },
        { id: 'm2', label: '100 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = {"hp": 50}; drink_potion(t, 20); assert t["hp"] == 70; drink_potion(t, 50); assert t["hp"] == 100',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '100',
          trim: true,
        },
      ],
      hints: [
        '100과 회복된 체력 중 더 작은 값을 골라야 100을 안 넘어요.',
        '3번째 줄 빈칸에 min을 넣어 주세요.',
        '실행해서 100이 나오는지 확인해요!',
      ],
      solution:
        'hero = {"hp": 85, "gold": 20}\ndef drink_potion(h, amount):\n    h["hp"] = min(100, h["hp"] + amount)\n\ndrink_potion(hero, 30)\nprint(hero["hp"])',
    },
  },
  {
    id: 'd284',
    day: 284,
    chapter: 10,
    week: 41,
    type: 'learn',
    title: '턴제 전투 1라운드 시뮬레이션',
    goal: '플레이어 행동(공격/회복)에 따라 적과 영웅의 체력이 바뀌는 전투 라운드를 구현할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '턴제 RPG 게임에서는 플레이어가 `"공격"`이나 `"회복"`을 고르면 내 턴이 먼저 실행되고, 몬스터가 살아 있으면 반격해 와요! 행동을 리스트로 넣어 두면 전체 전투 로그를 자동으로 시뮬레이션할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⚔️',
          body: '영웅이 한 번 움직이고, 몬스터가 한 번 움직이며 번갈아 겨루는 체스 같은 배틀이에요!',
        },
        {
          kind: 'tip',
          body: '몬스터 체력이 0 이하가 되면 if monster_hp <= 0: break 로 전투를 즉시 끝내요.',
        },
      ],
    },
    example: {
      code: 'hero_hp, mob_hp = 50, 30\nfor act in ["공격", "공격"]:\n    if act == "공격": mob_hp = max(0, mob_hp - 20)\n    if mob_hp > 0: hero_hp -= 10\nprint(hero_hp, mob_hp)',
      expectedOutput: '40 0',
      notes: [
        { line: 4, text: '2번째 공격에 몬스터가 쓰러져 반격하지 않아요!' },
      ],
    },
    practice: {
      instruction:
        '"공격"이면 몬스터 체력을 15 깎고, "회복"이면 영웅 체력을 10 올리는 전투 시뮬레이션을 완성해 보세요.',
      starterCode:
        'hero, mob = 30, 30\nfor act in ["공격", "회복", "공격"]:\n    if act == "공격":\n        mob = max(0, mob - 15)\n    elif act == "회복":\n        hero += ____\n    if mob > 0:\n        hero -= 8\nprint(hero, mob)',
      missions: [
        { id: 'm1', label: '회복 시 체력 10 증가시키기' },
        { id: 'm2', label: '24 0 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'hero\\s*\\+=\\s*10',
          message: '회복 행동일 때 hero += 10 으로 체력을 올려 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '24 0',
          trim: true,
        },
      ],
      hints: [
        '회복하면 영웅 체력이 10 올라가야 해요.',
        '6번째 줄 빈칸에 10을 넣어 주세요.',
        '실행해서 24 0이 나오는지 확인해요!',
      ],
      solution:
        'hero, mob = 30, 30\nfor act in ["공격", "회복", "공격"]:\n    if act == "공격":\n        mob = max(0, mob - 15)\n    elif act == "회복":\n        hero += 10\n    if mob > 0:\n        hero -= 8\nprint(hero, mob)',
    },
  },
  {
    id: 'd285',
    day: 285,
    chapter: 10,
    week: 41,
    type: 'learn',
    title: '단어 맞추기 힌트 판: 맞힌 글자만 열기',
    goal: '비밀 단어와 맞힌 글자 집합을 비교해 맞힌 글자는 보여 주고 나머지는 "_"로 가려 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '단어 맞추기(행맨) 게임에서는 비밀 단어의 각 글자가 `guessed` 집합 안에 있으면 글자를 보여 주고, 없으면 `"_"`를 보여 줘요! 리스트 내포와 `join()`을 쓰면 단 한 줄로 힌트 판이 완성된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔤',
          body: '퀴즈 쇼 전광판에서 맞힌 알파벳 칸만 반짝 뒤집혀 열리는 글자판이에요!',
        },
        {
          kind: 'tip',
          body: '"".join(c if c in guessed else "_" for c in word) 패턴은 정말 유용해요.',
        },
      ],
    },
    example: {
      code: 'word = "PYTHON"\nguessed = {"P", "O", "N"}\nboard = " ".join(c if c in guessed else "_" for c in word)\nprint(board)',
      expectedOutput: 'P _ _ _ O N',
      notes: [
        { line: 3, text: '맞힌 글자 P, O, N만 열리고 나머지는 _로 가려져요.' },
      ],
    },
    practice: {
      instruction:
        '비밀 단어 word와 맞힌 글자 집합 guessed를 받아 힌트 문자열을 돌려주는 mask_word 함수를 완성해 보세요.',
      starterCode:
        'def mask_word(word, guessed):\n    return "".join(c if c in ____ else "_" for c in word)\n\nprint(mask_word("STAR", {"S", "R"}))',
      missions: [
        { id: 'm1', label: 'c in guessed 조건으로 글자 열기' },
        { id: 'm2', label: 'S__R 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert mask_word("STAR", {"S", "R"}) == "S__R" and mask_word("CAT", {"C", "A", "T"}) == "CAT"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: 'S__R',
          trim: true,
        },
      ],
      hints: [
        '맞힌 글자들이 담긴 매개변수 이름은 guessed예요.',
        '2번째 줄 빈칸에 guessed를 넣어 주세요.',
        '실행해서 S__R이 나오는지 확인해요!',
      ],
      solution:
        'def mask_word(word, guessed):\n    return "".join(c if c in guessed else "_" for c in word)\n\nprint(mask_word("STAR", {"S", "R"}))',
    },
  },
  {
    id: 'd286',
    day: 286,
    chapter: 10,
    week: 41,
    type: 'review',
    title: '41주차 복습: 3라운드 가위바위보 점수판',
    goal: '가위바위보 판정 함수를 3라운드 반복 호출해 최종 승수를 집계할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '41주차에 배운 게임 판정 함수와 상태 집계를 복습해요! 3라운드 동안 내 손과 컴퓨터 손을 비교해 총 몇 번 이겼는지 집계하는 점수판을 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏆',
          body: '3판 가위바위보 경기 결과를 자동으로 기록해 최종 승점을 발표하는 전광판이에요!',
        },
        {
          kind: 'tip',
          body: 'zip(my_moves, cpu_moves)로 라운드별 두 손을 나란히 꺼내 비교하면 아주 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'wins = {"가위": "보", "바위": "가위", "보": "바위"}\nscore = 0\nfor m, c in zip(["가위", "바위"], ["보", "보"]):\n    if wins[m] == c: score += 1\nprint(f"{score}승")',
      expectedOutput: '1승',
      notes: [
        { line: 4, text: '내가 이긴 라운드마다 score를 1 올려요.' },
      ],
    },
    practice: {
      instruction:
        '3라운드 경기에서 내가 이긴 횟수(win_cnt)를 세어 "2승 달성!"을 출력해 보세요.',
      starterCode:
        'wins = {"가위": "보", "바위": "가위", "보": "바위"}\nme_list = ["가위", "바위", "보"]\ncpu_list = ["보", "보", "바위"]\nwin_cnt = 0\nfor m, c in zip(me_list, cpu_list):\n    if wins[m] == ____:\n        win_cnt += 1\nprint(f"{win_cnt}승 달성!")',
      missions: [
        { id: 'm1', label: 'wins[m] == c 승리 조건 완성하기' },
        { id: 'm2', label: '2승 달성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'wins\\[m\\]\\s*==\\s*c',
          message: 'wins[m] == c 로 컴퓨터를 이겼는지 확인해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '2승 달성!',
          trim: true,
        },
      ],
      hints: [
        '컴퓨터가 낸 손 변수는 c예요.',
        '6번째 줄 빈칸에 c를 넣어 주세요.',
        '실행해서 2승 달성!이 나오는지 확인해요.',
      ],
      solution:
        'wins = {"가위": "보", "바위": "가위", "보": "바위"}\nme_list = ["가위", "바위", "보"]\ncpu_list = ["보", "보", "바위"]\nwin_cnt = 0\nfor m, c in zip(me_list, cpu_list):\n    if wins[m] == c:\n        win_cnt += 1\nprint(f"{win_cnt}승 달성!")',
    },
  },
  {
    id: 'd287',
    day: 287,
    chapter: 10,
    week: 41,
    type: 'project',
    title: '놀이: 나만의 미니 몬스터 배틀',
    goal: '상태 딕셔너리와 턴제 전투 함수를 조합해 나만의 몬스터 배틀 시뮬레이터를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '41주차 놀이 데이예요! 영웅 이름, 공격력, 전략(행동 목록)을 정하면 슬라임 대왕과 턴제 배틀을 펼쳐 승패를 알려 주는 **미니 몬스터 배틀**을 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🐉',
          body: '내가 짠 전략 카드 순서대로 영웅이 싸워 보스를 물리치는 미니 RPG 전투 게임이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 영웅 이름, 공격력, 몬스터 이름 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'hero_name = "파이"\natk = 20\nboss_name = "슬라임 대왕"\n\nhero_hp, boss_hp = 60, 50\nactions = ["공격", "회복", "공격", "공격"]\nprint(f"⚔️ {hero_name} vs {boss_name} 배틀 시작!")\nfor turn, act in enumerate(actions, 1):\n    if act == "공격":\n        boss_hp = max(0, boss_hp - atk)\n        print(f"  {turn}턴: {hero_name} 공격! ({boss_name} HP {boss_hp})")\n    else:\n        hero_hp = min(60, hero_hp + 15)\n        print(f"  {turn}턴: 물약 회복! ({hero_name} HP {hero_hp})")\n    if boss_hp == 0:\n        print(f"🏆 {hero_name} 승리! 남은 HP {hero_hp}")\n        break\n    hero_hp = max(0, hero_hp - 12)',
      expectedOutput:
        '⚔️ 파이 vs 슬라임 대왕 배틀 시작!\n  1턴: 파이 공격! (슬라임 대왕 HP 30)\n  2턴: 물약 회복! (파이 HP 60)\n  3턴: 파이 공격! (슬라임 대왕 HP 10)\n  4턴: 파이 공격! (슬라임 대왕 HP 0)\n🏆 파이 승리! 남은 HP 36',
      notes: [
        { line: 8, text: '전략 리스트를 따라 턴마다 공격·회복을 실행해요.' },
      ],
    },
    practice: {
      instruction:
        '영웅 이름, 공격력, 보스 이름을 바꿔 나만의 몬스터 배틀을 실행해 보세요.',
      starterCode:
        'hero_name = "파이"\natk = 20\nboss_name = "슬라임 대왕"\n\nhero_hp, boss_hp = 60, 50\nactions = ["공격", "회복", "공격", "공격"]\nprint(f"⚔️ {hero_name} vs {boss_name} 배틀 시작!")\nfor turn, act in enumerate(actions, 1):\n    if act == "공격":\n        boss_hp = max(0, boss_hp - atk)\n        print(f"  {turn}턴: {hero_name} 공격! ({boss_name} HP {boss_hp})")\n    else:\n        hero_hp = min(60, hero_hp + 15)\n        print(f"  {turn}턴: 물약 회복! ({hero_name} HP {hero_hp})")\n    if boss_hp == 0:\n        print(f"🏆 {hero_name} 승리! 남은 HP {hero_hp}")\n        break\n    hero_hp = max(0, hero_hp - 12)',
      missions: [
        { id: 'm1', label: '몬스터 배틀 오류 없이 실행하기' },
        { id: 'm2', label: '영웅 이름·공격력·보스 이름 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 hero_name을 내 영웅 이름으로 바꿔 보세요.',
        '2번째 줄 atk를 25로 올리면 더 빠르게 보스를 물리쳐요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'hero_name = "루나"\natk = 25\nboss_name = "불꽃 드래곤"\n\nhero_hp, boss_hp = 60, 50\nactions = ["공격", "회복", "공격", "공격"]\nprint(f"⚔️ {hero_name} vs {boss_name} 배틀 시작!")\nfor turn, act in enumerate(actions, 1):\n    if act == "공격":\n        boss_hp = max(0, boss_hp - atk)\n        print(f"  {turn}턴: {hero_name} 공격! ({boss_name} HP {boss_hp})")\n    else:\n        hero_hp = min(60, hero_hp + 15)\n        print(f"  {turn}턴: 물약 회복! ({hero_name} HP {hero_hp})")\n    if boss_hp == 0:\n        print(f"🏆 {hero_name} 승리! 남은 HP {hero_hp}")\n        break\n    hero_hp = max(0, hero_hp - 12)',
    },
    project: {
      level: 'extend',
      baseCode:
        'hero_name = "파이"\natk = 20\nboss_name = "슬라임 대왕"\n\nhero_hp, boss_hp = 60, 50\nactions = ["공격", "회복", "공격", "공격"]\nprint(f"⚔️ {hero_name} vs {boss_name} 배틀 시작!")\nfor turn, act in enumerate(actions, 1):\n    if act == "공격":\n        boss_hp = max(0, boss_hp - atk)\n        print(f"  {turn}턴: {hero_name} 공격! ({boss_name} HP {boss_hp})")\n    else:\n        hero_hp = min(60, hero_hp + 15)\n        print(f"  {turn}턴: 물약 회복! ({hero_name} HP {hero_hp})")\n    if boss_hp == 0:\n        print(f"🏆 {hero_name} 승리! 남은 HP {hero_hp}")\n        break\n    hero_hp = max(0, hero_hp - 12)',
      remixSlots: [
        {
          line: 1,
          label: '영웅 이름',
          options: ['루나', '아톰', '별이'],
        },
        {
          line: 2,
          label: '공격력',
          options: ['18', '25', '30'],
        },
        {
          line: 3,
          label: '보스 이름',
          options: ['불꽃 드래곤', '얼음 골렘', '그림자 늑대'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '미니 몬스터 배틀',
      },
    },
  },
];
