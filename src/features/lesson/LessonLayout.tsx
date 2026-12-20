import { useEffect, useState, type ReactNode } from 'react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export type MobilePaneTab = 'explain' | 'example' | 'practice' | 'result';

export interface LessonLayoutProps {
  header: ReactNode;
  explainPane: ReactNode;
  examplePane: ReactNode;
  practicePane: ReactNode;
  resultPane: ReactNode;
  actionBar: ReactNode;
  /** Optional externally-requested mobile tab (used by SpotlightTour on narrow screens) */
  forcedMobileTab?: MobilePaneTab | null;
}

const TAB_ITEMS: Array<{ id: MobilePaneTab; label: string }> = [
  { id: 'explain', label: `① ${COPY.ui.panes.explain}` },
  { id: 'example', label: `② ${COPY.ui.panes.example}` },
  { id: 'practice', label: `③ ${COPY.ui.panes.practice}` },
  { id: 'result', label: `④ ${COPY.ui.panes.result}` },
];

/**
 * 03_UXUI §4.2 & §10 레슨 4분할 레이아웃
 * - 루트: 56px 헤더 + 1fr 본문 + 64px 액션바 (1280×720에서 스크롤 없음)
 * - 데스크톱(≥1024px): 좌 36fr(설명 45fr / 예시 55fr) | 우 64fr(실습 55fr / 결과 45fr)
 * - 소형 화면(<1024px): 4탭 보조 모드
 */
export function LessonLayout({
  header,
  explainPane,
  examplePane,
  practicePane,
  resultPane,
  actionBar,
  forcedMobileTab = null,
}: LessonLayoutProps) {
  const [mobileTab, setMobileTab] = useState<MobilePaneTab>('practice');

  useEffect(() => {
    if (forcedMobileTab) {
      setMobileTab(forcedMobileTab);
    }
  }, [forcedMobileTab]);

  return (
    <div className="grid h-screen w-screen grid-rows-[56px_minmax(0,1fr)_64px] overflow-hidden bg-bg text-ink">
      {header}

      {/* Desktop ≥1024px: 4-Split Zero-Scroll Grid */}
      <main className="hidden min-h-0 grid-cols-[36fr_64fr] gap-4 overflow-hidden p-4 lg:grid">
        <div className="grid min-h-0 grid-rows-[45fr_55fr] gap-4 overflow-hidden">
          <div data-tour="lesson-explain" className="min-h-0 overflow-hidden">
            {explainPane}
          </div>
          <div data-tour="lesson-example" className="min-h-0 overflow-hidden">
            {examplePane}
          </div>
        </div>
        <div className="grid min-h-0 grid-rows-[55fr_45fr] gap-4 overflow-hidden">
          <div data-tour="lesson-practice" className="min-h-0 overflow-hidden">
            {practicePane}
          </div>
          <div data-tour="lesson-result" className="min-h-0 overflow-hidden">
            {resultPane}
          </div>
        </div>
      </main>

      {/* Narrow <1024px: 4-Tab Assist Mode */}
      <main className="flex min-h-0 flex-col gap-3 overflow-hidden p-3 lg:hidden">
        <div
          role="tablist"
          aria-label="레슨 영역 선택"
          className="grid shrink-0 grid-cols-4 gap-1 rounded-button border border-line bg-surface p-1"
        >
          {TAB_ITEMS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mobileTab === tab.id}
              onClick={() => setMobileTab(tab.id)}
              className={cn(
                'h-10 cursor-pointer whitespace-nowrap rounded-[10px] text-[13px] font-bold transition-colors',
                mobileTab === tab.id
                  ? 'bg-primary text-on-primary'
                  : 'text-ink-soft hover:text-ink',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          data-tour={`lesson-${mobileTab}`}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          {mobileTab === 'explain' && explainPane}
          {mobileTab === 'example' && examplePane}
          {mobileTab === 'practice' && practicePane}
          {mobileTab === 'result' && resultPane}
        </div>
      </main>

      <div data-tour="lesson-actions" className="contents sm:block">
        {actionBar}
      </div>
    </div>
  );
}
