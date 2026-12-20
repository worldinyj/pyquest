import type { Lesson } from '@/lib/schema';

export const week40Lessons: Lesson[] = [
  {
    id: 'd274',
    day: 274,
    chapter: 10,
    week: 40,
    type: 'learn',
    title: '달력 도구함: datetime과 요일 확인',
    goal: 'datetime 모듈의 date(연, 월, 일)로 날짜를 만들고 weekday()로 요일을 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`from datetime import date`를 불러오면 `date(2026, 5, 5)`처럼 날짜 객체를 만들 수 있어요! `weekday()`는 월요일을 `0`, 일요일을 `6`으로 알려 주어 요일 리스트와 짝지으면 한글 요일이 짠 나온답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📅',
          body: '어느 해 어느 날짜든 입력하면 달력을 펴서 무슨 요일인지 1초 만에 알려 주는 만년 달력이에요!',
        },
        {
          kind: 'tip',
          body: 'days = ["월", "화", "수", "목", "금", "토", "일"]에서 days[d.weekday()]로 요일을 꺼내요.',
        },
      ],
    },
    example: {
      code: 'from datetime import date\nd = date(2026, 5, 5)\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nprint(f"{d.month}월 {d.day}일 ({names[d.weekday()]})")',
      expectedOutput: '5월 5일 (화)',
      notes: [
        { line: 2, text: '2026년 5월 5일 어린이날 날짜를 만들었어요.' },
        { line: 4, text: 'weekday()가 1(화요일)을 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '2026년 12월 25일(크리스마스)의 요일을 구해 "12월 25일은 금요일!"을 출력해 보세요.',
      starterCode:
        'from datetime import date\nxmas = date(2026, 12, 25)\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nw = names[xmas.____()]\nprint(f"12월 25일은 {w}요일!")',
      missions: [
        { id: 'm1', label: 'xmas.weekday()로 요일 번호 구하기' },
        { id: 'm2', label: '12월 25일은 금요일! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'xmas\\.weekday\\s*\\(\\s*\\)',
          message: 'xmas.weekday()로 요일 인덱스를 구해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '12월 25일은 금요일!',
          trim: true,
        },
      ],
      hints: [
        '요일 번호(0=월~6=일)를 알려 주는 메서드는 weekday예요.',
        '4번째 줄 빈칸에 weekday를 넣어 주세요.',
        '실행해서 12월 25일은 금요일!을 확인해요.',
      ],
      solution:
        'from datetime import date\nxmas = date(2026, 12, 25)\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nw = names[xmas.weekday()]\nprint(f"12월 25일은 {w}요일!")',
    },
  },
  {
    id: 'd275',
    day: 275,
    chapter: 10,
    week: 40,
    type: 'learn',
    title: 'D-Day 계산하기: 두 날짜 빼기',
    goal: '두 date 객체를 뺀 결과의 days 속성으로 남은 일수(D-Day)를 정확히 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '파이썬에서는 날짜끼리 그냥 `-` 기호로 뺄 수 있어요! `(목표날짜 - 기준날짜)` 뒤에 `days`를 붙이면 윤년과 30·31일까지 자동으로 계산해 정확한 일수를 알려 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '⏳',
          body: '오늘부터 여름방학까지 달력 칸을 일일이 세지 않고 뺄셈 한 번으로 며칠 남았는지 구하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'diff = target - start 뒤에 diff.days 를 쓰면 정수 일수가 나와요.',
        },
      ],
    },
    example: {
      code: 'from datetime import date\nstart = date(2026, 5, 1)\ntarget = date(2026, 5, 21)\nprint(f"D-{(target - start).days}")',
      expectedOutput: 'D-20',
      notes: [
        { line: 4, text: '두 날짜의 차이를 일(day) 숫자로 꺼내요.' },
      ],
    },
    practice: {
      instruction:
        '2026년 7월 1일부터 7월 25일(방학식)까지 남은 일수를 구해 "방학까지 24일!"을 출력해 보세요.',
      starterCode:
        'from datetime import date\ntoday = date(2026, 7, 1)\nvacation = date(2026, 7, 25)\nleft = (vacation - today).____\nprint(f"방학까지 {left}일!")',
      missions: [
        { id: 'm1', label: '날짜 차이의 .days 속성 사용하기' },
        { id: 'm2', label: '방학까지 24일! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: '\\.days\\b',
          message: '(vacation - today).days 로 남은 일수를 꺼내 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '방학까지 24일!',
          trim: true,
        },
      ],
      hints: [
        '날짜 차이에서 일수 숫자를 꺼내는 이름은 days예요.',
        '4번째 줄 빈칸에 days를 넣어 주세요.',
        '실행해서 방학까지 24일!을 확인해요.',
      ],
      solution:
        'from datetime import date\ntoday = date(2026, 7, 1)\nvacation = date(2026, 7, 25)\nleft = (vacation - today).days\nprint(f"방학까지 {left}일!")',
    },
  },
  {
    id: 'd276',
    day: 276,
    chapter: 10,
    week: 40,
    type: 'learn',
    title: '100일 뒤 날짜 구하기: timedelta',
    goal: 'timedelta(days=n)을 날짜에 더해 n일 뒤의 기념일 날짜를 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '특정 날짜에서 30일 뒤나 100일 뒤가 몇 월 며칠인지 알고 싶을 때는 `timedelta(days=100)`을 더해 주세요! 달이 넘어가고 해가 바뀌어도 파이썬이 척척 정확히 계산해 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗓️',
          body: '오늘 날짜에 "+100일 타임머신"을 타고 미래 달력으로 점프하는 기능이에요!',
        },
        {
          kind: 'tip',
          body: '빼기(-)로 timedelta(days=7)을 쓰면 정확히 일주일 전 날짜도 구할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'from datetime import date, timedelta\nstart = date(2026, 3, 2)\nafter_100 = start + timedelta(days=100)\nprint(after_100)',
      expectedOutput: '2026-06-10',
      notes: [
        { line: 3, text: '3월 2일에서 100일 뒤인 6월 10일을 구해요.' },
      ],
    },
    practice: {
      instruction:
        '2026년 1월 1일에서 30일 뒤 날짜(2026-01-31)를 timedelta로 구해 출력해 보세요.',
      starterCode:
        'from datetime import date, timedelta\nfirst = date(2026, 1, 1)\nfuture = first + ____(days=30)\nprint(future)',
      missions: [
        { id: 'm1', label: 'timedelta(days=30) 더하기' },
        { id: 'm2', label: '2026-01-31 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'timedelta\\s*\\(\\s*days\\s*=\\s*30\\s*\\)',
          message: 'timedelta(days=30)을 더해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '2026-01-31',
          trim: true,
        },
      ],
      hints: [
        '기간(며칠)을 나타내는 클래스는 timedelta예요.',
        '3번째 줄 빈칸에 timedelta를 넣어 주세요.',
        '실행해서 2026-01-31이 나오는지 확인해요.',
      ],
      solution:
        'from datetime import date, timedelta\nfirst = date(2026, 1, 1)\nfuture = first + timedelta(days=30)\nprint(future)',
    },
  },
  {
    id: 'd277',
    day: 277,
    chapter: 10,
    week: 40,
    type: 'learn',
    title: '자동 개수 세기: collections Counter',
    goal: 'Counter로 리스트의 각 항목 개수를 한 줄에 세고 most_common()으로 1위를 찾을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`from collections import Counter`를 쓰면 반복문 없이도 리스트 안의 각 항목이 몇 번 나왔는지 한 줄에 세어 줘요! `most_common(1)`을 부르면 1등 항목과 표 수까지 바로 알려 준답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗳️',
          body: '반장 투표 용지 뭉치를 넣으면 1초 만에 후보별 표 수와 1등을 집계해 주는 전자 개표기예요!',
        },
        {
          kind: 'tip',
          body: 'most_common(2)는 상위 2개를 [(항목, 개수), ...] 리스트로 돌려줘요.',
        },
      ],
    },
    example: {
      code: 'from collections import Counter\nvotes = ["피자", "치킨", "피자", "떡볶이", "피자"]\nc = Counter(votes)\nprint(c.most_common(1))',
      expectedOutput: "[('피자', 3)]",
      notes: [
        { line: 3, text: '리스트를 넣기만 하면 모든 항목의 개수가 세어져요.' },
      ],
    },
    practice: {
      instruction:
        'Counter로 snacks 리스트에서 가장 인기 있는 간식 1위 이름과 횟수("딸기 3표")를 출력해 보세요.',
      starterCode:
        'from collections import Counter\nsnacks = ["딸기", "포도", "딸기", "사과", "딸기"]\ntop_name, top_cnt = ____(snacks).most_common(1)[0]\nprint(f"{top_name} {top_cnt}표")',
      missions: [
        { id: 'm1', label: 'Counter(snacks) 사용하기' },
        { id: 'm2', label: '딸기 3표 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'Counter\\s*\\(\\s*snacks\\s*\\)',
          message: 'Counter(snacks)로 개수를 세어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '딸기 3표',
          trim: true,
        },
      ],
      hints: [
        '자동 개수 세기 도구 이름은 Counter(대문자 C)예요.',
        '3번째 줄 빈칸에 Counter를 넣어 주세요.',
        '실행해서 딸기 3표가 나오는지 확인해요!',
      ],
      solution:
        'from collections import Counter\nsnacks = ["딸기", "포도", "딸기", "사과", "딸기"]\ntop_name, top_cnt = Counter(snacks).most_common(1)[0]\nprint(f"{top_name} {top_cnt}표")',
    },
  },
  {
    id: 'd278',
    day: 278,
    chapter: 10,
    week: 40,
    type: 'learn',
    title: '통계 도구함: statistics의 mean과 median',
    goal: 'statistics 모듈의 mean()(평균)과 median()(중앙값)으로 데이터 대표값을 구할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`import statistics`를 쓰면 평균 `mean()`과 크기순 한가운데 값인 **중앙값** `median()`을 한 줄로 구해요! 엄청 큰 값이 하나 끼어 있어도 중앙값은 흔들리지 않아 공정한 비교에 좋답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📏',
          body: '키 순서대로 5명을 세웠을 때 딱 가운데 3번째 친구의 키가 바로 중앙값(median)이에요!',
        },
        {
          kind: 'tip',
          body: 'from statistics import mean, median 으로 짧게 불러 쓰면 더 편해요.',
        },
      ],
    },
    example: {
      code: 'from statistics import mean, median\nnums = [10, 20, 30, 40, 100]\nprint(mean(nums), median(nums))',
      expectedOutput: '40 30',
      notes: [
        { line: 3, text: '평균은 40이지만 한가운데 값인 중앙값은 30이에요.' },
      ],
    },
    practice: {
      instruction:
        'scores = [70, 80, 90, 95, 100]의 평균과 중앙값을 statistics 모듈로 출력해 보세요.',
      starterCode:
        'from statistics import mean, median\nscores = [70, 80, 90, 95, 100]\nprint(____(scores), ____(scores))',
      missions: [
        { id: 'm1', label: 'mean(scores)와 median(scores) 호출하기' },
        { id: 'm2', label: '87 90 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'mean\\s*\\(\\s*scores\\s*\\)[\\s\\S]*median\\s*\\(\\s*scores\\s*\\)',
          message: 'mean(scores)와 median(scores)를 순서대로 써 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '87 90',
          trim: true,
        },
      ],
      hints: [
        '평균은 mean, 중앙값은 median이에요.',
        '첫 번째 빈칸에 mean, 두 번째 빈칸에 median을 넣어 주세요.',
        '실행해서 87 90이 나오는지 확인해요.',
      ],
      solution:
        'from statistics import mean, median\nscores = [70, 80, 90, 95, 100]\nprint(mean(scores), median(scores))',
    },
  },
  {
    id: 'd279',
    day: 279,
    chapter: 10,
    week: 40,
    type: 'review',
    title: '40주차 복습: 인기 동아리 투표 집계기',
    goal: 'Counter의 most_common(2)로 상위 2개 동아리와 표 수를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '40주차에 배운 표준 모듈(`datetime`, `Counter`, `statistics`)을 복습해요! 우리 반 동아리 희망 투표 리스트에서 상위 2개 인기 동아리를 뽑아 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏆',
          body: '투표 결과를 자동 집계해 1위와 2위 인기 동아리를 시상대에 올리는 거예요!',
        },
        {
          kind: 'tip',
          body: 'for club, cnt in Counter(votes).most_common(2): 로 1·2위를 차례대로 출력해요.',
        },
      ],
    },
    example: {
      code: 'from collections import Counter\nvotes = ["코딩", "축구", "코딩", "미술", "축구", "코딩"]\nfor k, v in Counter(votes).most_common(2):\n    print(f"{k}: {v}표")',
      expectedOutput: '코딩: 3표\n축구: 2표',
      notes: [
        { line: 3, text: '표가 많은 상위 2개만 순서대로 꺼내요.' },
      ],
    },
    practice: {
      instruction:
        'choices 리스트에서 가장 많이 뽑힌 상위 2개 색을 "파랑 3표", "초록 2표"로 출력해 보세요.',
      starterCode:
        'from collections import Counter\nchoices = ["파랑", "초록", "빨강", "파랑", "초록", "파랑"]\nfor color, cnt in Counter(choices).____(2):\n    print(f"{color} {cnt}표")',
      missions: [
        { id: 'm1', label: 'most_common(2)로 상위 2개 뽑기' },
        { id: 'm2', label: '파랑 3표와 초록 2표 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'most_common\\s*\\(\\s*2\\s*\\)',
          message: 'most_common(2)로 상위 2개를 뽑아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파랑 3표\n초록 2표',
          trim: true,
        },
      ],
      hints: [
        '가장 많은 항목 순으로 뽑는 메서드는 most_common이에요.',
        '3번째 줄 빈칸에 most_common을 넣어 주세요.',
        '실행해서 파랑 3표와 초록 2표를 확인해요.',
      ],
      solution:
        'from collections import Counter\nchoices = ["파랑", "초록", "빨강", "파랑", "초록", "파랑"]\nfor color, cnt in Counter(choices).most_common(2):\n    print(f"{color} {cnt}표")',
    },
  },
  {
    id: 'd280',
    day: 280,
    chapter: 10,
    week: 40,
    type: 'project',
    title: '놀이: 기념일·방학 D-Day 계산기',
    goal: 'date와 timedelta로 목표 날짜까지의 D-Day, 요일, 100일 기념일을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '40주차 놀이 데이예요! 기대되는 방학, 생일, 소풍 날짜까지 며칠 남았는지와 무슨 요일인지, 그리고 100일 뒤 기념일까지 알려 주는 **기념일 D-Day 계산기**를 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎉',
          body: '책상 위 디데이 탁상 달력처럼 중요한 날까지의 카운트다운을 멋지게 보여 줘요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 행사 이름이나 목표 월·일 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'event_name = "여름방학"\ntarget_month = 7\ntarget_day = 24\nfrom datetime import date, timedelta\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nbase = date(2026, 5, 1)\ntarget = date(2026, target_month, target_day)\ndiff = (target - base).days\nhundred = base + timedelta(days=100)\nprint(f"📅 {event_name}: {target} ({names[target.weekday()]}요일)")\nprint(f"⏳ 기준일({base})로부터 D-{diff}")\nprint(f"✨ 기준일 +100일: {hundred}")',
      expectedOutput:
        '📅 여름방학: 2026-07-24 (금요일)\n⏳ 기준일(2026-05-01)로부터 D-84\n✨ 기준일 +100일: 2026-08-09',
      notes: [
        { line: 8, text: '목표 날짜에서 기준일을 빼 D-Day를 계산해요.' },
        { line: 9, text: 'timedelta(days=100)으로 100일 기념일을 구해요.' },
      ],
    },
    practice: {
      instruction:
        '기대되는 행사 이름이나 목표 월·일을 바꿔 나만의 D-Day 계산기를 실행해 보세요.',
      starterCode:
        'event_name = "여름방학"\ntarget_month = 7\ntarget_day = 24\nfrom datetime import date, timedelta\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nbase = date(2026, 5, 1)\ntarget = date(2026, target_month, target_day)\ndiff = (target - base).days\nhundred = base + timedelta(days=100)\nprint(f"📅 {event_name}: {target} ({names[target.weekday()]}요일)")\nprint(f"⏳ 기준일({base})로부터 D-{diff}")\nprint(f"✨ 기준일 +100일: {hundred}")',
      missions: [
        { id: 'm1', label: 'D-Day 계산기 오류 없이 실행하기' },
        { id: 'm2', label: '행사 이름이나 날짜를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 event_name을 "가을 소풍"이나 "크리스마스"로 바꿔 보세요.',
        '2번째 줄 target_month를 10이나 12로 바꿔 보아도 좋아요.',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요!',
      ],
      solution:
        'event_name = "크리스마스"\ntarget_month = 12\ntarget_day = 25\nfrom datetime import date, timedelta\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nbase = date(2026, 5, 1)\ntarget = date(2026, target_month, target_day)\ndiff = (target - base).days\nhundred = base + timedelta(days=100)\nprint(f"📅 {event_name}: {target} ({names[target.weekday()]}요일)")\nprint(f"⏳ 기준일({base})로부터 D-{diff}")\nprint(f"✨ 기준일 +100일: {hundred}")',
    },
    project: {
      level: 'remix',
      baseCode:
        'event_name = "여름방학"\ntarget_month = 7\ntarget_day = 24\nfrom datetime import date, timedelta\nnames = ["월", "화", "수", "목", "금", "토", "일"]\nbase = date(2026, 5, 1)\ntarget = date(2026, target_month, target_day)\ndiff = (target - base).days\nhundred = base + timedelta(days=100)\nprint(f"📅 {event_name}: {target} ({names[target.weekday()]}요일)")\nprint(f"⏳ 기준일({base})로부터 D-{diff}")\nprint(f"✨ 기준일 +100일: {hundred}")',
      remixSlots: [
        {
          line: 1,
          label: '행사 이름',
          options: ['가을 소풍', '크리스마스', '겨울방학'],
        },
        {
          line: 2,
          label: '목표 월(5~12)',
          options: ['8', '10', '12'],
        },
        {
          line: 3,
          label: '목표 일(1~28)',
          options: ['15', '20', '25'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '기념일 D-Day 계산기',
      },
    },
  },
];
