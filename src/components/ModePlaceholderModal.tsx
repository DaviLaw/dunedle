import { CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Modal } from './Modal';
import type { GameModeConfig } from '../types/game';

interface ModePlaceholderModalProps {
  mode: GameModeConfig | null;
  cycleNumber: number;
  countdown: string;
  isSolved: boolean;
  onToggleSolved: () => void;
  onClose: () => void;
  onOpenHowToPlay: () => void;
}

export function ModePlaceholderModal({
  mode,
  cycleNumber,
  countdown,
  isSolved,
  onToggleSolved,
  onClose,
  onOpenHowToPlay,
}: ModePlaceholderModalProps) {
  const { lang, t } = useLanguage();
  if (!mode) return null;

  const localizedTitle =
    mode.id === 'classic'
      ? t.modeClassicTitle
      : mode.id === 'quote'
        ? t.modeQuoteTitle
        : t.modePortraitTitle;

  const localizedDesc =
    mode.id === 'classic'
      ? t.modeClassicDesc
      : mode.id === 'quote'
        ? t.modeQuoteDesc
        : t.modePortraitDesc;

  return (
    <Modal
      isOpen={Boolean(mode)}
      onClose={onClose}
      title={
        lang === 'pt'
          ? `${t.modeSuffix} ${localizedTitle}`
          : `${localizedTitle} ${t.modeSuffix}`
      }
      subtitle={t.dailyPuzzleMeta(cycleNumber, mode.estimatedTime)}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[13px] leading-relaxed text-[#E5C687]/85">
            {localizedDesc}
          </p>
          {isSolved ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              <CheckCircle2 className="h-3 w-3" />
              {t.solvedBadge}
            </span>
          ) : null}
        </div>

        {/* Interactive placeholder status box */}
        <div className="rounded-xl border border-[#E59A3C]/25 bg-[#E59A3C]/[0.07] p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#F4C27A]">
            <Sparkles className="h-3.5 w-3.5 text-[#F4C27A]" />
            <span>{t.dailyChallengeReady}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#E5C687]/72">
            {t.placeholderResetNote(localizedTitle, countdown)}
          </p>

          <button
            type="button"
            onClick={onToggleSolved}
            className={`mt-3 w-full cursor-pointer rounded-lg border px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
              isSolved
                ? 'border-amber-200/20 bg-black/40 text-[#E5C687]/80 hover:border-amber-200/40'
                : 'border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#BAE6FD] hover:bg-[#38BDF8]/25'
            }`}
          >
            {isSolved ? t.previewResetSolved : t.previewMarkSolved}
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenHowToPlay();
            }}
            className="flex-1 cursor-pointer rounded-xl border border-amber-200/20 bg-black/45 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#E5C687]/85 uppercase transition-colors hover:border-amber-200/35 hover:text-[#F6E3B4]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.rulesBtn}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 cursor-pointer rounded-xl border border-[#E59A3C]/45 bg-[#C87D32]/30 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#F8E7BF] uppercase transition-all hover:border-[#F4C27A]/60 hover:bg-[#C87D32]/45 active:scale-[0.99]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.backHome}
          </button>
        </div>
      </div>
    </Modal>
  );
}
