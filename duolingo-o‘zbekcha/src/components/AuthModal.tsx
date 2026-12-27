import React, { useState } from 'react';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { UiStrings } from '../data/translations';
import { DuoOwlMascot } from './DuoIcons';

interface AuthModalProps {
  mode: 'signup' | 'signin';
  strings: UiStrings;
  onSuccess: () => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  mode,
  strings,
  onSuccess,
  onClose,
}) => {
  const [activeMode, setActiveMode] = useState<'signup' | 'signin'>(mode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      onSuccess();
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        setError(strings.auth.popupClosedError);
      } else {
        setError(strings.auth.genericError);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/45 z-[70] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-md w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-7 relative shadow-2xl animate-duo-pop text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-[#AFAFAF] hover:text-[#4B4B4B] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
          aria-label={strings.guidebook.close}
        >
          <X className="w-5 h-5" />
        </button>

        <DuoOwlMascot mood="wave" className="w-28 h-28 mx-auto mb-2" />

        <h2 className="font-display font-black text-[26px] text-[#3C3C3C] mb-1.5">
          {activeMode === 'signup' ? strings.auth.createTitle : strings.auth.signInTitle}
        </h2>
        <p className="text-[15px] text-[#777777] mb-6 leading-snug">
          {activeMode === 'signup' ? strings.auth.createSubtitle : strings.auth.signInSubtitle}
        </p>

        <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 mb-6 text-left space-y-2.5">
          {strings.auth.benefits.map((benefit) => (
            <div key={benefit} className="flex items-start gap-2.5 text-sm font-semibold text-[#4B4B4B]">
              <CheckCircle2 className="w-5 h-5 text-[#58CC02] shrink-0 mt-0.5" strokeWidth={2.5} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-[#FFDFE0] text-[#EA2B2B] text-sm font-bold flex items-center gap-2 text-left">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full duo-btn-outline py-3.5 px-5 rounded-2xl font-display font-extrabold text-[15px] text-[#3C3C3C] flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
            />
            <path
              fill="#34A853"
              d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09Z"
            />
            <path
              fill="#EA4335"
              d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
            />
          </svg>
          <span>{loading ? strings.auth.signingIn : strings.auth.continueWithGoogle}</span>
        </button>

        <div className="mt-5 text-sm text-[#777777] font-semibold">
          {activeMode === 'signup' ? strings.auth.alreadyHaveAccount : strings.auth.noAccountYet}{' '}
          <button
            type="button"
            onClick={() => {
              setActiveMode(activeMode === 'signup' ? 'signin' : 'signup');
              setError(null);
            }}
            className="text-[#1CB0F6] font-extrabold hover:underline cursor-pointer"
          >
            {activeMode === 'signup' ? strings.rightPanel.signInBtn : strings.rightPanel.createProfileBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
