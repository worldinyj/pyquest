import { WifiOff } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useOnlineStatus } from '@/features/pwa/useOnlineStatus';

/**
 * Non-intrusive offline connectivity banner using PyQuest design tokens
 */
export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 z-50 flex max-w-md items-center gap-2 rounded-button border border-accent/60 bg-accent-tint px-3.5 py-2 text-[13px] font-bold text-accent-ink shadow-lift sm:bottom-4"
    >
      <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{COPY.pwa.offlineBanner}</span>
    </div>
  );
}
