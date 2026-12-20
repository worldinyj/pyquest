import type { Lesson } from '@/lib/schema';

export const week47Lessons: Lesson[] = [
  {
    id: 'd323',
    day: 323,
    chapter: 12,
    week: 47,
    type: 'learn',
    title: '프로젝트 1 ①: 학생 성적표 클래스 설계',
    goal: '학생 이름과 과목별 점수 딕셔너리를 저장하는 Student 클래스와 평균 메서드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '드디어 졸업의 성(챕터 12)에 도착했어요! 첫 번째 종합 프로젝트로 학생 이름과 과목 점수를 관리하는 `Student` 클래스를 설계해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏫',
          body: '학생마다 국어·수학·코딩 점수가 적힌 개인 성적표 카드를 객체로 만드는 거예요!',
        },
        {
          kind: 'tip',
          body: 'sum(self.scores.values()) // len(self.scores) 로 모든 과목의 정수 평균을 구해요.',
        },
      ],
    },
    example: {
      code: 'class Student:\n    def __init__(self, name, scores): self.name = name; self.scores = scores\n    def avg(self): return sum(self.scores.values()) // len(self.scores)\ns = Student("파이", {"국어": 90, "수학": 100})\nprint(s.name, s.avg())',
      expectedOutput: '파이 95',
      notes: [
        { line: 3, text: '딕셔너리 값들의 합을 과목 수로 나누어 평균을 구해요.' },
      ],
    },
    practice: {
      instruction:
        '과목 점수 딕셔너리의 총점(total)과 평균(avg)을 돌려주는 Student 클래스를 완성해 보세요.',
      starterCode:
        'class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def total(self):\n        return sum(self.scores.____())\n    def avg(self):\n        return self.total() // len(self.scores)\n\ns = Student("별이", {"국어": 85, "수학": 95, "코딩": 90})\nprint(s.total(), s.avg())',
      missions: [
        { id: 'm1', label: 'self.scores.values()로 총점 구하기' },
        { id: 'm2', label: '270 90 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 't = Student("a", {"국": 80, "수": 100}); assert t.total() == 180 and t.avg() == 90',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '270 90',
          trim: true,
        },
      ],
      hints: [
        '딕셔너리에서 점수(값)만 모두 꺼내는 메서드는 values예요.',
        '6번째 줄 빈칸에 values를 넣어 주세요.',
        '실행해서 270 90이 나오는지 확인해요!',
      ],
      solution:
        'class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def total(self):\n        return sum(self.scores.values())\n    def avg(self):\n        return self.total() // len(self.scores)\n\ns = Student("별이", {"국어": 85, "수학": 95, "코딩": 90})\nprint(s.total(), s.avg())',
    },
  },
  {
    id: 'd324',
    day: 324,
    chapter: 12,
    week: 47,
    type: 'learn',
    title: '프로젝트 1 ②: 가장 잘한 과목 찾기',
    goal: 'max(scores, key=scores.get)으로 학생의 최고점 과목 이름을 찾는 메서드를 만들 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '학생의 점수 딕셔너리에서 가장 자신 있는 과목을 찾으려면 `max(딕셔너리, key=값꺼내기)`를 써요! `best_subject()` 메서드를 추가해 두면 학생별 강점을 바로 알려 줄 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🌟',
          body: '성적표에서 제일 높은 점수를 받은 과목에 금별 스티커를 붙여 주는 도우미예요!',
        },
        {
          kind: 'tip',
          body: 'max(self.scores, key=self.scores.get)은 가장 큰 값을 가진 과목 이름(키)을 돌려줘요.',
        },
      ],
    },
    example: {
      code: 'class Student:\n    def __init__(self, s): self.scores = s\n    def best(self): return max(self.scores, key=self.scores.get)\nprint(Student({"국어": 88, "코딩": 99, "수학": 92}).best())',
      expectedOutput: '코딩',
      notes: [
        { line: 3, text: '가장 높은 점수를 받은 과목 키를 돌려줘요.' },
      ],
    },
    practice: {
      instruction:
        '최고점 과목 이름과 그 점수를 튜플로 돌려주는 best_subject() 메서드를 완성해 보세요.',
      starterCode:
        'class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def best_subject(self):\n        sub = max(self.scores, key=self.scores.____)\n        return sub, self.scores[sub]\n\ns = Student("파이", {"국어": 85, "과학": 98, "영어": 90})\nprint(s.best_subject())',
      missions: [
        { id: 'm1', label: 'self.scores.get을 기준으로 최고 과목 찾기' },
        { id: 'm2', label: "('과학', 98) 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert Student("a", {"국": 70, "수": 95}).best_subject() == ("수", 95)',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "('과학', 98)",
          trim: true,
        },
      ],
      hints: [
        '키로 점수를 꺼내는 딕셔너리 메서드는 get이에요.',
        '6번째 줄 빈칸에 get을 넣어 주세요.',
        '실행해서 (\'과학\', 98)을 확인해요!',
      ],
      solution:
        'class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def best_subject(self):\n        sub = max(self.scores, key=self.scores.get)\n        return sub, self.scores[sub]\n\ns = Student("파이", {"국어": 85, "과학": 98, "영어": 90})\nprint(s.best_subject())',
    },
  },
  {
    id: 'd325',
    day: 325,
    chapter: 12,
    week: 47,
    type: 'learn',
    title: '프로젝트 1 ③: CSV 데이터를 객체 리스트로',
    goal: 'CSV 문자열을 파싱해 Student 객체 리스트로 변환하는 함수를 작성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 줄 CSV 텍스트를 `splitlines()`와 `split(",")`으로 읽으면서 매 줄마다 `Student` 객체를 만들어 리스트에 담아요! 이렇게 텍스트 데이터를 객체로 바꾸면 다루기가 훨씬 편해진답니다.',
        },
        {
          kind: 'analogy',
          emoji: '🗂️',
          body: '종이 명단(CSV)을 한 줄씩 스캔해 디지털 학생 카드(객체) 묶음으로 자동 등록하는 거예요!',
        },
        {
          kind: 'tip',
          body: '파싱 전담 함수 load_students(csv_text)를 따로 만들면 프로그램 구조가 깔끔해져요.',
        },
      ],
    },
    example: {
      code: 'class Student:\n    def __init__(self, n, sc): self.name = n; self.score = sc\nraw = "파이,95\\n별이,100"\ncls = [Student(a, int(b)) for a, b in (r.split(",") for r in raw.splitlines())]\nprint(len(cls), cls[1].name)',
      expectedOutput: '2 별이',
      notes: [
        { line: 4, text: '각 CSV 줄을 Student 객체로 바로 변환했어요.' },
      ],
    },
    practice: {
      instruction:
        'CSV 문자열을 읽어 Student 객체 리스트를 반환하는 parse_class(raw) 함수를 완성해 보세요.',
      starterCode:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n\ndef parse_class(raw):\n    out = []\n    for line in raw.splitlines():\n        name, sc = line.split(",")\n        out.append(Student(name, ____(sc)))\n    return out\n\ngroup = parse_class("민수,88\\n서연,96\\n지우,92")\nprint(len(group), group[1].score)',
      missions: [
        { id: 'm1', label: 'int(sc)로 정수 변환해 Student 생성하기' },
        { id: 'm2', label: '3 96 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'g = parse_class("가,70\\n나,80"); assert len(g) == 2 and g[0].score == 70 and g[1].name == "나"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '3 96',
          trim: true,
        },
      ],
      hints: [
        '문자열 점수를 정수로 바꾸는 함수는 int예요.',
        '8번째 줄 빈칸에 int를 넣어 주세요.',
        '실행해서 3 96이 나오는지 확인해요!',
      ],
      solution:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n\ndef parse_class(raw):\n    out = []\n    for line in raw.splitlines():\n        name, sc = line.split(",")\n        out.append(Student(name, int(sc)))\n    return out\n\ngroup = parse_class("민수,88\\n서연,96\\n지우,92")\nprint(len(group), group[1].score)',
    },
  },
  {
    id: 'd326',
    day: 326,
    chapter: 12,
    week: 47,
    type: 'learn',
    title: '프로젝트 1 ④: 학급 석차와 등급 부여하기',
    goal: 'Student 객체 리스트를 점수순으로 정렬하고 enumerate(1)로 등수와 등급을 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '`sorted()`에 `reverse=True` 옵션을 주면 점수가 높은 순서대로 줄 세울 수 있고, `enumerate(목록, 1)`로 1등부터 등수를 붙여요! 점수 기준에 따라 A·B·C 등급까지 매겨 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🏅',
          body: '반 친구들을 점수순으로 줄 세우고 1위, 2위, 3위 이름표와 등급 도장을 찍어 주는 거예요!',
        },
        {
          kind: 'tip',
          body: 'grade 메서드를 클래스 안에 넣으면 학생 객체 스스로 자기 등급("A"/"B"/"C")을 알려 줘요.',
        },
      ],
    },
    example: {
      code: 'class S:\n    def __init__(self, n, sc): self.n = n; self.sc = sc\n    def grade(self): return "A" if self.sc >= 90 else "B"\nfor i, s in enumerate(sorted([S("파이", 85), S("별이", 95)], key=lambda x: x.sc, reverse=True), 1):\n    print(f"{i}위 {s.n}({s.grade()})")',
      expectedOutput: '1위 별이(A)\n2위 파이(B)',
      notes: [
        { line: 4, text: '내림차순 정렬과 1부터 시작하는 enumerate를 조합했어요.' },
      ],
    },
    practice: {
      instruction:
        '90 이상 "A", 80 이상 "B", 나머지 "C"를 돌려주는 grade(self) 메서드를 완성해 1~3위를 출력해 보세요.',
      starterCode:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n    def grade(self):\n        if self.score >= 90: return "A"\n        elif self.score >= ____: return "B"\n        return "C"\n\nsts = [Student("민수", 75), Student("서연", 94), Student("지우", 84)]\nfor r, s in enumerate(sorted(sts, key=lambda x: x.score, reverse=True), 1):\n    print(f"{r}위 {s.name}:{s.grade()}")',
      missions: [
        { id: 'm1', label: 'B 등급 기준 80 완성하기' },
        { id: 'm2', label: '1위 서연:A, 2위 지우:B, 3위 민수:C 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert Student("a", 90).grade() == "A" and Student("b", 80).grade() == "B" and Student("c", 79).grade() == "C"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '1위 서연:A\n2위 지우:B\n3위 민수:C',
          trim: true,
        },
      ],
      hints: [
        'B 등급은 80점 이상이에요.',
        '5번째 줄 빈칸에 80을 넣어 주세요.',
        '실행해서 1~3위 성적표를 확인해요!',
      ],
      solution:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n    def grade(self):\n        if self.score >= 90: return "A"\n        elif self.score >= 80: return "B"\n        return "C"\n\nsts = [Student("민수", 75), Student("서연", 94), Student("지우", 84)]\nfor r, s in enumerate(sorted(sts, key=lambda x: x.score, reverse=True), 1):\n    print(f"{r}위 {s.name}:{s.grade()}")',
    },
  },
  {
    id: 'd327',
    day: 327,
    chapter: 12,
    week: 47,
    type: 'learn',
    title: '프로젝트 1 ⑤: 성적표 막대그래프 출력 메서드',
    goal: 'Student 클래스에 점수 막대그래프 문자열을 만들어 주는 chart_line() 메서드를 추가할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '클래스에 `chart_line(self)` 메서드를 추가하면 각 학생의 점수를 `■` 막대그래프로 보기 좋게 출력할 수 있어요! 이름, 막대, 점수 숫자를 한 줄로 정돈해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📈',
          body: '학생 카드마다 자기 점수를 한눈에 보여 주는 가로 막대 차트를 그려 주는 인쇄 버튼이에요!',
        },
        {
          kind: 'tip',
          body: 'bar = "■" * (self.score // 10) 으로 10점마다 한 칸씩 막대를 그려요.',
        },
      ],
    },
    example: {
      code: 'class Student:\n    def __init__(self, n, sc): self.n = n; self.sc = sc\n    def chart(self): return f"{self.n} | {\'■\' * (self.sc // 10)} ({self.sc})"\nprint(Student("파이", 80).chart())',
      expectedOutput: '파이 | ■■■■■■■■ (80)',
      notes: [
        { line: 3, text: '80점을 10으로 나눈 8칸 막대를 만들어요.' },
      ],
    },
    practice: {
      instruction:
        '점수를 20으로 나눈 몫만큼 "★"를 그려 f"{self.name}: {bar}"를 돌려주는 star_line() 메서드를 완성해 보세요.',
      starterCode:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n    def star_line(self):\n        bar = "★" * (self.score // ____)\n        return f"{self.name}: {bar}"\n\nprint(Student("파이", 100).star_line())\nprint(Student("코코", 60).star_line())',
      missions: [
        { id: 'm1', label: '20점당 별 1개 계산하기' },
        { id: 'm2', label: '파이: ★★★★★ 와 코코: ★★★ 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'pyAssert',
          code: 'assert Student("a", 100).star_line() == "a: ★★★★★" and Student("b", 60).star_line() == "b: ★★★"',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이: ★★★★★\n코코: ★★★',
          trim: true,
        },
      ],
      hints: [
        '100점은 별 5개, 60점은 별 3개가 되려면 20으로 나눠요.',
        '4번째 줄 빈칸에 20을 넣어 주세요.',
        '실행해서 별 막대를 확인해요!',
      ],
      solution:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n    def star_line(self):\n        bar = "★" * (self.score // 20)\n        return f"{self.name}: {bar}"\n\nprint(Student("파이", 100).star_line())\nprint(Student("코코", 60).star_line())',
    },
  },
  {
    id: 'd328',
    day: 328,
    chapter: 12,
    week: 47,
    type: 'review',
    title: '47주차 복습: 학급 평균과 1등 리포트',
    goal: 'Student 객체 리스트에서 학급 평균 점수와 1등 학생 이름을 한 번에 계산해 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '47주차에 만든 `Student` 클래스 기능을 모두 합쳐 복습해요! 학급 전체의 평균 점수와 1등 학생을 뽑아 요약 리포트를 출력해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📋',
          body: '담임 선생님 책상 위에 올려 두는 학급 성적 요약 보고서를 파이썬이 1초 만에 만들어 줘요!',
        },
        {
          kind: 'tip',
          body: 'sum(s.score for s in group) // len(group) 로 학급 전체 평균을 구해요.',
        },
      ],
    },
    example: {
      code: 'class S:\n    def __init__(self, n, sc): self.n = n; self.sc = sc\ng = [S("파이", 90), S("별이", 100), S("코코", 80)]\navg = sum(s.sc for s in g) // len(g)\nprint(f"평균 {avg}, 1등 {max(g, key=lambda x: x.sc).n}")',
      expectedOutput: '평균 90, 1등 별이',
      notes: [
        { line: 5, text: '평균과 1등 학생을 한 줄에 요약해요.' },
      ],
    },
    practice: {
      instruction:
        '학급 평균과 1등 학생 이름을 구해 "평균 85점 · 1등 서연"을 출력해 보세요.',
      starterCode:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n\ngroup = [Student("민수", 75), Student("서연", 95), Student("지우", 85)]\navg = sum(s.score for s in group) // len(group)\ntop = max(group, key=lambda s: ____)\nprint(f"평균 {avg}점 · 1등 {top.name}")',
      missions: [
        { id: 'm1', label: 'lambda s: s.score 기준으로 1등 찾기' },
        { id: 'm2', label: '평균 85점 · 1등 서연 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'lambda\\s+s\\s*:\\s*s\\.score',
          message: 'lambda s: s.score 로 가장 높은 점수의 학생을 찾아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '평균 85점 · 1등 서연',
          trim: true,
        },
      ],
      hints: [
        '각 학생 객체 s의 점수 속성은 s.score예요.',
        '6번째 줄 빈칸에 s.score를 넣어 주세요.',
        '실행해서 평균 85점 · 1등 서연을 확인해요!',
      ],
      solution:
        'class Student:\n    def __init__(self, name, score): self.name = name; self.score = score\n\ngroup = [Student("민수", 75), Student("서연", 95), Student("지우", 85)]\navg = sum(s.score for s in group) // len(group)\ntop = max(group, key=lambda s: s.score)\nprint(f"평균 {avg}점 · 1등 {top.name}")',
    },
  },
  {
    id: 'd329',
    day: 329,
    chapter: 12,
    week: 47,
    type: 'project',
    title: '프로젝트 1: 스마트 학급 성적표 앱',
    goal: 'CSV 파싱, Student 클래스, 정렬, 등급, 막대그래프를 통합한 스마트 학급 성적표 앱을 완성할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '47주차 종합 프로젝트 1이에요! CSV 성적 데이터를 읽어 학급 평균, 등수표, 등급, 막대그래프까지 한 번에 보여 주는 **스마트 학급 성적표 앱**을 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '🎓',
          body: '지금까지 배운 CSV·클래스·정렬·그래프를 모두 결합한 진짜 학교 관리 프로그램이에요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 반 이름이나 내 점수 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'class_title = "5학년 파이반"\nmy_name = "파이"\nmy_score = 94\n\nclass Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n    def grade(self):\n        return "A" if self.score >= 90 else ("B" if self.score >= 80 else "C")\n    def bar(self):\n        return "■" * (self.score // 10)\n\ncsv = f"민수,82\\n서연,96\\n{my_name},{my_score}"\nstudents = [Student(n, int(s)) for n, s in (row.split(",") for row in csv.splitlines())]\nranked = sorted(students, key=lambda x: x.score, reverse=True)\navg = sum(x.score for x in ranked) // len(ranked)\nprint(f"🏫 [{class_title}] 스마트 성적표 (평균 {avg}점)")\nfor i, st in enumerate(ranked, 1):\n    print(f"  {i}위 {st.name} [{st.grade()}] {st.bar()} {st.score}점")',
      expectedOutput:
        '🏫 [5학년 파이반] 스마트 성적표 (평균 90점)\n  1위 서연 [A] ■■■■■■■■■ 96점\n  2위 파이 [A] ■■■■■■■■■ 94점\n  3위 민수 [B] ■■■■■■■■ 82점',
      notes: [
        { line: 15, text: 'CSV 데이터를 Student 객체 리스트로 변환해 순위표로 정렬해요.' },
      ],
    },
    practice: {
      instruction:
        '반 이름, 내 이름, 내 점수를 바꿔 나만의 스마트 학급 성적표 앱을 실행해 보세요.',
      starterCode:
        'class_title = "5학년 파이반"\nmy_name = "파이"\nmy_score = 94\n\nclass Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n    def grade(self):\n        return "A" if self.score >= 90 else ("B" if self.score >= 80 else "C")\n    def bar(self):\n        return "■" * (self.score // 10)\n\ncsv = f"민수,82\\n서연,96\\n{my_name},{my_score}"\nstudents = [Student(n, int(s)) for n, s in (row.split(",") for row in csv.splitlines())]\nranked = sorted(students, key=lambda x: x.score, reverse=True)\navg = sum(x.score for x in ranked) // len(ranked)\nprint(f"🏫 [{class_title}] 스마트 성적표 (평균 {avg}점)")\nfor i, st in enumerate(ranked, 1):\n    print(f"  {i}위 {st.name} [{st.grade()}] {st.bar()} {st.score}점")',
      missions: [
        { id: 'm1', label: '스마트 학급 성적표 앱 오류 없이 실행하기' },
        { id: 'm2', label: '반 이름·내 이름·내 점수 중 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 class_title을 우리 반 이름으로 바꿔 보세요.',
        '3번째 줄 my_score를 100으로 바꾸면 1위가 돼요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'class_title = "6학년 별빛반"\nmy_name = "하늘"\nmy_score = 100\n\nclass Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n    def grade(self):\n        return "A" if self.score >= 90 else ("B" if self.score >= 80 else "C")\n    def bar(self):\n        return "■" * (self.score // 10)\n\ncsv = f"민수,82\\n서연,96\\n{my_name},{my_score}"\nstudents = [Student(n, int(s)) for n, s in (row.split(",") for row in csv.splitlines())]\nranked = sorted(students, key=lambda x: x.score, reverse=True)\navg = sum(x.score for x in ranked) // len(ranked)\nprint(f"🏫 [{class_title}] 스마트 성적표 (평균 {avg}점)")\nfor i, st in enumerate(ranked, 1):\n    print(f"  {i}위 {st.name} [{st.grade()}] {st.bar()} {st.score}점")',
    },
    project: {
      level: 'extend',
      baseCode:
        'class_title = "5학년 파이반"\nmy_name = "파이"\nmy_score = 94\n\nclass Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n    def grade(self):\n        return "A" if self.score >= 90 else ("B" if self.score >= 80 else "C")\n    def bar(self):\n        return "■" * (self.score // 10)\n\ncsv = f"민수,82\\n서연,96\\n{my_name},{my_score}"\nstudents = [Student(n, int(s)) for n, s in (row.split(",") for row in csv.splitlines())]\nranked = sorted(students, key=lambda x: x.score, reverse=True)\navg = sum(x.score for x in ranked) // len(ranked)\nprint(f"🏫 [{class_title}] 스마트 성적표 (평균 {avg}점)")\nfor i, st in enumerate(ranked, 1):\n    print(f"  {i}위 {st.name} [{st.grade()}] {st.bar()} {st.score}점")',
      remixSlots: [
        {
          line: 1,
          label: '반 이름',
          options: ['6학년 별빛반', '4학년 행복반', '파이 코딩반'],
        },
        {
          line: 2,
          label: '내 이름',
          options: ['하늘', '지민', '도윤'],
        },
        {
          line: 3,
          label: '내 점수',
          options: ['78', '88', '100'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '스마트 학급 성적표',
      },
    },
  },
];
