export interface ErrorTemplate {
  message: string;
  tip: string;
}

/**
 * 02_TRD §6.6 오류 번역기 — 초등 눈높이 한글 오류 메시지 사전
 */
export const ERROR_MESSAGES_KO: Record<string, ErrorTemplate> = {
  SyntaxError: {
    message: '글자 모양이 파이썬이 읽을 수 없는 형태예요. 따옴표나 괄호를 확인해 볼까요?',
    tip: '여는 괄호 ( 와 닫는 괄호 ), 따옴표 짝이 맞는지 살펴보세요.',
  },
  IndentationError: {
    message: '줄 맞춤(들여쓰기)이 달라요. 앞 칸을 확인해 보세요.',
    tip: '앞쪽에 불필요한 띄어쓰기가 들어가 있지 않은지 확인해 보세요.',
  },
  TabError: {
    message: '줄 맞춤에 탭과 띄어쓰기가 섞여 있어요. 띄어쓰기로 맞춰 볼까요?',
    tip: '스페이스바 4칸으로 줄 맞춤을 통일하면 깔끔해요.',
  },
  NameError: {
    message: '아직 만들지 않은 이름을 썼어요. 철자를 확인해 볼까요?',
    tip: '글자를 출력하고 싶다면 따옴표(" ")로 감싸야 해요.',
  },
  TypeError: {
    message: '서로 다른 종류(숫자/글자)를 섞어서 계산했어요.',
    tip: '숫자는 숫자끼리, 글자는 글자끼리 계산하거나 str()/int()로 바꿔 보세요.',
  },
  ZeroDivisionError: {
    message: '0으로 나눌 수는 없어요.',
    tip: '나누는 숫자가 0이 아닌지 확인해 보세요.',
  },
  IndexError: {
    message: '리스트에 없는 번호를 불렀어요.',
    tip: '파이썬 리스트 번호는 0번부터 시작해요.',
  },
  KeyError: {
    message: '사전에 없는 열쇠를 찾았어요.',
    tip: '사전(딕셔너리)에 들어 있는 이름과 똑같이 적었는지 확인해 보세요.',
  },
  ValueError: {
    message: '값의 모양이 맞지 않아요.',
    tip: '숫자로 바꿀 수 있는 글자인지 확인해 볼까요?',
  },
  AttributeError: {
    message: '이 값에서는 사용할 수 없는 기능이에요. 이름 철자를 확인해 볼까요?',
    tip: '점(.) 뒤에 적은 명령어의 철자를 다시 살펴보세요.',
  },
  RecursionError: {
    message: '함수가 끝없이 자기 자신을 부르고 있어요. 멈추는 조건을 확인해 볼까요?',
    tip: '반복이 끝나는 조건이 있는지 확인해 보세요.',
  },
  ModuleNotFoundError: {
    message: '찾을 수 없는 모듈이에요. 이름 철자를 확인해 볼까요?',
    tip: '허용된 모듈 이름(math, random 등)을 정확히 적었는지 확인해 보세요.',
  },
  ImportError: {
    message: '모듈을 불러오는 중에 문제가 생겼어요.',
    tip: '모듈 이름과 불러오는 기능 이름을 다시 확인해 볼까요?',
  },
  EOFError: {
    message: '입력이 더 필요해요. 입력값 상자에 값을 적어 볼까요?',
    tip: 'input()을 여러 번 쓴다면 줄을 바꿔서 입력값을 하나씩 적어 주세요.',
  },
  PermissionError: {
    message: '이 기능은 안전을 위해 지금은 사용할 수 없어요.',
    tip: '기본 파이썬 명령어로 문제를 풀어 볼까요?',
  },
  TimeoutError: {
    message: '너무 오래 걸려서 멈췄어요. 반복이 끝나는지 확인해 볼까요?',
    tip: 'while 반복문이 끝나지 않고 계속 돌고 있을 수 있어요.',
  },
};

export const SPECIAL_ERROR_MESSAGES_KO = {
  blockedModule: (moduleName: string): ErrorTemplate => ({
    message: `이 모듈(${moduleName})은 아직 사용할 수 없어요.`,
    tip: 'math, random, datetime 같은 허용된 모듈을 사용해 보세요.',
  }),
  nameNotDefined: (name: string): ErrorTemplate => ({
    message: `'${name}'(이)라는 이름은 아직 만들지 않았어요. 철자를 확인해 볼까요?`,
    tip: '변수 이름 철자가 맞는지, 글자라면 따옴표로 감쌌는지 확인해 보세요.',
  }),
  inputExhausted: {
    message: '입력이 더 필요해요. 입력값 상자에 필요한 값을 적어 볼까요?',
    tip: 'input()이 실행되는 횟수만큼 입력값 상자에 줄을 바꿔 적어 주세요.',
  } satisfies ErrorTemplate,
  forbiddenBuiltin: (fnName: string): ErrorTemplate => ({
    message: `'${fnName}' 기능은 안전을 위해 지금은 사용할 수 없어요.`,
    tip: '레슨에서 배운 파이썬 명령어를 사용해 볼까요?',
  }),
  outputTruncated: '\n…(출력이 10,000자를 넘어 여기까지만 보여 드려요)',
  unknown: {
    message: '조금 다르게 입력됐어요. 코드를 한 줄씩 같이 확인해 볼까요?',
    tip: '오류가 난 줄 주변의 따옴표·괄호·철자를 살펴보세요.',
  } satisfies ErrorTemplate,
} as const;
