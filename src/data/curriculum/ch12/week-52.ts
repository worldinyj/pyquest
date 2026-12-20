import type { Lesson } from '@/lib/schema';

export const week52Lessons: Lesson[] = [
  {
    id: 'd358',
    day: 358,
    chapter: 12,
    week: 52,
    type: 'learn',
    title: '1년 총정리 ①: 출력·변수·조건·반복 마스터',
    goal: '1~4장에서 배운 변수, 조건문, 반복문을 조합해 365일 학습 마일스톤을 한 번에 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '드디어 파이 탐험대의 마지막 주, 52주차에 도착했어요! 졸업식을 앞두고 1년 동안 배운 핵심 실력을 5일 동안 멋지게 총정리해 볼까요? 오늘은 1~4장의 출력·변수·조건·반복을 복습해요!',
        },
        {
          kind: 'analogy',
          emoji: '🌱',
          body: '인사의 숲부터 반복 폭포까지 걸어온 첫 4개월의 추억 앨범을 펼쳐 보는 시간이에요!',
        },
        {
          kind: 'tip',
          body: '조건문과 반복문을 합치면 원하는 배수만 골라 세거나 합계를 구할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'stars = 0\nfor day in range(1, 11):\n    if day % 2 == 0: stars += 3\n    else: stars += 2\nprint("누적 별:", stars)',
      expectedOutput: '누적 별: 25',
      notes: [
        { line: 3, text: '짝수 날은 3개, 홀수 날은 2개씩 별을 모았어요.' },
      ],
    },
    practice: {
      instruction:
        '1부터 20까지 숫자 중 3의 배수 또는 5의 배수의 총합을 구해 출력해 보세요.',
      starterCode:
        'total = 0\nfor n in range(1, 21):\n    if n % 3 == 0 or n % ____ == 0:\n        total += n\nprint("3·5의 배수 합:", total)',
      missions: [
        { id: 'm1', label: '3의 배수 또는 5의 배수 조건 완성하기' },
        { id: 'm2', label: '3·5의 배수 합: 98 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert total == 98',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3·5의 배수 합: 98',
          trim: true,
        },
      ],
      hints: [
        '5의 배수를 검사하려면 n % 5 == 0 조건을 써요.',
        '3번째 줄 빈칸에 5를 넣어 주세요.',
        '실행해서 합계 98이 나오는지 확인해요!',
      ],
      solution:
        'total = 0\nfor n in range(1, 21):\n    if n % 3 == 0 or n % 5 == 0:\n        total += n\nprint("3·5의 배수 합:", total)',
    },
  },
  {
    id: 'd359',
    day: 359,
    chapter: 12,
    week: 52,
    type: 'learn',
    title: '1년 총정리 ②: 리스트·딕셔너리·집합 마스터',
    goal: '5~6장의 자료구조 3형제를 조합해 중복 없는 태그별 빈도를 집계할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오늘은 5~6장에서 배운 **리스트·딕셔너리·집합**을 총정리해요! 리스트로 모으고, 집합으로 중복을 걸러 내고, 딕셔너리로 개수를 세는 3단 콤보는 실전 파이썬의 필수 기술이랍니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗂️',
          body: '리스트 시장과 사전 도서관에서 배운 정리 도구 세 가지를 한 번에 꺼내 쓰는 거예요!',
        },
        {
          kind: 'tip',
          body: 'counts[k] = counts.get(k, 0) + 1 패턴은 어디서든 바로 꺼내 쓸 수 있어요.',
        },
      ],
    },
    example: {
      code: 'tags = ["별", "코딩", "별", "게임", "코딩", "별"]\ncounts = {}\nfor t in tags: counts[t] = counts.get(t, 0) + 1\nprint("종류:", len(set(tags)), "1위:", max(counts, key=counts.get))',
      expectedOutput: '종류: 3 1위: 별',
      notes: [
        { line: 4, text: 'set()으로 종류 수를, max()로 최다 등장 태그를 뽑았어요.' },
      ],
    },
    practice: {
      instruction:
        '활동 목록에서 중복을 뺀 활동 종류 수와 가장 많이 등장한 활동을 출력해 보세요.',
      starterCode:
        'acts = ["그림", "게임", "그림", "퀴즈", "그림", "게임"]\ncounts = {}\nfor a in acts:\n    counts[a] = counts.get(a, 0) + 1\nuniq = len(____(acts))\ntop = max(counts, key=counts.get)\nprint(f"활동 {uniq}종 / 인기 1위: {top}({counts[top]}회)")',
      missions: [
        { id: 'm1', label: 'set(acts)로 중복 없는 활동 수 구하기' },
        { id: 'm2', label: '활동 3종 / 인기 1위: 그림(3회) 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert uniq == 3 and top == "그림"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '활동 3종 / 인기 1위: 그림(3회)',
          trim: true,
        },
      ],
      hints: [
        '리스트에서 중복을 제거하는 자료형은 set이에요.',
        '5번째 줄 빈칸에 set을 넣어 주세요.',
        '실행해서 "활동 3종 / 인기 1위: 그림(3회)"를 확인해요!',
      ],
      solution:
        'acts = ["그림", "게임", "그림", "퀴즈", "그림", "게임"]\ncounts = {}\nfor a in acts:\n    counts[a] = counts.get(a, 0) + 1\nuniq = len(set(acts))\ntop = max(counts, key=counts.get)\nprint(f"활동 {uniq}종 / 인기 1위: {top}({counts[top]}회)")',
    },
  },
  {
    id: 'd360',
    day: 360,
    chapter: 12,
    week: 52,
    type: 'learn',
    title: '1년 총정리 ③: 함수와 미니 터틀 마스터',
    goal: '7~8장의 함수와 미니 터틀을 결합해 별 깃발을 원하는 좌표에 그려 낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오늘은 7장 **함수**와 8장 **미니 터틀**을 총정리해요! 좌표와 크기를 매개변수로 받는 도형 함수를 만들어 두면, 단 몇 줄의 호출만으로 멋진 졸업 기념 별 깃발을 캔버스에 수놓을 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🚩',
          body: '함수 공방에서 만든 도형 도장을 거북이 화랑 도화지에 콕콕 찍어 작품을 완성하는 거예요!',
        },
        {
          kind: 'tip',
          body: '도형을 그리기 전 penup -> goto(x, y) -> pendown 순서로 이동하면 깔끔해요.',
        },
      ],
    },
    example: {
      code: 'import minituttle as t\ndef star(x, y, size, col):\n    t.penup(); t.goto(x, y); t.pendown(); t.color(col)\n    for _ in range(5): t.forward(size); t.right(144)\nstar(-70, 20, 50, "노랑"); star(20, 20, 50, "하늘")',
      expectedOutput: '',
      notes: [
        { line: 5, text: '함수 하나로 위치와 색이 다른 별 두 개를 그렸어요.' },
      ],
    },
    practice: {
      instruction:
        'draw_star(x, y, size, col) 함수를 완성해 3개의 별을 나란히 그리고 "별 3개 완성!"을 출력해 보세요.',
      starterCode:
        'import minituttle as t\ndef draw_star(x, y, size, col):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color(col); t.begin_fill()\n    for _ in range(5):\n        t.forward(size); t.right(____)\n    t.end_fill()\n\ndraw_star(-90, 10, 45, "노랑")\ndraw_star(-20, 30, 55, "분홍")\ndraw_star(55, 10, 45, "하늘")\nprint("별 3개 완성!")',
      missions: [
        { id: 'm1', label: '144도 회전으로 오각별 그리기' },
        { id: 'm2', label: '별 3개 완성! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'right\\s*\\(\\s*144\\s*\\)',
          message: '오각별은 right(144)로 회전해야 해요!',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별 3개 완성!',
          trim: true,
        },
      ],
      hints: [
        '오각별의 회전 각도는 144도예요.',
        '6번째 줄 빈칸에 144를 넣어 주세요.',
        '실행해서 알록달록 별 3개를 감상해요!',
      ],
      solution:
        'import minituttle as t\ndef draw_star(x, y, size, col):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.color(col); t.begin_fill()\n    for _ in range(5):\n        t.forward(size); t.right(144)\n    t.end_fill()\n\ndraw_star(-90, 10, 45, "노랑")\ndraw_star(-20, 30, 55, "분홍")\ndraw_star(55, 10, 45, "하늘")\nprint("별 3개 완성!")',
    },
  },
  {
    id: 'd361',
    day: 361,
    chapter: 12,
    week: 52,
    type: 'learn',
    title: '1년 총정리 ④: 문자열·모듈·게임 로직 마스터',
    goal: '9~10장의 문자열 파싱과 random 시드 모듈을 결합해 미니 퀴즈 출제기를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '오늘은 9장 **문자열·데이터**와 10장 **모듈·게임**을 총정리해요! 쉼표로 구분된 문제 은행 문자열을 파싱하고 `random` 시드로 문제를 뽑아내는 미니 퀴즈 엔진을 뚝딱 만들어 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎲',
          body: '글자 암호소의 해독 도구와 게임 광장의 주사위를 합쳐 미니 퀴즈 기계를 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: 'random.seed(번호)를 쓰면 무작위 추첨 결과도 언제든 똑같이 재현할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'import random\nrandom.seed(1)\nbank = [row.split(":") for row in "3+4:7,5*6:30,9-2:7".split(",")]\nq, a = random.choice(bank)\nprint(f"문제 {q} = {a}")',
      expectedOutput: '문제 3+4 = 7',
      notes: [
        { line: 3, text: '쉼표와 콜론으로 문제와 정답 쌍을 깔끔하게 분리했어요.' },
      ],
    },
    practice: {
      instruction:
        'random.seed(2)로 고정한 뒤 쉼표·콜론 문자열에서 문제 1개를 뽑아 "출제: 6+9 (정답 15)"을 출력해 보세요.',
      starterCode:
        'import random\nrandom.seed(2)\nraw = "6+9:15,8*7:56,12-5:7"\nbank = [item.split(":") for item in raw.split(____)]\nq, a = random.choice(bank)\nprint(f"출제: {q} (정답 {a})")',
      missions: [
        { id: 'm1', label: '쉼표(",") 기준으로 문제 목록 나누기' },
        { id: 'm2', label: '출제: 6+9 (정답 15) 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert len(bank) == 3 and q == "6+9" and a == "15"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '출제: 6+9 (정답 15)',
          trim: true,
        },
      ],
      hints: [
        '각 문제는 쉼표(",")로 구분되어 있어요.',
        '4번째 줄 빈칸에 ","를 넣어 주세요.',
        '실행해서 뽑힌 퀴즈와 정답을 확인해요!',
      ],
      solution:
        'import random\nrandom.seed(2)\nraw = "6+9:15,8*7:56,12-5:7"\nbank = [item.split(":") for item in raw.split(",")]\nq, a = random.choice(bank)\nprint(f"출제: {q} (정답 {a})")',
    },
  },
  {
    id: 'd362',
    day: 362,
    chapter: 12,
    week: 52,
    type: 'learn',
    title: '1년 총정리 ⑤: 클래스·디버깅·알고리즘 마스터',
    goal: '11~12장의 클래스와 assert 테스트를 조합해 졸업 탐험가 카드를 검증할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '총정리 마지막 날은 11~12장의 **클래스·디버깅·알고리즘**이에요! 탐험가 프로필 클래스를 만들고 `assert`로 스스로 버그가 없는지 검증하는 프로 개발자의 습관을 익혀 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎓',
          body: '졸업 시험 답안지를 내기 전에 스스로 검산 도장을 꾹 찍어 완벽함을 증명하는 거예요!',
        },
        {
          kind: 'tip',
          body: '클래스의 __str__ 메서드를 정의하면 print(객체)만으로 멋진 프로필을 출력할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'class Explorer:\n    def __init__(self, name, days): self.name, self.days = name, days\n    def __str__(self): return f"{self.name}({self.days}일 탐험)"\ne = Explorer("파이", 362)\nassert e.days == 362; print(e)',
      expectedOutput: '파이(362일 탐험)',
      notes: [
        { line: 5, text: 'assert 검증을 통과한 뒤 객체를 바로 출력했어요.' },
      ],
    },
    practice: {
      instruction:
        'Explorer 클래스의 progress() 메서드가 완료율(days / 365 * 100의 반올림)을 반환하도록 완성하고 검증해 보세요.',
      starterCode:
        'class Explorer:\n    def __init__(self, name, days):\n        self.name = name\n        self.days = days\n    def progress(self):\n        return round(self.days / ____ * 100, 1)\n\ne = Explorer("파이", 362)\nassert e.progress() == 99.2\nprint(f"{e.name} 탐험률: {e.progress()}%")',
      missions: [
        { id: 'm1', label: '365일 기준 완료율 계산하기' },
        { id: 'm2', label: '파이 탐험률: 99.2% 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert e.progress() == 99.2 and Explorer("졸업", 365).progress() == 100.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이 탐험률: 99.2%',
          trim: true,
        },
      ],
      hints: [
        '전체 커리큘럼 일수는 365일이에요.',
        '6번째 줄 빈칸에 365를 넣어 주세요.',
        '실행해서 99.2%가 출력되는지 확인해요!',
      ],
      solution:
        'class Explorer:\n    def __init__(self, name, days):\n        self.name = name\n        self.days = days\n    def progress(self):\n        return round(self.days / 365 * 100, 1)\n\ne = Explorer("파이", 362)\nassert e.progress() == 99.2\nprint(f"{e.name} 탐험률: {e.progress()}%")',
    },
  },
  {
    id: 'd363',
    day: 363,
    chapter: 12,
    week: 52,
    type: 'review',
    title: '52주차 복습: 파이 마스터 최종 리허설',
    goal: '12개 챕터 완주 기록을 집계하고 졸업 준비 완료 상태를 점검할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '이제 보스 쇼케이스와 대망의 365일 졸업식까지 단 이틀 남았어요! 12개 챕터 배지를 모두 모았는지 확인하고, 내 코딩 모험의 핵심 통계를 정리하는 최종 리허설을 해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎺',
          body: '졸업 연주회 전날, 무대에 오르기 전에 악기와 악보를 마지막으로 점검하는 총리허설이에요!',
        },
        {
          kind: 'tip',
          body: 'all(done)으로 12개 챕터가 모두 True인지 한 번에 확인할 수 있어요.',
        },
      ],
    },
    example: {
      code: 'chapters = [True] * 12\nready = all(chapters)\nprint("12챕터 완주:", ready, "총:", len(chapters))',
      expectedOutput: '12챕터 완주: True 총: 12',
      notes: [
        { line: 2, text: 'all()은 리스트의 모든 값이 참일 때만 True를 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '12개 챕터의 별점 리스트에서 총 별 개수와 평균 별점(소수 1자리)을 계산해 출력해 보세요.',
      starterCode:
        'stars = [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]\ntotal = ____(stars)\navg = round(total / len(stars), 1)\nprint(f"12챕터 총 별 {total}개 / 평균 {avg}점 / 졸업 준비 완료!")',
      missions: [
        { id: 'm1', label: 'sum(stars)로 총 별 개수 구하기' },
        { id: 'm2', label: '12챕터 총 별 36개 / 평균 3.0점 / 졸업 준비 완료! 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert total == 36 and avg == 3.0',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '12챕터 총 별 36개 / 평균 3.0점 / 졸업 준비 완료!',
          trim: true,
        },
      ],
      hints: [
        '리스트 숫자를 모두 더하는 내장 함수는 sum이에요.',
        '2번째 줄 빈칸에 sum을 넣어 주세요.',
        '실행해서 졸업 준비 완료 메시지를 확인해요!',
      ],
      solution:
        'stars = [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]\ntotal = sum(stars)\navg = round(total / len(stars), 1)\nprint(f"12챕터 총 별 {total}개 / 평균 {avg}점 / 졸업 준비 완료!")',
    },
  },
  {
    id: 'd364',
    day: 364,
    chapter: 12,
    week: 52,
    type: 'project',
    title: '챕터 12 보스: 파이 마스터 종합 포트폴리오 쇼케이스',
    goal: '클래스·데이터 집계·미니 터틀 엠블럼을 하나로 통합한 파이 마스터 종합 포트폴리오를 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '드디어 12장 보스 프로젝트예요! 1년 동안 만든 5개의 종합 프로젝트를 `Portfolio` 클래스로 정리하고, 미니 터틀로 빛나는 **파이 마스터 황금 엠블럼**까지 함께 그려 내는 최종 쇼케이스를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏆',
          body: '졸업 전시회 중앙 무대에 내 대표 작품 목록과 빛나는 엠블럼을 멋지게 전시하는 순간이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 탐험가 이름, 대표 작품 이름, 엠블럼 색 중 한 곳만 바꿔 실행해도 챕터 12 배지를 받아요!',
        },
      ],
    },
    example: {
      code: 'explorer = "파이탐험가"\nfavorite = "졸업의 성 미니 RPG"\nemblem_color = "노랑"\nimport minituttle as t\nclass Portfolio:\n    def __init__(self, owner, works): self.owner, self.works = owner, works\n    def summary(self): return f"🏆 {self.owner}의 파이 마스터 포트폴리오 ({len(self.works)}작품)"\np = Portfolio(explorer, ["학급 성적표", "용돈 기입장", "우주 만다라", favorite, "알고리즘 챌린지"])\nt.color(emblem_color); t.pensize(3)\nfor _ in range(8):\n    t.circle(42); t.right(45)\nprint(p.summary())\nprint("⭐ 최애 대표작:", favorite)',
      expectedOutput:
        '🏆 파이탐험가의 파이 마스터 포트폴리오 (5작품)\n⭐ 최애 대표작: 졸업의 성 미니 RPG',
      notes: [
        { line: 5, text: 'Portfolio 클래스로 12장 종합 프로젝트 5편을 정리했어요.' },
        { line: 10, text: '8겹 회전 원으로 파이 마스터 엠블럼을 캔버스에 그려요.' },
      ],
    },
    practice: {
      instruction:
        '탐험가 이름, 최애 대표작, 엠블럼 색을 내 취향대로 바꿔 파이 마스터 종합 포트폴리오 쇼케이스를 완성해 보세요.',
      starterCode:
        'explorer = "파이탐험가"\nfavorite = "졸업의 성 미니 RPG"\nemblem_color = "노랑"\nimport minituttle as t\nclass Portfolio:\n    def __init__(self, owner, works): self.owner, self.works = owner, works\n    def summary(self): return f"🏆 {self.owner}의 파이 마스터 포트폴리오 ({len(self.works)}작품)"\np = Portfolio(explorer, ["학급 성적표", "용돈 기입장", "우주 만다라", favorite, "알고리즘 챌린지"])\nt.color(emblem_color); t.pensize(3)\nfor _ in range(8):\n    t.circle(42); t.right(45)\nprint(p.summary())\nprint("⭐ 최애 대표작:", favorite)',
      missions: [
        { id: 'm1', label: '종합 포트폴리오 쇼케이스 오류 없이 실행하기' },
        { id: 'm2', label: '탐험가 이름·대표작·엠블럼 색을 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 explorer를 내 닉네임으로 바꿔 보세요.',
        '2~3번째 줄 favorite과 emblem_color를 마음에 드는 작품과 색으로 골라 보세요!',
        '한 곳 이상 바꾸고 실행하면 챕터 12 보스 배지를 받을 수 있어요.',
      ],
      solution:
        'explorer = "별빛코더"\nfavorite = "우주 만다라 아트"\nemblem_color = "하늘"\nimport minituttle as t\nclass Portfolio:\n    def __init__(self, owner, works): self.owner, self.works = owner, works\n    def summary(self): return f"🏆 {self.owner}의 파이 마스터 포트폴리오 ({len(self.works)}작품)"\np = Portfolio(explorer, ["학급 성적표", "용돈 기입장", "우주 만다라", favorite, "알고리즘 챌린지"])\nt.color(emblem_color); t.pensize(3)\nfor _ in range(8):\n    t.circle(42); t.right(45)\nprint(p.summary())\nprint("⭐ 최애 대표작:", favorite)',
    },
    reward: {
      badgeId: 'chapter-12',
      chestTier: 'chapter',
    },
    project: {
      level: 'create',
      baseCode:
        'explorer = "파이탐험가"\nfavorite = "졸업의 성 미니 RPG"\nemblem_color = "노랑"\nimport minituttle as t\nclass Portfolio:\n    def __init__(self, owner, works): self.owner, self.works = owner, works\n    def summary(self): return f"🏆 {self.owner}의 파이 마스터 포트폴리오 ({len(self.works)}작품)"\np = Portfolio(explorer, ["학급 성적표", "용돈 기입장", "우주 만다라", favorite, "알고리즘 챌린지"])\nt.color(emblem_color); t.pensize(3)\nfor _ in range(8):\n    t.circle(42); t.right(45)\nprint(p.summary())\nprint("⭐ 최애 대표작:", favorite)',
      remixSlots: [
        {
          line: 1,
          label: '탐험가 닉네임',
          options: ['별빛코더', '미래개발자', '파이마스터'],
        },
        {
          line: 2,
          label: '최애 대표작',
          options: ['우주 만다라 아트', '스마트 학급 성적표', '파이 펫 목장'],
        },
        {
          line: 3,
          label: '엠블럼 색깔',
          options: ['하늘', '보라', '분홍'],
        },
      ],
      showcase: {
        kind: 'canvas',
        title: '파이 마스터 포트폴리오',
      },
      isBoss: true,
    },
  },
];
