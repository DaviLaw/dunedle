import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Modal } from './Modal';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const { t } = useLanguage();
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setMessage('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t.feedbackTitle}
      subtitle={t.feedbackSubtitle}
    >
      {submitted ? (
        <div className="flex flex-col items-center py-4 text-center">
          <CheckCircle2 className="h-9 w-9 text-[#38BDF8] drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]" />
          <h3
            className="mt-3 text-xs font-semibold tracking-[0.2em] text-[#F6E3B4] uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.feedbackLogged}
          </h3>
          <p className="mt-1.5 text-xs text-[#E5C687]/70">{t.feedbackThanks}</p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-5 cursor-pointer rounded-xl border border-amber-200/25 bg-[#C87D32]/20 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#F6E3B4] uppercase transition-colors hover:bg-[#C87D32]/35"
          >
            {t.feedbackReturn}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            {t.feedbackCategories.map((item, idx) => {
              const active = categoryIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCategoryIndex(idx)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] transition-colors ${
                    active
                      ? 'border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#BAE6FD]'
                      : 'border-amber-200/15 bg-black/35 text-[#E5C687]/70 hover:border-amber-200/30'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div>
            <label
              htmlFor="dunedle-feedback-input"
              className="mb-1.5 block text-xs text-[#E5C687]/70"
            >
              {t.feedbackMessageLabel}
            </label>
            <textarea
              id="dunedle-feedback-input"
              rows={3}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={t.feedbackPlaceholder}
              className="w-full resize-none rounded-xl border border-amber-200/20 bg-black/50 px-3 py-2.5 text-xs text-[#F6E3B4] placeholder:text-[#E5C687]/35 focus:border-[#38BDF8]/60 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl border border-amber-200/30 bg-gradient-to-r from-[#C87D32]/35 via-[#C87D32]/45 to-[#C87D32]/35 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#F8E7BF] uppercase transition-all hover:border-amber-200/50 hover:from-[#C87D32]/45 hover:to-[#C87D32]/45 active:scale-[0.99]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.feedbackSend}
          </button>
        </form>
      )}
    </Modal>
  );
}
