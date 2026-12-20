import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, FileCheck2, ShieldCheck, Users } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useProgressStore } from '@/features/progress/progressStore';
import { Card, Chip } from '@/ui';

/**
 * 개인정보 처리방침 · 만 14세 미만 보호자 동의 안내 초안 화면 (T-134)
 * - 법률 검토 전제 초안임을 상단에 명시
 */
export function LegalPage() {
  const profile = useProgressStore((s) => s.profile);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-20 flex h-[56px] items-center justify-between gap-4 border-b border-line bg-surface px-5">
        <div className="flex items-center gap-3">
          <Link
            to={profile ? '/settings' : '/welcome'}
            className="inline-flex h-11 items-center gap-1.5 rounded-button px-2.5 text-[14px] font-bold text-ink-soft transition-colors hover:bg-bg hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {profile ? COPY.legal.backBtn : COPY.parent.startAppBtn}
            </span>
          </Link>
          <div className="h-5 w-px bg-line" aria-hidden="true" />
          <span className="text-[16px] font-extrabold text-ink">
            {COPY.legal.pageTitle}
          </span>
        </div>

        <Chip variant="status" tone="warning">
          {COPY.legal.draftBadge}
        </Chip>
      </header>

      <main className="mx-auto flex max-w-4xl flex-col gap-5 p-6 lg:p-8">
        {/* Prominent Legal Review Disclaimer Banner */}
        <Card
          padding="md"
          className="flex items-start gap-3 border-2 border-accent bg-accent-tint/55"
        >
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <h1 className="text-[16px] font-extrabold text-accent-ink">
              {COPY.legal.draftWarningTitle}
            </h1>
            <p className="text-[14px] leading-relaxed text-ink">
              {COPY.legal.draftWarningBody}
            </p>
            <p className="text-[12px] font-bold text-ink-soft">
              {COPY.legal.effectiveDraftDate}
            </p>
          </div>
        </Card>

        {/* Section 1: Privacy Policy Draft */}
        <Card padding="lg" className="flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <ShieldCheck
              className="h-5 w-5 text-success-ink"
              aria-hidden="true"
            />
            <h2 className="text-[19px] font-extrabold text-ink">
              1. 개인정보 처리방침 (초안)
            </h2>
          </div>

          <section className="flex flex-col gap-1.5">
            <h3 className="text-[15px] font-extrabold text-ink">
              제1조 (수집하는 항목 및 최소화 원칙)
            </h3>
            <p className="text-[14px] leading-relaxed text-ink-soft">
              파이 탐험대(PyQuest)는 초등 학습자의 개인정보를 최소한으로만 다룹니다.
              기본 로컬 모드에서는 닉네임, 캐릭터 색상, 학습 진도 및 작품 코드가
              이용자 기기의 브라우저 저장소(localStorage)에만 보관되며 외부 서버로
              전송되지 않습니다. 선택적으로 클라우드 동기화(Google 로그인)를
              사용하는 경우에만 계정 식별자(UID), 닉네임, 학습 진도 및 보호자
              요약 스냅샷을 안전하게 동기화합니다.
            </p>
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="text-[15px] font-extrabold text-ink">
              제2조 (AI 튜터 ‘파이에게 물어보기’ 입력 비저장 및 가림 처리)
            </h3>
            <p className="text-[14px] leading-relaxed text-ink-soft">
              레슨 도중 AI 튜터에게 질문할 때 전화번호, 이메일, 주민등록번호,
              긴 숫자 열 등 개인정보로 의심되는 패턴은 전송 전·후에 자동으로
              가림(마스킹) 처리됩니다. 질문 내용과 코드는 힌트 답변을 생성하는
              목적으로만 일회성 처리되며, 파이 탐험대 서버 데이터베이스나 로그에
              저장하지 않습니다. 또한 레슨당 질문 횟수는 최대 5회로 제한됩니다.
            </p>
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="text-[15px] font-extrabold text-ink">
              제3조 (광고·제3자 제공·외부 채팅 금지)
            </h3>
            <p className="text-[14px] leading-relaxed text-ink-soft">
              파이 탐험대는 학습자 정보를 광고 목적이나 제3자에게 판매·제공하지
              않습니다. 서비스 내에는 외부 광고, 공개 채팅, 타인과의 랭킹 비교
              기능을 두지 않습니다.
            </p>
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="text-[15px] font-extrabold text-ink">
              제4조 (보유 기간 및 파기·백업 권리)
            </h3>
            <p className="text-[14px] leading-relaxed text-ink-soft">
              이용자 또는 법정대리인은 설정 화면에서 언제든지 학습 진도를 JSON
              파일로 백업하거나 로그아웃·삭제를 요청할 수 있습니다. 계정 삭제
              요청 시 클라우드에 저장된 진도 및 보호자 열람 코드는 지체 없이
              파기합니다.
            </p>
          </section>
        </Card>

        {/* Section 2: Under-14 Guardian Consent Draft */}
        <Card padding="lg" className="flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <Users className="h-5 w-5 text-primary-ink" aria-hidden="true" />
            <h2 className="text-[19px] font-extrabold text-ink">
              2. 만 14세 미만 아동 법정대리인(보호자) 동의 문구 (초안)
            </h2>
          </div>

          <div className="rounded-input border border-line bg-bg p-4 text-[14px] leading-relaxed text-ink">
            <p className="font-bold text-ink">
              [법정대리인 동의 안내문 초안]
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft">
              <li>
                본 서비스는 로그인 없이 이 기기에서만 무료로 이용할 수 있으며,
                기기 간 클라우드 동기화 및 6자리 보호자 코드 공유 기능을
                사용할 때만 계정 연동이 필요합니다.
              </li>
              <li>
                만 14세 미만 아동의 계정 연동(클라우드 저장)은 반드시
                법정대리인(보호자)의 확인 및 동의하에 진행해야 합니다.
              </li>
              <li>
                보호자 요약 화면(/parent)은 6자리 코드로 연결되는 읽기 전용
                화면이며, 학습 완료 레슨 수·주간 출석·평균 소요 시간·최근 작품
                코드만 표시합니다.
              </li>
              <li>
                법정대리인은 언제든지 보호자 열람 코드를 비활성화하거나,
                수집된 학습 정보의 열람·정정·삭제 및 동의 철회를 요청할 수
                있습니다.
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-soft">
            <FileCheck2 className="h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
            <span>
              정식 배포 전 개인정보 보호책임자(연락처·이메일) 및 시행일 항목을
              법률 검토 결과에 맞춰 채워 넣어야 합니다.
            </span>
          </div>
        </Card>
      </main>
    </div>
  );
}
