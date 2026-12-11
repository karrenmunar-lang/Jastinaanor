import { Check, Cloud, Copy, Download, ExternalLink, LogIn, LogOut, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type { EnsembleStats } from '../utils/castLogic';

interface HeroSectionProps {
  isEditMode: boolean;
  stats: EnsembleStats;
  onOpenBatchModal: () => void;
  onExportCast: () => void;
  authReady: boolean;
  userEmail: string | null;
  isOwnerSignedIn: boolean;
  isSyncingCloud: boolean;
  cloudMessage: string | null;
  cloudError: string | null;
  unauthorizedDomainHost: string | null;
  firebaseProjectId: string;
  hasUnsyncedLocalData: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onSyncLocalToCloud: () => void;
}

export function HeroSection({
  isEditMode,
  stats,
  onOpenBatchModal,
  onExportCast,
  authReady,
  userEmail,
  isOwnerSignedIn,
  isSyncingCloud,
  cloudMessage,
  cloudError,
  unauthorizedDomainHost,
  firebaseProjectId,
  hasUnsyncedLocalData,
  onSignIn,
  onSignOut,
  onSyncLocalToCloud,
}: HeroSectionProps) {
  const [copiedDomain, setCopiedDomain] = useState(false);

  function handleCopyDomain() {
    if (!unauthorizedDomainHost || !navigator.clipboard) return;
    void navigator.clipboard.writeText(unauthorizedDomainHost).then(() => {
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    });
  }

  return (
    <section className="mx-auto max-w-[1040px] px-6 pt-2 pb-4">
      <h1 className="sr-only">The Great Gatsby</h1>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-xs text-slate-200">
        <p className="tracking-wider text-amber-300/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
          1925 · Tragedy Novel
        </p>

        {isEditMode ? (
          <div className="flex flex-wrap items-center gap-4">
            <span
              data-testid="hero-upload-progress"
              className="font-semibold text-[#FBBF24] tabular-nums"
            >
              {stats.uploadedCount} of {stats.total} Portraits Uploaded
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenBatchModal}
              className="text-slate-100 underline underline-offset-4 hover:text-[#FBBF24]"
            >
              Quick Batch Upload All 9
            </button>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={onExportCast}
              className="text-amber-200 underline underline-offset-4 hover:text-[#FBBF24]"
            >
              Export Cast JSON
            </button>
          </div>
        ) : (
          <p className="text-stone-200/90">
            F. Scott Fitzgerald · Nine-Member Ensemble Study
          </p>
        )}
      </div>

      {isEditMode && (
        <div
          data-testid="owner-cloud-sync-bar"
          className="mt-4 flex flex-col justify-between gap-3 rounded-lg border border-amber-300/30 bg-black/55 px-4 py-3 text-xs backdrop-blur-xs sm:flex-row sm:items-center"
        >
          <div className="space-y-1.5">
            {!authReady ? (
              <p className="text-stone-300">Checking cloud sync status...</p>
            ) : isOwnerSignedIn ? (
              <p className="flex items-center gap-1.5 font-medium text-emerald-300">
                <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Cloud Sync Active ({userEmail}) — uploaded photos appear for all Vercel &amp; web viewers
                </span>
              </p>
            ) : userEmail ? (
              <p className="text-amber-200">
                Signed in as <strong>{userEmail}</strong>. Sign in with the owner Google account to publish photos to all viewers.
              </p>
            ) : (
              <p className="text-stone-200">
                Sign in with your Google account so uploaded photos publish live to Vercel, Share links, and all viewers.
              </p>
            )}

            {authReady && hasUnsyncedLocalData && !isOwnerSignedIn && (
              <p className="font-medium text-amber-300">
                Warning: Some uploaded photos are saved only on this device and are NOT visible to other viewers yet.
              </p>
            )}

            {cloudMessage && (
              <p className="text-emerald-200">{cloudMessage}</p>
            )}

            {cloudError && (
              <div role="alert" className="space-y-2 rounded-md border border-red-400/30 bg-red-950/60 p-2.5 text-red-200">
                <p>{cloudError}</p>
                {unauthorizedDomainHost && (
                  <div className="space-y-2 text-[11px] text-stone-200">
                    <p>
                      To sign in from <strong>{unauthorizedDomainHost}</strong>: add it under Firebase Authentication → Settings → Authorized domains, <strong>or</strong> upload photos here and click <strong>Download published-cast.json</strong> to put in <code className="text-amber-200">public/published-cast.json</code> on GitHub.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`https://console.firebase.google.com/project/${firebaseProjectId}/authentication/settings`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#F59E0B] px-2.5 py-1 font-semibold text-neutral-950 hover:bg-[#FBBF24]"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        <span>Open Firebase Authorized Domains</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDomain}
                        className="inline-flex items-center gap-1 rounded border border-white/25 bg-black/50 px-2.5 py-1 text-stone-100 hover:border-amber-300"
                      >
                        {copiedDomain ? (
                          <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{copiedDomain ? 'Copied!' : `Copy ${unauthorizedDomainHost}`}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onExportCast}
                        className="inline-flex items-center gap-1 rounded border border-amber-300/40 bg-black/50 px-2.5 py-1 text-amber-200 hover:border-[#F59E0B]"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        <span>Download published-cast.json</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {authReady && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {isOwnerSignedIn ? (
                <>
                  <button
                    type="button"
                    onClick={onSyncLocalToCloud}
                    disabled={isSyncingCloud}
                    className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/40 bg-black/40 px-3 py-1.5 text-xs font-medium text-amber-200 hover:border-[#F59E0B] hover:text-[#FBBF24] disabled:opacity-60 whitespace-nowrap"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isSyncingCloud ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isSyncingCloud ? 'Syncing...' : 'Sync to Cloud'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs text-stone-200 hover:text-white whitespace-nowrap"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] px-3.5 py-1.5 text-xs font-semibold text-neutral-950 hover:bg-[#FBBF24] whitespace-nowrap"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{userEmail ? 'Switch Account' : 'Sign in to Sync Photos'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
