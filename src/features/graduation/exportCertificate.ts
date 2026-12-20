import { COPY } from '@/data/copy.ko';

export interface CertificateData {
  nickname: string;
  avatarColor?: string;
  completedCount: number;
  totalStars: number;
  badgeCount: number;
  islandLevel: number;
  issuedDate?: string;
}

const CANVAS_WIDTH = 1600;
const CANVAS_HEIGHT = 1131;

// A4 landscape in PDF points (1 pt = 1/72 in)
const PDF_A4_LANDSCAPE_W = 841.89;
const PDF_A4_LANDSCAPE_H = 595.28;

const AVATAR_HEX: Record<string, string> = {
  mint: '#22C55E',
  sky: '#2B7FFF',
  lavender: '#8B5CF6',
  peach: '#FB923C',
  lemon: '#EAB308',
  berry: '#EC4899',
};

function formatDateKo(dateStr?: string): string {
  if (dateStr && dateStr.trim().length > 0) return dateStr.trim();
  const now = new Date();
  return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`;
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerR: number,
  innerR: number,
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i += 1) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * 1600×1131 (A4 가로 비율) 파이 탐험대 수료증을 Canvas에 렌더링합니다.
 */
export function renderCertificateCanvas(data: CertificateData): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is not available.');
  }

  const accentHex = AVATAR_HEX[data.avatarColor ?? 'mint'] ?? '#2B7FFF';
  const safeNickname = data.nickname.trim() || '파이탐험가';
  const dateLabel = formatDateKo(data.issuedDate);

  // 1. Warm ivory parchment background
  const bgGrad = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  bgGrad.addColorStop(0, '#FFFDF7');
  bgGrad.addColorStop(0.5, '#FFFFFF');
  bgGrad.addColorStop(1, '#F3F8FF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle decorative corner circles
  ctx.fillStyle = 'rgba(43, 127, 255, 0.06)';
  ctx.beginPath();
  ctx.arc(130, 120, 180, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 184, 0, 0.08)';
  ctx.beginPath();
  ctx.arc(CANVAS_WIDTH - 130, CANVAS_HEIGHT - 120, 200, 0, Math.PI * 2);
  ctx.fill();

  // 2. Outer blue frame + inner gold frame
  ctx.strokeStyle = '#2B7FFF';
  ctx.lineWidth = 10;
  drawRoundedRect(ctx, 44, 44, CANVAS_WIDTH - 88, CANVAS_HEIGHT - 88, 28);
  ctx.stroke();

  ctx.strokeStyle = '#FFB800';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 68, 68, CANVAS_WIDTH - 136, CANVAS_HEIGHT - 136, 20);
  ctx.stroke();

  // Corner stars
  const corners = [
    [106, 106],
    [CANVAS_WIDTH - 106, 106],
    [106, CANVAS_HEIGHT - 106],
    [CANVAS_WIDTH - 106, CANVAS_HEIGHT - 106],
  ];
  ctx.fillStyle = '#FFB800';
  for (const [cx, cy] of corners) {
    drawStar(ctx, cx, cy, 5, 14, 6);
    ctx.fill();
  }

  // 3. Top crest emblem
  ctx.fillStyle = '#EAF3FF';
  ctx.beginPath();
  ctx.arc(CANVAS_WIDTH / 2, 178, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2B7FFF';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#FFB800';
  drawStar(ctx, CANVAS_WIDTH / 2, 178, 5, 32, 14);
  ctx.fill();

  // 4. Title & Subtitle
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1E293B';
  ctx.font = '800 58px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText(COPY.graduation.certTitle, CANVAS_WIDTH / 2, 305);

  ctx.fillStyle = '#2B7FFF';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillText(COPY.graduation.certSubtitle, CANVAS_WIDTH / 2, 350);

  // Decorative divider
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(460, 384);
  ctx.lineTo(CANVAS_WIDTH - 460, 384);
  ctx.stroke();

  // 5. Learner Nickname highlight
  ctx.fillStyle = '#64748B';
  ctx.font = '700 24px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText('탐험가 이름', CANVAS_WIDTH / 2, 444);

  ctx.fillStyle = '#0F172A';
  ctx.font = '900 72px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText(safeNickname, CANVAS_WIDTH / 2, 530);

  // Accent underline under nickname
  const nameMetrics = ctx.measureText(safeNickname);
  const underlineW = Math.min(640, Math.max(220, nameMetrics.width + 64));
  ctx.fillStyle = accentHex;
  drawRoundedRect(
    ctx,
    CANVAS_WIDTH / 2 - underlineW / 2,
    552,
    underlineW,
    8,
    4,
  );
  ctx.fill();

  // 6. Citation body (wrapped cleanly into two balanced lines)
  ctx.fillStyle = '#334155';
  ctx.font = '600 28px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText(
    `위 탐험가 ${safeNickname}님은 파이 탐험대와 함께 꾸준히 파이썬을 탐험하며`,
    CANVAS_WIDTH / 2,
    632,
  );
  ctx.fillText(
    '멋진 365일 졸업 작품을 완성하였기에 이 수료증을 드립니다.',
    CANVAS_WIDTH / 2,
    678,
  );

  // 7. 4 Achievement Stat Cards
  const stats = [
    { label: '완료 레슨', value: `${data.completedCount}개`, tint: '#EAF3FF', ink: '#1D4ED8' },
    { label: '모은 별', value: `★ ${data.totalStars}`, tint: '#FEF9C3', ink: '#A16207' },
    { label: '파이 섬', value: `Lv.${data.islandLevel}`, tint: '#DCFCE7', ink: '#15803D' },
    { label: '획득 배지', value: `${data.badgeCount}개`, tint: '#F3E8FF', ink: '#7E22CE' },
  ];

  const cardW = 250;
  const cardH = 104;
  const gap = 28;
  const totalRowW = stats.length * cardW + (stats.length - 1) * gap;
  let startX = (CANVAS_WIDTH - totalRowW) / 2;
  const cardY = 740;

  for (const stat of stats) {
    ctx.fillStyle = stat.tint;
    drawRoundedRect(ctx, startX, cardY, cardW, cardH, 18);
    ctx.fill();

    ctx.fillStyle = '#475569';
    ctx.font = '700 20px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
    ctx.fillText(stat.label, startX + cardW / 2, cardY + 38);

    ctx.fillStyle = stat.ink;
    ctx.font = '800 32px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
    ctx.fillText(stat.value, startX + cardW / 2, cardY + 80);

    startX += cardW + gap;
  }

  // 8. Issued Date & Explorer Seal
  ctx.fillStyle = '#475569';
  ctx.font = '700 24px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText(dateLabel, CANVAS_WIDTH / 2, 922);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 32px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText('파이 탐험대 (PyQuest) · 탐험 대장 파이', CANVAS_WIDTH / 2, 982);

  // Official Gold Seal on bottom-right
  const sealX = CANVAS_WIDTH - 240;
  const sealY = 955;
  ctx.fillStyle = '#FFB800';
  ctx.beginPath();
  ctx.arc(sealX, sealY, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FFF7D6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#78350F';
  ctx.font = '900 24px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText('365일', sealX, sealY - 4);
  ctx.font = '800 18px "Pretendard", "Noto Sans KR", system-ui, sans-serif';
  ctx.fillText('졸업 인증', sealX, sealY + 24);

  return canvas;
}

function concatUint8Arrays(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const result = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}

function asciiBytes(str: string): Uint8Array {
  const arr = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i += 1) {
    arr[i] = str.charCodeAt(i) & 0xff;
  }
  return arr;
}

/**
 * 단일 JPEG 이미지를 A4 가로 1페이지 PDF(%PDF-1.4) 바이너리로 감쌉니다.
 * 외부 팝업(window.open/window.print)이나 무거운 라이브러리 없이
 * 브라우저에서 즉시 PDF 파일로 다운로드할 수 있습니다.
 */
export function buildSinglePagePdfFromJpeg(
  jpegBytes: Uint8Array,
  imgWidth: number,
  imgHeight: number,
): Uint8Array {
  const pageW = PDF_A4_LANDSCAPE_W.toFixed(2);
  const pageH = PDF_A4_LANDSCAPE_H.toFixed(2);

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // object 0 is free
  let byteLength = 0;

  const push = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteLength += bytes.length;
  };

  // Header + binary comment
  push(asciiBytes('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n'));

  // Object 1: Catalog
  offsets.push(byteLength);
  push(asciiBytes('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'));

  // Object 2: Pages
  offsets.push(byteLength);
  push(asciiBytes('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'));

  // Object 3: Page (A4 Landscape)
  offsets.push(byteLength);
  push(
    asciiBytes(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`,
    ),
  );

  // Object 4: Image XObject (JPEG / DCTDecode)
  offsets.push(byteLength);
  push(
    asciiBytes(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,
    ),
  );
  push(jpegBytes);
  push(asciiBytes('\nendstream\nendobj\n'));

  // Object 5: Page Content Stream drawing image full-bleed
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(byteLength);
  push(
    asciiBytes(
      `5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`,
    ),
  );

  // Cross-reference table
  const xrefStart = byteLength;
  push(asciiBytes(`xref\n0 ${offsets.length}\n`));
  push(asciiBytes('0000000000 65535 f \n'));
  for (let i = 1; i < offsets.length; i += 1) {
    const padded = String(offsets[i]).padStart(10, '0');
    push(asciiBytes(`${padded} 00000 n \n`));
  }

  // Trailer
  push(
    asciiBytes(
      `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`,
    ),
  );

  return concatUint8Arrays(chunks);
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] ?? '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function sanitizeFilenameSegment(nickname: string): string {
  const cleaned = nickname.trim().replace(/[^a-zA-Z0-9가-힣_-]/g, '');
  return cleaned.length > 0 ? cleaned.slice(0, 20) : 'pyquest';
}

/**
 * 수료증을 PNG 이미지 파일로 저장합니다.
 */
export function downloadCertificatePng(data: CertificateData): void {
  const canvas = renderCertificateCanvas(data);
  const dataUrl = canvas.toDataURL('image/png');
  const bytes = dataUrlToUint8Array(dataUrl);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'image/png' });
  const slug = sanitizeFilenameSegment(data.nickname);
  triggerBlobDownload(blob, `pyquest-certificate-${slug}.png`);
}

/**
 * 수료증을 A4 가로 1페이지 PDF 파일로 저장합니다.
 */
export function downloadCertificatePdf(data: CertificateData): void {
  const canvas = renderCertificateCanvas(data);
  const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const jpegBytes = dataUrlToUint8Array(jpegDataUrl);
  const pdfBytes = buildSinglePagePdfFromJpeg(
    jpegBytes,
    canvas.width,
    canvas.height,
  );
  const blob = new Blob([pdfBytes.buffer as ArrayBuffer], {
    type: 'application/pdf',
  });
  const slug = sanitizeFilenameSegment(data.nickname);
  triggerBlobDownload(blob, `pyquest-certificate-${slug}.pdf`);
}
