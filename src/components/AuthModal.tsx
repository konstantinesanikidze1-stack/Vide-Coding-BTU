import { useState, FormEvent } from 'react';
import { X, Mail, User } from 'lucide-react';

interface AuthModalProps {
  open: boolean;
  initialName: string;
  onClose: () => void;
  onSignIn: (name: string) => void;
  onGuestMode: () => void;
}

export function AuthModal({
  open,
  initialName,
  onClose,
  onSignIn,
  onGuestMode,
}: AuthModalProps) {
  const [name, setName] = useState(initialName || '');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('გთხოვთ შეიყვანოთ სწორი ელფოსტა.');
      return;
    }
    setError('');
    const displayName = trimmedName || trimmedEmail.split('@')[0];
    onSignIn(displayName);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#1E293B] border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 id="auth-modal-title" className="text-xl font-bold text-white">
            შესვლა SplitGeo-ში
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="დახურვა"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-white/70 mb-5 leading-relaxed">
          დემო რეჟიმი — შენი სახელი და ქულა ადგილობრივად შეინახება ბრაუზერში.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="auth-name" className="block text-sm font-medium text-white/85 mb-1.5">
              სახელი
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="მაგ: გიორგი"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/15 text-white placeholder:text-white/35 text-sm focus:border-[#34D399]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-email" className="block text-sm font-medium text-white/85 mb-1.5">
              სტუდენტური ელფოსტა
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@university.edu.ge"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/15 text-white placeholder:text-white/35 text-sm focus:border-[#34D399]"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-rose-300 font-medium" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-[#0F172A] font-bold text-sm transition-colors"
          >
            შესვლა
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={onGuestMode}
            className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white/90 font-medium text-sm transition-colors"
          >
            სტუმრის რეჟიმით გაგრძელება
          </button>
        </div>
      </div>
    </div>
  );
}
