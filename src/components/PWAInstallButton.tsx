import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'sidebar' | 'outline';
  className?: string;
}

export function PWAInstallButton({ variant = 'outline', className = '' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const buttonClasses =
    variant === 'primary'
      ? 'inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0'
      : variant === 'sidebar'
        ? 'flex w-full items-center gap-2 rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs font-medium text-teal-900 transition-colors hover:bg-teal-100/80 whitespace-nowrap'
        : 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0';

  return (
    <>
      <button type="button" onClick={handleClick} className={`${buttonClasses} ${className}`}>
        {isIOS ? <Smartphone className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        <span>{isIOS ? 'Install on iOS' : 'Install App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 id="pwa-install-guide-title" className="font-display text-lg font-bold text-slate-900">
                {isIOS ? 'Install on iPhone or iPad' : 'Install Ledgerwise as an App'}
              </h3>
              <button
                type="button"
                aria-label="Close install instructions"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li>1. Open this app in Safari (outside embedded previews).</li>
                <li>
                  2. Tap the <strong>Share</strong> icon in Safari’s toolbar.
                </li>
                <li>
                  3. Scroll down and tap <strong>Add to Home Screen</strong>, then confirm{' '}
                  <strong>Add</strong>.
                </li>
              </ol>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <p>
                  Open the app URL directly in Chrome, Edge, or Brave (not inside an embedded
                  preview frame), then:
                </p>
                <ol className="space-y-2 text-sm text-slate-700">
                  <li>
                    1. Click the <strong>Install</strong> icon in the right side of the address bar,
                    or open the browser menu (⋮).
                  </li>
                  <li>
                    2. Choose <strong>Install Ledgerwise</strong> (or{' '}
                    <strong>Cast, save, and share → Install page as app</strong>).
                  </li>
                </ol>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 shadow-md"
    >
      <WifiOff className="h-3.5 w-3.5 text-amber-700" />
      <span>Offline Mode — Local budget data stays available</span>
    </div>
  );
}
