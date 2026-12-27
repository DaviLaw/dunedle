import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHARACTER_BY_ID, type DuneCharacter } from '../data/characters';
import { getTodayUtcKey } from '../utils/classicGame';
import { getDailyQuote, getQuoteSpeaker } from '../utils/quoteGame';

const QUOTE_DAILY_STORAGE_KEY = 'dunedle_quote_daily_v1';

interface StoredQuoteDaily {
  dateUtc: string;
  quoteId: string;
  guessIds: string[];
  won: boolean;
  hint1Revealed: boolean;
  hint2Revealed: boolean;
}

function createEmptyQuoteDaily(
  dateUtc: string,
  quoteId: string
): StoredQuoteDaily {
  return {
    dateUtc,
    quoteId,
    guessIds: [],
    won: false,
    hint1Revealed: false,
    hint2Revealed: false,
  };
}

function loadQuoteDaily(): StoredQuoteDaily {
  const todayUtc = getTodayUtcKey();
  const dailyQuote = getDailyQuote();

  if (typeof window === 'undefined') {
    return createEmptyQuoteDaily(todayUtc, dailyQuote.id);
  }

  try {
    const raw = window.localStorage.getItem(QUOTE_DAILY_STORAGE_KEY);
    if (!raw) return createEmptyQuoteDaily(todayUtc, dailyQuote.id);
    const parsed = JSON.parse(raw) as Partial<StoredQuoteDaily>;

    if (parsed.dateUtc !== todayUtc || parsed.quoteId !== dailyQuote.id) {
      return createEmptyQuoteDaily(todayUtc, dailyQuote.id);
    }

    const validGuessIds = Array.isArray(parsed.guessIds)
      ? parsed.guessIds.filter(
          (id): id is string =>
            typeof id === 'string' && Boolean(CHARACTER_BY_ID[id])
        )
      : [];

    const won = validGuessIds.some((id) => id === dailyQuote.characterId);

    return {
      dateUtc: todayUtc,
      quoteId: dailyQuote.id,
      guessIds: validGuessIds,
      won,
      hint1Revealed: Boolean(parsed.hint1Revealed),
      hint2Revealed: Boolean(parsed.hint2Revealed),
    };
  } catch {
    return createEmptyQuoteDaily(todayUtc, dailyQuote.id);
  }
}

export function useQuoteGame(onWin: (tries: number) => void) {
  const [daily, setDaily] = useState<StoredQuoteDaily>(() => loadQuoteDaily());
  const [latestGuessId, setLatestGuessId] = useState<string | null>(null);

  const dailyQuote = useMemo(() => getDailyQuote(), [daily.dateUtc]);
  const speaker = useMemo(() => getQuoteSpeaker(dailyQuote), [dailyQuote]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        QUOTE_DAILY_STORAGE_KEY,
        JSON.stringify(daily)
      );
    } catch {
      // Ignore storage errors
    }
  }, [daily]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const todayUtc = getTodayUtcKey();
      const nextQuote = getDailyQuote();
      setDaily((prev) =>
        prev.dateUtc === todayUtc && prev.quoteId === nextQuote.id
          ? prev
          : createEmptyQuoteDaily(todayUtc, nextQuote.id)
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
    () =>
      guessesChronological.filter((c) => c.id !== dailyQuote.characterId)
        .length,
    [dailyQuote.characterId, guessesChronological]
  );

  const submitGuess = useCallback(
    (character: DuneCharacter) => {
      if (daily.won || guessedIdSet.has(character.id)) return;

      const isCorrect = character.id === dailyQuote.characterId;
      const nextGuessIds = [...daily.guessIds, character.id];

      setLatestGuessId(character.id);
      setDaily((prev) => ({
        ...prev,
        quoteId: dailyQuote.id,
        guessIds: nextGuessIds,
        won: prev.won || isCorrect,
      }));

      if (isCorrect) {
        onWin(nextGuessIds.length);
      }
    },
    [
      daily.guessIds,
      daily.won,
      dailyQuote.characterId,
      dailyQuote.id,
      guessedIdSet,
      onWin,
    ]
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
    dailyQuote,
    speaker,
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
