import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, Download, FileText, Sparkles } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import {
  downloadCertificatePdf,
  downloadCertificatePng,
  type CertificateData,
} from '@/features/graduation/exportCertificate';
import { Button, Chip, Mascot, Modal, type MascotColor } from '@/ui';

export interface CertificateModalProps {
  open: boolean;
  data: CertificateData;
  mascotColor?: MascotColor;
  onClose: () => void;
  onSaved?: (format: 'png' | 'pdf') => void;
}

/**
 * Day 365 졸업 수료증 미리보기 & 저장 모달 (T-133)
 * - PNG 이미지 다운로드 + A4 가로 PDF 다운로드 모두 지원
 */
export function CertificateModal({
  open,
  data,
  mascotColor = 'mint',
  onClose,
  onSaved,
}: CertificateModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [busyFormat, setBusyFormat] = useState<'png' | 'pdf' | null>(null);

  const issuedDate = useMemo(() => {
    if (data.issuedDate) return data.issuedDate;
    const now = new Date();
    return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`;
  }, [data.issuedDate]);

  useEffect(() => {
    if (!open || prefersReducedMotion) return;
    try {
      void confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.5 },
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore canvas unavailability in headless tests
    }
  }, [open, prefersReducedMotion]);

  const handleDownloadPng = () => {
    setBusyFormat('png');
    try {
      downloadCertificatePng({ ...data, issuedDate });
      onSaved?.('png');
    } finally {
      setBusyFormat(null);
    }
  };

  const handleDownloadPdf = () => {
    setBusyFormat('pdf');
    try {
      downloadCertificatePdf({ ...data, issuedDate });
      onSaved?.('pdf');
    } finally {
      setBusyFormat(null);
    }
  };

  const safeNickname = data.nickname.trim() || '파이탐험가';

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="center"
      title={COPY.graduation.modalTitle}
      className="max-w-2xl"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              size="md"
              disabled={busyFormat !== null}
              leftIcon={<Download className="h-4 w-4" />}
              onClick={handleDownloadPng}
            >
              {COPY.graduation.downloadPngBtn}
            </Button>
            <Button
              variant="secondary"
              size="md"
              disabled={busyFormat !== null}
              leftIcon={<FileText className="h-4 w-4" />}
              onClick={handleDownloadPdf}
            >
              {COPY.graduation.downloadPdfBtn}
            </Button>
          </div>
          <Button variant="ghost" size="md" onClick={onClose}>
            {COPY.ui.close}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-center text-[14px] font-semibold text-ink-soft">
          {COPY.graduation.modalSubtitle(safeNickname)}
        </p>

        {/* Styled Certificate Preview Card */}
        <div className="relative overflow-hidden rounded-card border-2 border-primary bg-surface p-1.5 shadow-sm">
          <div className="flex flex-col items-center gap-3 rounded-[14px] border-2 border-accent/80 bg-bg px-5 py-6 text-center">
            <div className="flex items-center gap-2">
              <Chip
                variant="status"
                tone="info"
                icon={<Award className="h-3.5 w-3.5" />}
              >
                {COPY.graduation.badgeLabel}
              </Chip>
            </div>

            <Mascot state="cheer" color={mascotColor} size="sm" />

            <div>
              <h3 className="text-[24px] font-extrabold text-ink">
                {COPY.graduation.certTitle}
              </h3>
              <p className="text-[12px] font-bold tracking-wide text-primary-ink">
                {COPY.graduation.certSubtitle}
              </p>
            </div>

            <div className="flex flex-col items-center gap-1 py-1">
              <span className="text-[12px] font-bold text-ink-soft">탐험가</span>
              <span className="border-b-4 border-primary px-4 pb-1 text-[28px] font-black text-ink">
                {safeNickname}
              </span>
            </div>

            <p className="max-w-lg text-[14px] leading-relaxed text-ink">
              {COPY.graduation.certBody(safeNickname)}
            </p>

            {/* 4 Achievement Stats */}
            <div className="grid w-full grid-cols-2 gap-2 pt-1 sm:grid-cols-4">
              <div className="rounded-input border border-line bg-surface px-3 py-2">
                <span className="text-[12px] font-bold text-primary-ink">
                  {COPY.graduation.statLessons(data.completedCount)}
                </span>
              </div>
              <div className="rounded-input border border-line bg-surface px-3 py-2">
                <span className="text-[12px] font-bold text-accent-ink">
                  {COPY.graduation.statStars(data.totalStars)}
                </span>
              </div>
              <div className="rounded-input border border-line bg-surface px-3 py-2">
                <span className="text-[12px] font-bold text-success-ink">
                  {COPY.graduation.statLevel(data.islandLevel)}
                </span>
              </div>
              <div className="rounded-input border border-line bg-surface px-3 py-2">
                <span className="text-[12px] font-bold text-ink">
                  {COPY.graduation.statBadges(data.badgeCount)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[12px] font-bold text-ink-soft">
              <span>{issuedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-ink">
                <Sparkles className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                <span>파이 탐험대 (PyQuest)</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
