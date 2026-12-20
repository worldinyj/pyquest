import type { Lesson } from '@/lib/schema';

export const week37Lessons: Lesson[] = [
  {
    id: 'd253',
    day: 253,
    chapter: 9,
    week: 37,
    type: 'learn',
    title: '여러 줄 글 한 줄씩 나누기: splitlines()',
    goal: 'splitlines()로 줄바꿈이 포함된 긴 텍스트를 줄 단위 리스트로 나눌 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 줄로 적힌 일기나 명단 텍스트는 `splitlines()`를 쓰면 한 줄씩 잘라 리스트로 만들어 줘요! `for line in text.splitlines():`로 한 줄씩 차례대로 처리할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📄',
          body: '줄노트 한 페이지를 줄마다 찢어 한 줄씩 카드로 정리해 주는 기계예요!',
        },
        {
          kind: 'tip',
          body: '삼중 따옴표("""...""")를 쓰면 코드 안에 여러 줄 텍스트를 보기 좋게 담을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'memo = "사과\\n바나나\\n포도"\nlines = memo.splitlines()\nprint(len(lines), lines[1])',
      expectedOutput: '3 바나나',
      notes: [
        { line: 2, text: '줄바꿈(\\n) 기준으로 3개 항목 리스트가 돼요.' },
      ],
    },
    practice: {
      instruction:
        'log 문자열을 splitlines()로 나눈 뒤 줄 수와 첫 번째 줄을 출력해 보세요.',
      starterCode:
        'log = "1일차 완료\\n2일차 완료\\n3일차 완료\\n4일차 완료"\nlines = log.____()\nprint(len(lines), lines[0])',
      missions: [
        { id: 'm1', label: 'log.splitlines() 사용하기' },
        { id: 'm2', label: '4 1일차 완료 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'log\\.splitlines\\s*\\(\\s*\\)',
          message: 'log.splitlines()로 줄 단위 리스트를 만들어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '4 1일차 완료',
          trim: true,
        },
      ],
      hints: [
        '여러 줄을 줄 단위로 나누는 메서드는 splitlines예요.',
        '2번째 줄 빈칸에 splitlines를 넣어 주세요.',
        '실행해서 4 1일차 완료가 나오는지 확인해요.',
      ],
      solution:
        'log = "1일차 완료\\n2일차 완료\\n3일차 완료\\n4일차 완료"\nlines = log.splitlines()\nprint(len(lines), lines[0])',
    },
  },
  {
    id: 'd254',
    day: 254,
    chapter: 9,
    week: 37,
    type: 'learn',
    title: 'CSV 표 데이터 합계·평균 구하기',
    goal: '여러 줄 CSV 데이터를 splitlines()와 split(",")으로 읽어 합계와 평균을 계산할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '여러 줄 CSV 표는 먼저 `splitlines()`로 한 줄씩 꺼낸 뒤, 각 줄을 `split(",")`으로 나누어 읽어요! 이렇게 하면 작은 데이터베이스처럼 총합과 평균을 자동으로 계산할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📊',
          body: '엑셀 표의 가로줄을 한 줄씩 읽고, 쉼표 칸마다 이름과 점수를 꺼내 집계하는 거예요!',
        },
        {
          kind: 'tip',
          body: '점수 칸은 문자열이므로 int(score)로 바꾼 뒤 total에 더해야 해요.',
        },
      ],
    },
    example: {
      code: 'csv = "파이,90\\n별이,100\\n코코,80"\ntotal = 0\nfor row in csv.splitlines():\n    name, score = row.split(","); total += int(score)\nprint(total, total // 3)',
      expectedOutput: '270 90',
      notes: [
        { line: 4, text: '각 줄을 이름과 점수로 나누어 합계에 더해요.' },
      ],
    },
    practice: {
      instruction:
        'CSV 데이터에서 3명의 코인을 모두 더한 총합 450을 출력해 보세요.',
      starterCode:
        'data = "민수,120\\n서연,180\\n지우,150"\ntotal = 0\nfor row in data.splitlines():\n    name, coin = row.split(",")\n    total += ____\nprint(total)',
      missions: [
        { id: 'm1', label: 'int(coin)으로 변환해 누적하기' },
        { id: 'm2', label: '450 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'int\\s*\\(\\s*coin\\s*\\)',
          message: '문자열 coin을 int(coin)으로 바꿔 더해 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '450',
          trim: true,
        },
      ],
      hints: [
        'coin은 글자 "120"이라 숫자로 바꿔야 더할 수 있어요.',
        '5번째 줄 빈칸에 int(coin)을 넣어 주세요.',
        '실행해서 450이 나오는지 확인해요.',
      ],
      solution:
        'data = "민수,120\\n서연,180\\n지우,150"\ntotal = 0\nfor row in data.splitlines():\n    name, coin = row.split(",")\n    total += int(coin)\nprint(total)',
    },
  },
  {
    id: 'd255',
    day: 255,
    chapter: 9,
    week: 37,
    type: 'learn',
    title: '문장 속 인기 단어 찾기: 단어 빈도 분석',
    goal: '문장을 split()과 딕셔너리로 분석해 가장 많이 등장한 단어를 찾을 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '문장을 `split()`으로 단어 리스트로 만든 뒤 딕셔너리에 횟수를 세면 어떤 단어가 제일 많이 나왔는지 알 수 있어요! `counts[w] = counts.get(w, 0) + 1` 패턴을 기억해 두세요.',
        },
        {
          kind: 'analogy',
          emoji: '📈',
          body: '동화책 한 쪽에서 "토끼"와 "거북이" 중 어느 단어가 더 자주 나오는지 표로 세는 거예요!',
        },
        {
          kind: 'tip',
          body: 'max(counts, key=counts.get)을 쓰면 가장 횟수가 큰 단어 1개를 바로 뽑을 수 있어요.',
        },
      ],
    },
    example: {
      code: 'words = "별 달 별 하늘 별 달".split()\ncounts = {}\nfor w in words: counts[w] = counts.get(w, 0) + 1\ntop = max(counts, key=counts.get)\nprint(top, counts[top])',
      expectedOutput: '별 3',
      notes: [
        { line: 4, text: '등장 횟수가 가장 큰 키("별")를 찾아줘요.' },
      ],
    },
    practice: {
      instruction:
        '문장 "파이 코딩 파이 별 파이 코딩"에서 각 단어 횟수를 세고 가장 많이 나온 단어와 횟수("파이 3")를 출력해 보세요.',
      starterCode:
        'text = "파이 코딩 파이 별 파이 코딩"\ncounts = {}\nfor w in text.split():\n    counts[w] = counts.get(w, 0) + 1\ntop = max(counts, key=____)\nprint(top, counts[top])',
      missions: [
        { id: 'm1', label: 'counts.get을 기준으로 최다 단어 찾기' },
        { id: 'm2', label: '파이 3 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'key\\s*=\\s*(counts\\.get|lambda)',
          message: 'key=counts.get 으로 가장 많이 나온 단어를 찾아 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '파이 3',
          trim: true,
        },
      ],
      hints: [
        '단어별 횟수를 꺼내는 기준은 counts.get이에요.',
        '5번째 줄 빈칸에 counts.get을 넣어 주세요.',
        '실행해서 파이 3이 나오는지 확인해요.',
      ],
      solution:
        'text = "파이 코딩 파이 별 파이 코딩"\ncounts = {}\nfor w in text.split():\n    counts[w] = counts.get(w, 0) + 1\ntop = max(counts, key=counts.get)\nprint(top, counts[top])',
    },
  },
  {
    id: 'd256',
    day: 256,
    chapter: 9,
    week: 37,
    type: 'learn',
    title: '데이터를 JSON 글자로 포장하기: dumps()',
    goal: 'json 모듈의 dumps()로 딕셔너리를 표준 JSON 문자열로 변환할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '게임 저장 파일이나 웹 통신에서는 데이터를 **JSON**이라는 표준 글자 형식으로 주고받아요! `import json` 뒤 `dumps(데이터, ensure_ascii=False)`를 쓰면 한글 딕셔너리도 예쁜 JSON 글자로 포장된답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📦',
          body: '내 게임 세이브 딕셔너리를 전 세계 컴퓨터가 다 읽을 수 있는 국제 표준 상자에 포장하는 거예요!',
        },
        {
          kind: 'tip',
          body: 'ensure_ascii=False 옵션을 넣어야 한글이 코드 번호로 바뀌지 않고 그대로 예쁘게 보여요.',
        },
      ],
    },
    example: {
      code: 'import json\nsave = {"hero": "파이", "lv": 5}\ntext = json.dumps(save, ensure_ascii=False)\nprint(text)',
      expectedOutput: '{"hero": "파이", "lv": 5}',
      notes: [
        { line: 3, text: '딕셔너리를 JSON 형식 문자열로 바꿔요.' },
      ],
    },
    practice: {
      instruction:
        'pet 딕셔너리를 ensure_ascii=False 옵션과 함께 JSON 문자열로 바꿔 출력해 보세요.',
      starterCode:
        'import json\npet = {"name": "꼬부기", "lv": 3}\ntext = json.____(pet, ensure_ascii=False)\nprint(text)',
      missions: [
        { id: 'm1', label: 'json.dumps() 사용하기' },
        { id: 'm2', label: '{"name": "꼬부기", "lv": 3} 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'json\\.dumps\\s*\\(',
          message: 'json.dumps()로 JSON 문자열을 만들어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '{"name": "꼬부기", "lv": 3}',
          trim: true,
        },
      ],
      hints: [
        '파이썬 데이터를 JSON 문자열로 바꾸는 함수는 dumps예요.',
        '3번째 줄 빈칸에 dumps를 넣어 주세요.',
        '실행해서 JSON 문자열이 출력되는지 확인해요.',
      ],
      solution:
        'import json\npet = {"name": "꼬부기", "lv": 3}\ntext = json.dumps(pet, ensure_ascii=False)\nprint(text)',
    },
  },
  {
    id: 'd257',
    day: 257,
    chapter: 9,
    week: 37,
    type: 'learn',
    title: 'JSON 글자를 다시 딕셔너리로 열기: loads()',
    goal: 'json 모듈의 loads()로 JSON 문자열을 파이썬 딕셔너리로 복원해 값을 꺼낼 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '포장된 JSON 글자를 다시 파이썬 딕셔너리로 풀 때는 `loads(문자열)`을 써요! 복원하고 나면 `data["키"]`로 점수를 더하거나 수정할 수 있답니다.',
        },
        {
          kind: 'analogy',
          emoji: '📬',
          body: '택배로 도착한 JSON 상자를 열어 진짜 게임 세이브 데이터로 불러오는 "불러오기" 버튼이에요!',
        },
        {
          kind: 'tip',
          body: 'dumps의 s는 string으로 내보내기, loads의 s는 string에서 불러오기라고 외우면 쉬워요.',
        },
      ],
    },
    example: {
      code: 'import json\nraw = \'{"name": "파이", "coins": 50}\'\ndata = json.loads(raw)\nprint(data["name"], data["coins"] + 10)',
      expectedOutput: '파이 60',
      notes: [
        { line: 3, text: 'JSON 문자열이 진짜 딕셔너리로 바뀌어요.' },
      ],
    },
    practice: {
      instruction:
        'JSON 문자열 raw를 딕셔너리로 읽어 이름과 레벨+1("별이 Lv.8")을 출력해 보세요.',
      starterCode:
        'import json\nraw = \'{"name": "별이", "level": 7}\'\ninfo = json.____(raw)\nprint(f"{info[\'name\']} Lv.{info[\'level\'] + 1}")',
      missions: [
        { id: 'm1', label: 'json.loads(raw)로 파싱하기' },
        { id: 'm2', label: '별이 Lv.8 출력하기' },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'json\\.loads\\s*\\(\\s*raw\\s*\\)',
          message: 'json.loads(raw)로 딕셔너리로 읽어 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: '별이 Lv.8',
          trim: true,
        },
      ],
      hints: [
        'JSON 문자열을 파이썬 데이터로 불러오는 함수는 loads예요.',
        '3번째 줄 빈칸에 loads를 넣어 주세요.',
        '실행해서 별이 Lv.8이 나오는지 확인해요.',
      ],
      solution:
        'import json\nraw = \'{"name": "별이", "level": 7}\'\ninfo = json.loads(raw)\nprint(f"{info[\'name\']} Lv.{info[\'level\'] + 1}")',
    },
  },
  {
    id: 'd258',
    day: 258,
    chapter: 9,
    week: 37,
    type: 'review',
    title: '37주차 복습: JSON 미니 주소록 검색',
    goal: 'JSON 리스트 데이터를 loads()로 읽어 특정 이름의 항목을 검색할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '37주차에 배운 데이터 파싱과 JSON을 복습해요! 여러 친구의 정보가 담긴 JSON 리스트를 불러와 조건에 맞는 친구를 찾는 검색기를 완성해 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📒',
          body: '저장된 JSON 연락처 파일을 열어 동아리 이름이 "코딩"인 친구만 쏙 찾아내는 거예요!',
        },
        {
          kind: 'tip',
          body: 'JSON 리스트를 loads()로 읽으면 딕셔너리들이 들어 있는 일반 파이썬 리스트가 돼요.',
        },
      ],
    },
    example: {
      code: 'import json\nraw = \'[{"name": "파이", "club": "코딩"}, {"name": "코코", "club": "미술"}]\'\nfor p in json.loads(raw):\n    if p["club"] == "코딩": print(p["name"])',
      expectedOutput: '파이',
      notes: [
        { line: 3, text: 'JSON 배열을 리스트로 풀어 하나씩 확인해요.' },
      ],
    },
    practice: {
      instruction:
        'JSON 리스트 raw에서 점수가 90 이상인 친구들의 이름만 리스트로 모아 출력해 보세요.',
      starterCode:
        'import json\nraw = \'[{"name": "민수", "score": 85}, {"name": "서연", "score": 96}, {"name": "지우", "score": 92}]\'\npeople = json.loads(raw)\ntop = [p["name"] for p in people if p["score"] >= ____]\nprint(top)',
      missions: [
        { id: 'm1', label: '90점 이상 조건 작성하기' },
        { id: 'm2', label: "['서연', '지우'] 출력하기" },
      ],
      checks: [
        {
          missionId: 'm1',
          type: 'codeIncludes',
          pattern: 'p\\["score"\\]\\s*>=\\s*90',
          message: 'p["score"] >= 90 으로 90점 이상을 골라 볼까요?',
        },
        {
          missionId: 'm2',
          type: 'stdoutEquals',
          expected: "['서연', '지우']",
          trim: true,
        },
      ],
      hints: [
        '기준 점수는 90점 이상이에요.',
        '4번째 줄 빈칸에 90을 넣어 주세요.',
        '실행해서 서연과 지우가 뽑히는지 확인해요.',
      ],
      solution:
        'import json\nraw = \'[{"name": "민수", "score": 85}, {"name": "서연", "score": 96}, {"name": "지우", "score": 92}]\'\npeople = json.loads(raw)\ntop = [p["name"] for p in people if p["score"] >= 90]\nprint(top)',
    },
  },
  {
    id: 'd259',
    day: 259,
    chapter: 9,
    week: 37,
    type: 'project',
    title: '놀이: 우리 반 독서 기록표 분석기',
    goal: 'CSV 여러 줄 독서 기록을 파싱해 총 읽은 쪽수, 독서왕, 목표 달성 여부를 출력할 수 있어요.',
    explain: {
      blocks: [
        {
          kind: 'text',
          body: '37주차 놀이 데이예요! 쉼표로 정리된 우리 반 독서 기록표(CSV)를 분석해 총 읽은 쪽수와 이번 달 **독서왕**을 뽑아 주는 프로그램을 꾸며 볼까요?',
        },
        {
          kind: 'analogy',
          emoji: '📚',
          body: '도서관 사서 선생님처럼 독서 통장을 자동 집계해 이달의 독서왕을 발표하는 기계예요!',
        },
        {
          kind: 'tip',
          body: '노랑 줄의 내 이름이나 읽은 쪽수 중 한 곳만 바꿔 실행해도 완료돼요!',
        },
      ],
    },
    example: {
      code: 'my_name = "파이"\nmy_pages = 180\nrecords = f"민수,120\\n서연,150\\n{my_name},{my_pages}"\n\ntotal = 0\nking_name, king_pages = "", 0\nfor line in records.splitlines():\n    name, pages = line.split(",")\n    p = int(pages)\n    total += p\n    if p > king_pages:\n        king_name, king_pages = name, p\n\nprint(f"📚 우리 반 총 독서량: {total:,}쪽")\nprint(f"👑 이달의 독서왕: {king_name} ({king_pages}쪽)")',
      expectedOutput: '📚 우리 반 총 독서량: 450쪽\n👑 이달의 독서왕: 파이 (180쪽)',
      notes: [
        { line: 7, text: 'CSV 여러 줄을 splitlines()와 split(",")으로 읽어요.' },
        { line: 11, text: '가장 많이 읽은 친구를 독서왕으로 갱신해요.' },
      ],
    },
    practice: {
      instruction:
        '내 이름과 읽은 쪽수를 바꿔 우리 반 독서 기록표 분석기를 실행해 보세요.',
      starterCode:
        'my_name = "파이"\nmy_pages = 180\nrecords = f"민수,120\\n서연,150\\n{my_name},{my_pages}"\n\ntotal = 0\nking_name, king_pages = "", 0\nfor line in records.splitlines():\n    name, pages = line.split(",")\n    p = int(pages)\n    total += p\n    if p > king_pages:\n        king_name, king_pages = name, p\n\nprint(f"📚 우리 반 총 독서량: {total:,}쪽")\nprint(f"👑 이달의 독서왕: {king_name} ({king_pages}쪽)")',
      missions: [
        { id: 'm1', label: '독서 기록 분석기 오류 없이 실행하기' },
        { id: 'm2', label: '이름이나 읽은 쪽수를 1곳 이상 바꾸기' },
      ],
      checks: [],
      hints: [
        '1번째 줄 my_name을 내 이름으로 바꿔 보세요.',
        '2번째 줄 my_pages를 240이나 90으로 바꾸면 독서왕이 바뀔 수도 있어요!',
        '한 곳 이상 바꾸고 실행하면 바로 완료돼요.',
      ],
      solution:
        'my_name = "하늘"\nmy_pages = 240\nrecords = f"민수,120\\n서연,150\\n{my_name},{my_pages}"\n\ntotal = 0\nking_name, king_pages = "", 0\nfor line in records.splitlines():\n    name, pages = line.split(",")\n    p = int(pages)\n    total += p\n    if p > king_pages:\n        king_name, king_pages = name, p\n\nprint(f"📚 우리 반 총 독서량: {total:,}쪽")\nprint(f"👑 이달의 독서왕: {king_name} ({king_pages}쪽)")',
    },
    project: {
      level: 'extend',
      baseCode:
        'my_name = "파이"\nmy_pages = 180\nrecords = f"민수,120\\n서연,150\\n{my_name},{my_pages}"\n\ntotal = 0\nking_name, king_pages = "", 0\nfor line in records.splitlines():\n    name, pages = line.split(",")\n    p = int(pages)\n    total += p\n    if p > king_pages:\n        king_name, king_pages = name, p\n\nprint(f"📚 우리 반 총 독서량: {total:,}쪽")\nprint(f"👑 이달의 독서왕: {king_name} ({king_pages}쪽)")',
      remixSlots: [
        {
          line: 1,
          label: '내 이름',
          options: ['하늘', '지민', '도윤'],
        },
        {
          line: 2,
          label: '읽은 쪽수',
          options: ['90', '240', '320'],
        },
      ],
      showcase: {
        kind: 'text',
        title: '독서 기록 분석기',
      },
    },
  },
];
