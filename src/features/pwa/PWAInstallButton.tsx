import { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { usePWAInstall } from '@/features/pwa/usePWAInstall';
import { Button, Modal } from '@/ui';

export interface PWAInstallButtonProps {
  compact?: boolean;
}

/**
 * In-app PWA Install Prompt Button
 * - Hides automatically when already running in standalone mode
 * - Triggers native beforeinstallprompt on Chromium / Android / Desktop
 * - Shows guided Add-to-Home-Screen modal on iOS Safari
 */
export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <Button
        variant="secondary"
        size={compact ? 'md' : 'md'}
        leftIcon={<Download className="h-4 w-4" />}
        onClick={() => void install()}
        aria-label={COPY.pwa.installAria}
        className={compact ? 'h-9 px-3 text-[13px]' : 'h-11 px-4 text-[14px]'}
      >
        {COPY.pwa.installBtn}
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button
          variant="secondary"
          size="md"
          leftIcon={<Smartphone className="h-4 w-4" />}
          onClick={() => setShowIOSGuide(true)}
          aria-label={COPY.pwa.installAria}
          className={compact ? 'h-9 px-3 text-[13px]' : 'h-11 px-4 text-[14px]'}
        >
          {COPY.pwa.iosInstallBtn}
        </Button>

        <Modal
          open={showIOSGuide}
          onClose={() => setShowIOSGuide(false)}
          title={COPY.pwa.iosModalTitle}
          footer={
            <Button variant="primary" onClick={() => setShowIOSGuide(false)}>
              {COPY.pwa.iosCloseBtn}
            </Button>
          }
        >
          <div className="flex flex-col gap-3 text-[15px] text-ink">
            <p>{COPY.pwa.iosStep1}</p>
            <p>{COPY.pwa.iosStep2}</p>
          </div>
        </Modal>
      </>
    );
  }

  return null;
}
