import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHARACTER_BY_ID, type DuneCharacter } from '../data/characters';
import {
  evaluateClassicGuess,
  getDailyClassicCharacter,
  getTodayUtcKey,
  type ClassicGuessEvaluation,
} from '../utils/classicGame';

const CLASSIC_DAILY_STORAGE_KEY = 'dunedle_classic_daily_v1';

interface StoredClassicDaily {
  dateUtc: string;
  targetId: string;
  guessIds: string[];
  won: boolean;
  hint1Revealed: boolean;
  hint2Revealed: boolean;
}

function createEmptyDaily(
  dateUtc: string,
  targetId: string
): StoredClassicDaily {
  return {
    dateUtc,
    targetId,
    guessIds: [],
    won: false,
    hint1Revealed: false,
    hint2Revealed: false,
  };
}

function loadClassicDaily(): StoredClassicDaily {
  const todayUtc = getTodayUtcKey();
  const target = getDailyClassicCharacter();

  if (typeof window === 'undefined') {
    return createEmptyDaily(todayUtc, target.id);
  }

  try {
    const raw = window.localStorage.getItem(CLASSIC_DAILY_STORAGE_KEY);
    if (!raw) return createEmptyDaily(todayUtc, target.id);
    const parsed = JSON.parse(raw) as Partial<StoredClassicDaily>;

    // Reset if UTC day rolled over or the daily target changed
    if (parsed.dateUtc !== todayUtc || parsed.targetId !== target.id) {
      return createEmptyDaily(todayUtc, target.id);
    }

    const validGuessIds = Array.isArray(parsed.guessIds)
      ? parsed.guessIds.filter(
          (id): id is string =>
            typeof id === 'string' && Boolean(CHARACTER_BY_ID[id])
        )
      : [];

    const won = validGuessIds.some((id) => id === target.id);

    return {
      dateUtc: todayUtc,
      targetId: target.id,
      guessIds: validGuessIds,
      won,
      hint1Revealed: Boolean(parsed.hint1Revealed),
      hint2Revealed: Boolean(parsed.hint2Revealed),
    };
  } catch {
    return createEmptyDaily(todayUtc, target.id);
  }
}

export function useClassicGame(onWin: (tries: number) => void) {
  const [daily, setDaily] = useState<StoredClassicDaily>(() =>
    loadClassicDaily()
  );
  const [latestGuessId, setLatestGuessId] = useState<string | null>(null);
  // If already won in localStorage on mount, show Victory Card immediately.
  // If won during this session, wait until all 6 green tiles finish revealing (~3s).
  const [showVictoryCard, setShowVictoryCard] = useState<boolean>(
    () => daily.won
  );

  const target = useMemo(() => getDailyClassicCharacter(), [daily.dateUtc]);

  // Persist daily progress to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        CLASSIC_DAILY_STORAGE_KEY,
        JSON.stringify(daily)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [daily]);

  // Watch for 00:00 UTC rollover while tab stays open
  useEffect(() => {
    const timer = window.setInterval(() => {
      const todayUtc = getTodayUtcKey();
      const nextTarget = getDailyClassicCharacter();
      setDaily((prev) =>
        prev.dateUtc === todayUtc && prev.targetId === nextTarget.id
          ? prev
          : createEmptyDaily(todayUtc, nextTarget.id)
      );
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  // Reveal Victory Card only after the 6th green attribute tile finishes flipping (2475ms delay + 1150ms flip)
  useEffect(() => {
    if (!daily.won) {
      setShowVictoryCard(false);
      return;
    }
    if (showVictoryCard) return;

    const timeoutId = window.setTimeout(() => {
      setShowVictoryCard(true);
    }, 3750);
    return () => window.clearTimeout(timeoutId);
  }, [daily.won, showVictoryCard]);

  // Clear latestGuessId once the staggered flip finishes so rows always rest at opacity: 1
  useEffect(() => {
    if (!latestGuessId) return;
    const timeoutId = window.setTimeout(() => {
      setLatestGuessId(null);
    }, 3850);
    return () => window.clearTimeout(timeoutId);
  }, [latestGuessId]);

  const evaluationsChronological = useMemo<ClassicGuessEvaluation[]>(() => {
    return daily.guessIds
      .map((id) => CHARACTER_BY_ID[id])
      .filter((char): char is DuneCharacter => Boolean(char))
      .map((char) => evaluateClassicGuess(char, target));
  }, [daily.guessIds, target]);

  const evaluationsNewestFirst = useMemo(
    () => [...evaluationsChronological].reverse(),
    [evaluationsChronological]
  );

  const guessedIdSet = useMemo(
    () => new Set(daily.guessIds),
    [daily.guessIds]
  );

  const wrongGuessesCount = useMemo(
    () => evaluationsChronological.filter((ev) => !ev.isCorrect).length,
    [evaluationsChronological]
  );

  const submitGuess = useCallback(
    (character: DuneCharacter) => {
      if (daily.won || guessedIdSet.has(character.id)) return;

      const isCorrect = character.id === target.id;
      const nextGuessIds = [...daily.guessIds, character.id];

      setLatestGuessId(character.id);
      setDaily((prev) => ({
        ...prev,
        targetId: target.id,
        guessIds: nextGuessIds,
        won: prev.won || isCorrect,
      }));

      if (isCorrect) {
        onWin(nextGuessIds.length);
      }
    },
    [daily.guessIds, daily.won, guessedIdSet, onWin, target.id]
  );

  const revealHint1 = useCallback(() => {
    setDaily((prev) => {
      const nextOpen = !prev.hint1Revealed;
      return {
        ...prev,
        hint1Revealed: nextOpen,
        hint2Revealed: nextOpen ? false : prev.hint2Revealed,
      };
    });
  }, []);

  const revealHint2 = useCallback(() => {
    setDaily((prev) => {
      const nextOpen = !prev.hint2Revealed;
      return {
        ...prev,
        hint1Revealed: nextOpen ? false : prev.hint1Revealed,
        hint2Revealed: nextOpen,
      };
    });
  }, []);

  return {
    target,
    won: daily.won,
    showVictoryCard,
    totalTries: daily.guessIds.length,
    wrongGuessesCount,
    evaluationsChronological,
    evaluationsNewestFirst,
    guessedIdSet,
    latestGuessId,
    hint1Revealed: daily.hint1Revealed,
    hint2Revealed: daily.hint2Revealed,
    submitGuess,
    revealHint1,
    revealHint2,
  };
}
