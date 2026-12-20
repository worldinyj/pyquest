import type { Lesson } from '@/lib/schema';

const GRADUATION_BASE_CODE = `import minituttle as t

name = "파이탐험가"
dream = "우주 로봇 만들기"
star_color = "#FFB800"

print("🎓 파이 탐험대 365일 졸업식!")
print(name + "의 다음 꿈:", dream)

t.color(star_color)
t.begin_fill()
for i in range(5):
    t.forward(95)
    t.right(144)
t.end_fill()`;

/**
 * Day 365 졸업 프로젝트 레슨 (T-133)
 * - 변수, 출력, 반복문, 미니 터틀을 모두 활용해 나만의 졸업 별 작품 완성
 * - 완료 시 수료증 발급 모달(PNG 이미지 / PDF 저장)로 연결
 */
export const graduationDay365Lesson: Lesson = {
  id: 'd365',
  day: 365,
  chapter: 12,
  week: 52,
  type: 'graduation',
  title: '파이 탐험대 365일 졸업 작품',
  goal: '지금까지 배운 출력·변수·반복문·미니 터틀로 나만의 졸업 별 작품을 완성하고 수료증을 받아요.',
  explain: {
    blocks: [
      {
        kind: 'text',
        body: '드디어 365일 파이썬 대탐험의 마지막 날이에요! 지금까지 배운 모든 실력으로 나만의 졸업 기념 작품을 만들어 보세요.',
      },
      {
        kind: 'analogy',
        emoji: '🎓',
        body: '이름과 꿈, 별 색깔 중 한 곳만 나만의 내용으로 바꿔 실행해도 졸업 작품이 완성돼요!',
      },
      {
        kind: 'tip',
        body: '제출을 완료하면 내 닉네임이 적힌 파이 탐험대 수료증을 이미지(PNG)나 PDF로 저장할 수 있어요.',
      },
    ],
  },
  example: {
    code: GRADUATION_BASE_CODE,
    expectedOutput:
      '🎓 파이 탐험대 365일 졸업식!\n파이탐험가의 다음 꿈: 우주 로봇 만들기',
    notes: [
      { line: 3, text: '내 닉네임으로 바꿔 보세요.' },
      { line: 4, text: '파이썬으로 만들고 싶은 꿈을 적어 보세요.' },
      { line: 5, text: '졸업 별의 색깔을 마음에 드는 색으로 골라 보세요.' },
    ],
  },
  practice: {
    instruction:
      '노랑으로 표시된 줄에서 이름, 꿈, 별 색깔 중 한 곳 이상을 나만의 내용으로 바꿔 실행하고 제출해 보세요!',
    starterCode: GRADUATION_BASE_CODE,
    missions: [
      { id: 'm1', label: '오류 없이 내 졸업 작품 실행하기' },
      { id: 'm2', label: '원본 코드에서 한 곳 이상 나만의 내용으로 바꾸기' },
    ],
    checks: [
      { missionId: 'm1', type: 'stdoutIncludes', text: '졸업식' },
    ],
    hints: [
      '3번째 줄의 "파이탐험가"를 내 닉네임으로 바꿔 볼까요?',
      '아래 추천 칩을 콕 누르면 꿈이나 별 색깔을 쉽게 바꿀 수 있어요!',
      '한 곳만 바꾼 뒤 ▶ 실행으로 그림과 출력을 확인하고 ✔ 제출을 눌러 주세요.',
    ],
    solution: `import minituttle as t

name = "멋진파이"
dream = "나만의 게임 만들기"
star_color = "#2B7FFF"

print("🎓 파이 탐험대 365일 졸업식!")
print(name + "의 다음 꿈:", dream)

t.color(star_color)
t.begin_fill()
for i in range(5):
    t.forward(95)
    t.right(144)
t.end_fill()`,
  },
  reward: {
    badgeId: 'graduate',
    chestTier: 'chapter',
  },
  project: {
    level: 'create',
    baseCode: GRADUATION_BASE_CODE,
    remixSlots: [
      {
        line: 3,
        label: '내 탐험가 이름 바꾸기',
        options: ['"멋진파이"', '"별빛코더"', '"미래개발자"'],
      },
      {
        line: 4,
        label: '파이썬으로 이루고 싶은 꿈',
        options: ['"나만의 게임 만들기"', '"인공지능 친구 만들기"', '"멋진 그림 그리기"'],
      },
      {
        line: 5,
        label: '졸업 별 색깔 고르기',
        options: ['"#2B7FFF"', '"#22C55E"', '"#EC4899"', '"#FFB800"'],
      },
    ],
    showcase: {
      kind: 'canvas',
      title: '🎓 나의 365일 파이썬 졸업 작품',
    },
    isBoss: true,
  },
};
