import type { Lesson } from '@/lib/schema';

export const week42Lessons: Lesson[] = [
  {
    id: 'd288',
    day: 288,
    chapter: 10,
    week: 42,
    type: 'learn',
    title: '격자 지도에서 캐릭터 움직이기',
    goal: '방향 딕셔너리(W/A/S/D)를 사용해 2차원 좌표 (x, y)를 이동시킬 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '미로·던전 게임에서는 키보드 방향을 `dirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}`처럼 이동량 `(dx, dy)` 딕셔너리로 만들어요! 현재 위치에 `dx, dy`를 더하면 깔끔하게 한 칸씩 움직인답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🕹️',
          body: '게임패드의 상·하·좌·우 버튼을 누를 때마다 모눈종이 위 캐릭터 말이 한 칸씩 이동하는 원리예요!',
        },
        {
          kind: 'tip',
          body: 'dx, dy = dirs[cmd] 로 꺼내면 if를 4번 길게 쓰지 않아도 돼요.',
        },
      ],
    },
    example: {
      code: 'dirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y = 0, 0\nfor cmd in "RRD":\n    dx, dy = dirs[cmd]; x += dx; y += dy\nprint(x, y)',
      expectedOutput: '2 1',
      notes: [
        { line: 3, text: '오른쪽 2칸, 아래 1칸 움직여 (2, 1)에 도착해요.' },
      ],
    },
    practice: {
      instruction:
        '(0, 0)에서 출발해 명령 문자열 "RRDDLU"를 따라 이동한 최종 좌표 (1, 1)을 출력해 보세요.',
      starterCode:
        'dirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y = 0, 0\nfor cmd in "RRDDLU":\n    dx, dy = dirs[____]\n    x += dx\n    y += dy\nprint(x, y)',
      missions: [
        { id: 'm1', label: 'dirs[cmd]로 방향 이동량 꺼내기' },
        { id: 'm2', label: '1 1 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'dirs\\[cmd\\]',
          message: 'dirs[cmd]로 현재 명령의 이동량을 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1 1',
          trim: true,
        },
      ],
      hints: [
        '반복문에서 한 글자씩 꺼낸 방향 명령 변수는 cmd예요.',
        '4번째 줄 빈칸에 cmd를 넣어 주세요.',
        '실행해서 1 1이 나오는지 확인해요!',
      ],
      solution:
        'dirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y = 0, 0\nfor cmd in "RRDDLU":\n    dx, dy = dirs[cmd]\n    x += dx\n    y += dy\nprint(x, y)',
    },
  },
  {
    id: 'd289',
    day: 289,
    chapter: 10,
    week: 42,
    type: 'learn',
    title: '벽에 쿵! 충돌과 경계 판정하기',
    goal: '다음 칸이 지도 범위 안이고 벽("#")이 아닐 때만 이동하도록 충돌 판정을 구현할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '미로 게임에서는 바로 이동하지 않고 **다음 위치 `(nx, ny)`를 먼저 계산**해 검사해요! 지도 안쪽이고 `grid[ny][nx] != "#"`(벽이 아님)일 때만 진짜로 이동하면 벽을 뚫지 않는답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🧱',
          body: '발을 내딛기 전에 앞을 먼저 보고 벽이면 제자리에 멈추는 똑똑한 탐험가예요!',
        },
        {
          kind: 'tip',
          body: '2차원 리스트에서 세로가 y(행), 가로가 x(열)이므로 grid[ny][nx] 순서로 적어요!',
        },
      ],
    },
    example: {
      code: 'grid = ["..#", "..."]\nx, y = 0, 0\nfor dx, dy in [(1, 0), (1, 0), (0, 1)]:\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 3 and 0 <= ny < 2 and grid[ny][nx] != "#": x, y = nx, ny',
      expectedOutput: '',
      notes: [
        { line: 5, text: '범위 안이고 벽(#)이 아닐 때만 x, y를 갱신해요.' },
      ],
    },
    practice: {
      instruction:
        '벽("#")을 만나면 멈추고 통과 가능한 칸(".")으로만 이동해 최종 위치 (1, 1)을 출력해 보세요.',
      starterCode:
        'grid = ["..#", "..."]\nx, y = 0, 0\nfor dx, dy in [(1, 0), (1, 0), (0, 1)]:\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 3 and 0 <= ny < 2 and grid[ny][nx] != ____:\n        x, y = nx, ny\nprint(x, y)',
      missions: [
        { id: 'm1', label: '벽 "#" 충돌 검사 완성하기' },
        { id: 'm2', label: '1 1 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '!=\\s*["\']#["\']',
          message: 'grid[ny][nx] != "#" 로 벽인지 확인해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1 1',
          trim: true,
        },
      ],
      hints: [
        '지도에서 벽을 나타내는 기호는 "#"예요.',
        '5번째 줄 빈칸에 "#"를 넣어 주세요.',
        '실행해서 벽을 피하고 (1, 1)에 멈추는지 확인해요!',
      ],
      solution:
        'grid = ["..#", "..."]\nx, y = 0, 0\nfor dx, dy in [(1, 0), (1, 0), (0, 1)]:\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 3 and 0 <= ny < 2 and grid[ny][nx] != "#":\n        x, y = nx, ny\nprint(x, y)',
    },
  },
  {
    id: 'd290',
    day: 290,
    chapter: 10,
    week: 42,
    type: 'learn',
    title: '게임 랭킹 보드: TOP 3 갱신하기',
    goal: '새 점수를 리스트에 추가하고 내림차순 정렬 뒤 슬라이싱 [:3]으로 TOP 3 랭킹을 유지할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오락실 명예의 전당(TOP 3)은 새 점수를 추가한 뒤 큰 순서대로 정렬하고 앞의 3개만 잘라(`[:3]`) 보관해요! 함수로 만들어 두면 판이 끝날 때마다 최고 기록을 자동 갱신할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🥇',
          body: '새 점수가 들어오면 1~3등 트로피 자리에 줄을 다시 세우고 4등은 살짝 내려놓는 랭킹판이에요!',
        },
        {
          kind: 'tip',
          body: 'sorted(scores + [new_score], reverse=True)[:3] 한 줄이면 원본을 안 망치고 TOP 3를 만들어요.',
        },
      ],
    },
    example: {
      code: 'def update_top3(scores, new_score):\n    return sorted(scores + [new_score], reverse=True)[:3]\n\nprint(update_top3([90, 75, 60], 85))',
      expectedOutput: '[90, 85, 75]',
      notes: [
        { line: 2, text: '새 점수를 합쳐 정렬한 뒤 상위 3개만 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '기존 랭킹 [120, 95, 80]에 새 점수 150을 추가해 TOP 3 [150, 120, 95]를 돌려주는 update_rank 함수를 완성해 보세요.',
      starterCode:
        'def update_rank(board, score):\n    return sorted(board + [score], reverse=True)[____]\n\nprint(update_rank([120, 95, 80], 150))',
      missions: [
        { id: 'm1', label: '상위 3개 슬라이싱 [:3] 완성하기' },
        { id: 'm2', label: '[150, 120, 95] 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert update_rank([120, 95, 80], 150) == [150, 120, 95] and update_rank([120, 95, 80], 50) == [120, 95, 80]',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '[150, 120, 95]',
          trim: true,
        },
      ],
      hints: [
        '앞에서 3개만 자르는 슬라이싱은 :3 이에요.',
        '2번째 줄 빈칸에 :3 을 넣어 주세요.',
        '실행해서 [150, 120, 95]가 나오는지 확인해요!',
      ],
      solution:
        'def update_rank(board, score):\n    return sorted(board + [score], reverse=True)[:3]\n\nprint(update_rank([120, 95, 80], 150))',
    },
  },
  {
    id: 'd291',
    day: 291,
    chapter: 10,
    week: 42,
    type: 'learn',
    title: '오류를 부드럽게 잡는 안전망: try / except',
    goal: 'try와 except ValueError로 잘못된 숫자 변환 오류를 안전하게 처리할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 중 숫자를 입력해야 할 곳에 `"안녕"`을 넣으면 `ValueError`로 프로그램이 멈춰 버려요! 이럴 때 `try:` 안에 시도할 코드를, `except ValueError:` 안에 대신 실행할 안전한 코드를 넣으면 절대 멈추지 않는답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🛟',
          body: '서커스 공중그네 아래에 설치해 둔 푹신한 안전 그물망(except)처럼 실수를 부드럽게 받아 줘요!',
        },
        {
          kind: 'tip',
          body: 'safe_int(text, default=0) 같은 도우미 함수를 만들어 두면 어디서든 안심하고 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def safe_int(s):\n    try: return int(s)\n    except ValueError: return 0\n\nprint(safe_int("42"), safe_int("파이"))',
      expectedOutput: '42 0',
      notes: [
        { line: 2, text: '먼저 int(s) 변환을 시도해요.' },
        { line: 3, text: '숫자가 아니면 멈추지 않고 0을 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '숫자로 바꿀 수 있으면 정수를, 아니면 -1을 돌려주는 to_number(s) 함수를 try/except로 완성해 보세요.',
      starterCode:
        'def to_number(s):\n    ____:\n        return int(s)\n    ____ ValueError:\n        return -1\n\nprint(to_number("99"), to_number("abc"))',
      missions: [
        { id: 'm1', label: 'try와 except ValueError 완성하기' },
        { id: 'm2', label: '99 -1 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert to_number("99") == 99 and to_number("abc") == -1',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '99 -1',
          trim: true,
        },
      ],
      hints: [
        '시도하는 블록은 try, 오류를 잡는 블록은 except예요.',
        '2번째 줄에 try, 4번째 줄에 except를 넣어 주세요.',
        '실행해서 99 -1이 나오는지 확인해요!',
      ],
      solution:
        'def to_number(s):\n    try:\n        return int(s)\n    except ValueError:\n        return -1\n\nprint(to_number("99"), to_number("abc"))',
    },
  },
  {
    id: 'd292',
    day: 292,
    chapter: 10,
    week: 42,
    type: 'learn',
    title: '게임 디버깅: 경계 체크와 0으로 나누기 막기',
    goal: 'ZeroDivisionError와 인덱스 범위 초과 버그를 안전 조건으로 고칠 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 승률을 계산할 때 경기 수가 `0`판이면 `0으로 나누기(ZeroDivisionError)` 오류가 나요! 나누기 전에 `if games == 0: return 0` 안전장치를 넣는 습관을 들이면 게임이 탄탄해진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🔧',
          body: '게임 출시 전 테스트 플레이에서 0판일 때 튕기는 버그를 찾아 깔끔하게 패치하는 개발자예요!',
        },
        {
          kind: 'tip',
          body: '경계값(0, 빈 리스트, 최댓값)을 꼭 한 번씩 테스트해 보면 숨은 버그를 다 잡을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'def win_rate(wins, games):\n    if games == 0: return 0\n    return wins * 100 // games\n\nprint(win_rate(3, 5), win_rate(0, 0))',
      expectedOutput: '60 0',
      notes: [
        { line: 2, text: '0판일 때 미리 0을 돌려줘 오류를 예방해요.' },
      ],
    },
    practice: {
      instruction:
        '아래 함수는 games가 0일 때 오류가 나요. games == 0이면 0을 돌려주도록 고쳐 80 0이 출력되게 해 보세요.',
      starterCode:
        'def win_rate(wins, games):\n    return wins * 100 // games\n\nprint(win_rate(4, 5), win_rate(0, 0))',
      missions: [
        { id: 'm1', label: 'games == 0일 때 0 반환하는 안전장치 추가하기' },
        { id: 'm2', label: '80 0 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert win_rate(4, 5) == 80 and win_rate(0, 0) == 0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '80 0',
          trim: true,
        },
      ],
      hints: [
        '2번째 줄 위에 games == 0을 확인하는 if 문을 넣어요.',
        'if games == 0: return 0 을 추가해 주세요.',
        '실행해서 오류 없이 80 0이 나오는지 확인해요!',
      ],
      solution:
        'def win_rate(wins, games):\n    if games == 0:\n        return 0\n    return wins * 100 // games\n\nprint(win_rate(4, 5), win_rate(0, 0))',
    },
  },
  {
    id: 'd293',
    day: 293,
    chapter: 10,
    week: 42,
    type: 'review',
    title: '챕터 10 총복습: 보물 줍기 미니 맵',
    goal: '격자 이동과 보물("G") 수집 카운트를 조합해 미니 탐험 라운드를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 광장(챕터 10)에서 배운 격자 이동, 충돌 판정, 상태 집계를 총복습해요! 지도 위를 걸으며 보물(`"G"`)을 만나면 주워 코인을 올리는 미니 탐험 코드를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🗺️',
          body: '보물 지도 위를 한 칸씩 걸으며 반짝이는 황금(G)을 쏙쏙 주워 담는 탐험 게임이에요!',
        },
        {
          kind: 'tip',
          body: '이미 주운 보물은 "."으로 바꾸거나 좌표를 set에 기록하면 중복으로 줍지 않아요.',
        },
      ],
    },
    example: {
      code: 'grid = [".G.", "..G"]\nx, y, gold = 0, 0, 0\nfor dx, dy in [(1, 0), (1, 0), (0, 1)]:\n    x += dx; y += dy\n    if grid[y][x] == "G": gold += 1',
      expectedOutput: '',
      notes: [
        { line: 5, text: '도착한 칸이 보물 "G"이면 gold를 1 올려요.' },
      ],
    },
    practice: {
      instruction:
        '경로 "RRD"를 따라 이동하며 보물("G")을 만날 때마다 gold를 10씩 더해 "보물 20골드!"를 출력해 보세요.',
      starterCode:
        'grid = [".G.", "..G"]\ndirs = {"R": (1, 0), "D": (0, 1)}\nx, y, gold = 0, 0, 0\nfor cmd in "RRD":\n    dx, dy = dirs[cmd]\n    x += dx; y += dy\n    if grid[y][x] == ____:\n        gold += 10\nprint(f"보물 {gold}골드!")',
      missions: [
        { id: 'm1', label: '보물 칸 "G" 판정 완성하기' },
        { id: 'm2', label: '보물 20골드! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'grid\\[y\\]\\[x\\]\\s*==\\s*["\']G["\']',
          message: 'grid[y][x] == "G" 로 보물 칸을 확인해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '보물 20골드!',
          trim: true,
        },
      ],
      hints: [
        '지도에서 보물을 표시하는 글자는 "G"예요.',
        '7번째 줄 빈칸에 "G"를 넣어 주세요.',
        '실행해서 보물 20골드!를 확인해요.',
      ],
      solution:
        'grid = [".G.", "..G"]\ndirs = {"R": (1, 0), "D": (0, 1)}\nx, y, gold = 0, 0, 0\nfor cmd in "RRD":\n    dx, dy = dirs[cmd]\n    x += dx; y += dy\n    if grid[y][x] == "G":\n        gold += 10\nprint(f"보물 {gold}골드!")',
    },
  },
  {
    id: 'd294',
    day: 294,
    chapter: 10,
    week: 42,
    type: 'project',
    title: '챕터 10 보스: 파이 던전 보물 탈출 게임',
    goal: '격자 지도, 벽 충돌, 보물 수집, 출구 탈출, 랭킹 보드를 모두 결합한 던전 게임을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 광장의 **챕터 10 보스 프로젝트**예요! 4×4 던전 지도에서 벽(`#`)을 피하고 보물(`G`)을 모아 출구(`E`)로 탈출하는 나만의 **파이 던전 탈출 게임**을 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎮',
          body: '이동 경로 명령어를 설계해 캐릭터를 던전 출구까지 안내하는 코딩 퍼즐 보스 게임이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 탐험가 이름이나 이동 경로(R/L/U/D) 중 한 곳만 바꿔 실행해도 보스 클리어 + 챕터 10 배지를 받아요!',
        },
      ],
    },
    example: {
      code: 'explorer = "파이"\nroute = "RRDDDR"\n\ndungeon = [\n    "..G#",\n    ".#..",\n    ".G.#",\n    "...E",\n]\ndirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y, gold = 0, 0, 0\ncollected = set()\nfor cmd in route:\n    dx, dy = dirs.get(cmd, (0, 0))\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 4 and 0 <= ny < 4 and dungeon[ny][nx] != "#":\n        x, y = nx, ny\n        if dungeon[y][x] == "G" and (x, y) not in collected:\n            collected.add((x, y))\n            gold += 50\nstatus = "🎉 던전 탈출 성공!" if dungeon[y][x] == "E" else "🧭 던전 탐험 중!"\nprint(f"🎮 {explorer} 위치: ({x}, {y}) · 획득 보물: {gold}골드")\nprint(status)',
      expectedOutput:
        '🎮 파이 위치: (3, 3) · 획득 보물: 50골드\n🎉 던전 탈출 성공!',
      notes: [
        { line: 16, text: '범위와 벽("#")을 검사해 안전하게 한 칸씩 이동해요.' },
        { line: 18, text: '집합 collected로 같은 보물을 두 번 줍지 않게 막아요.' },
      ],
    },
    practice: {
      instruction:
        '탐험가 이름이나 이동 경로(route)를 바꿔 던전 보물을 더 많이 모으며 탈출해 보세요!',
      starterCode:
        'explorer = "파이"\nroute = "RRDDDR"\n\ndungeon = [\n    "..G#",\n    ".#..",\n    ".G.#",\n    "...E",\n]\ndirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y, gold = 0, 0, 0\ncollected = set()\nfor cmd in route:\n    dx, dy = dirs.get(cmd, (0, 0))\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 4 and 0 <= ny < 4 and dungeon[ny][nx] != "#":\n        x, y = nx, ny\n        if dungeon[y][x] == "G" and (x, y) not in collected:\n            collected.add((x, y))\n            gold += 50\nstatus = "🎉 던전 탈출 성공!" if dungeon[y][x] == "E" else "🧭 던전 탐험 중!"\nprint(f"🎮 {explorer} 위치: ({x}, {y}) · 획득 보물: {gold}골드")\nprint(status)',
      missions: [
        { id: 'm1', label: '파이 던전 탈출 게임 오류 없이 실행하기' },
        { id: 'm2', label: '탐험가 이름이나 이동 경로를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 explorer를 내 이름으로 바꿔 보세요.',
        '2번째 줄 route를 "DDRDRR"이나 "RRDDLDRR"로 바꾸면 보물 100골드도 모을 수 있어요!',
        '한 곳 이상 바꾸고 실행하면 챕터 10 보스 클리어예요!',
      ],
      solution:
        'explorer = "루나"\nroute = "RRDDLDRR"\n\ndungeon = [\n    "..G#",\n    ".#..",\n    ".G.#",\n    "...E",\n]\ndirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y, gold = 0, 0, 0\ncollected = set()\nfor cmd in route:\n    dx, dy = dirs.get(cmd, (0, 0))\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 4 and 0 <= ny < 4 and dungeon[ny][nx] != "#":\n        x, y = nx, ny\n        if dungeon[y][x] == "G" and (x, y) not in collected:\n            collected.add((x, y))\n            gold += 50\nstatus = "🎉 던전 탈출 성공!" if dungeon[y][x] == "E" else "🧭 던전 탐험 중!"\nprint(f"🎮 {explorer} 위치: ({x}, {y}) · 획득 보물: {gold}골드")\nprint(status)',
    },
    project: {
      level: 'create',
      isBoss: true,
      baseCode:
        'explorer = "파이"\nroute = "RRDDDR"\n\ndungeon = [\n    "..G#",\n    ".#..",\n    ".G.#",\n    "...E",\n]\ndirs = {"R": (1, 0), "L": (-1, 0), "D": (0, 1), "U": (0, -1)}\nx, y, gold = 0, 0, 0\ncollected = set()\nfor cmd in route:\n    dx, dy = dirs.get(cmd, (0, 0))\n    nx, ny = x + dx, y + dy\n    if 0 <= nx < 4 and 0 <= ny < 4 and dungeon[ny][nx] != "#":\n        x, y = nx, ny\n        if dungeon[y][x] == "G" and (x, y) not in collected:\n            collected.add((x, y))\n            gold += 50\nstatus = "🎉 던전 탈출 성공!" if dungeon[y][x] == "E" else "🧭 던전 탐험 중!"\nprint(f"🎮 {explorer} 위치: ({x}, {y}) · 획득 보물: {gold}골드")\nprint(status)',
      remixSlots: [
        {
          line: 1,
          label: '탐험가 이름',
          options: ['루나', '별이', '아톰'],
        },
        {
          line: 2,
          label: '던전 이동 경로',
          options: ['RRDDLDRR', 'DDRDRR', 'DDDRRR'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '파이 던전 탈출 게임',
      },
    },
    reward: {
      badgeId: 'chapter-10',
      chestTier: 'chapter',
    },
  },
];
