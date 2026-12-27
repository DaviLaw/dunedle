import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHARACTER_BY_ID, type DuneCharacter } from '../data/characters';
import { getTodayUtcKey } from '../utils/classicGame';
import { getDailyPortraitCharacter } from '../utils/portraitGame';

const PORTRAIT_DAILY_STORAGE_KEY = 'dunedle_portrait_daily_v1';

interface StoredPortraitDaily {
  dateUtc: string;
  targetId: string;
  guessIds: string[];
  won: boolean;
  hint1Revealed: boolean;
  hint2Revealed: boolean;
}

function createEmptyPortraitDaily(
  dateUtc: string,
  targetId: string
): StoredPortraitDaily {
  return {
    dateUtc,
    targetId,
    guessIds: [],
    won: false,
    hint1Revealed: false,
    hint2Revealed: false,
  };
}

function loadPortraitDaily(): StoredPortraitDaily {
  const todayUtc = getTodayUtcKey();
  const target = getDailyPortraitCharacter();

  if (typeof window === 'undefined') {
    return createEmptyPortraitDaily(todayUtc, target.id);
  }

  try {
    const raw = window.localStorage.getItem(PORTRAIT_DAILY_STORAGE_KEY);
    if (!raw) return createEmptyPortraitDaily(todayUtc, target.id);
    const parsed = JSON.parse(raw) as Partial<StoredPortraitDaily>;

    if (parsed.dateUtc !== todayUtc || parsed.targetId !== target.id) {
      return createEmptyPortraitDaily(todayUtc, target.id);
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
    return createEmptyPortraitDaily(todayUtc, target.id);
  }
}

export function usePortraitGame(onWin: (tries: number) => void) {
  const [daily, setDaily] = useState<StoredPortraitDaily>(() =>
    loadPortraitDaily()
  );
  const [latestGuessId, setLatestGuessId] = useState<string | null>(null);

  const target = useMemo(() => getDailyPortraitCharacter(), [daily.dateUtc]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PORTRAIT_DAILY_STORAGE_KEY,
        JSON.stringify(daily)
      );
    } catch {
      // Ignore storage errors
    }
  }, [daily]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const todayUtc = getTodayUtcKey();
      const nextTarget = getDailyPortraitCharacter();
      setDaily((prev) =>
        prev.dateUtc === todayUtc && prev.targetId === nextTarget.id
          ? prev
          : createEmptyPortraitDaily(todayUtc, nextTarget.id)
      );
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!latestGuessId) return;
    const timeoutId = window.setTimeout(() => setLatestGuessId(null), 650);
    return () => window.clearTimeout(timeoutId);
  }, [latestGuessId]);

  const guessesChronological = useMemo<DuneCharacter[]>(() => {
    return daily.guessIds
      .map((id) => CHARACTER_BY_ID[id])
      .filter((c): c is DuneCharacter => Boolean(c));
  }, [daily.guessIds]);

  const guessesNewestFirst = useMemo(
    () => [...guessesChronological].reverse(),
    [guessesChronological]
  );

  const guessedIdSet = useMemo(
    () => new Set(daily.guessIds),
    [daily.guessIds]
  );

  const wrongGuessesCount = useMemo(
    () => guessesChronological.filter((c) => c.id !== target.id).length,
    [guessesChronological, target.id]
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

  const toggleHint1 = useCallback(() => {
    setDaily((prev) => {
      const nextOpen = !prev.hint1Revealed;
      return {
        ...prev,
        hint1Revealed: nextOpen,
        hint2Revealed: nextOpen ? false : prev.hint2Revealed,
      };
    });
  }, []);

  const toggleHint2 = useCallback(() => {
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
    totalTries: daily.guessIds.length,
    wrongGuessesCount,
    guessesChronological,
    guessesNewestFirst,
    guessedIdSet,
    latestGuessId,
    hint1Revealed: daily.hint1Revealed,
    hint2Revealed: daily.hint2Revealed,
    submitGuess,
    toggleHint1,
    toggleHint2,
  };
}
