import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DUNE_CHARACTERS, type DuneCharacter } from '../data/characters';
import { normalizeSearchText } from '../utils/classicGame';
import { CharacterAvatar } from './CharacterAvatar';

interface CharacterSearchProps {
  guessedIds: Set<string>;
  disabled: boolean;
  onSelect: (character: DuneCharacter) => void;
}

interface SearchMatch {
  character: DuneCharacter;
  matchedAlias: string | null;
}

export function CharacterSearch({
  guessedIds,
  disabled,
  onSelect,
}: CharacterSearchProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const availableCharacters = useMemo(
    () => DUNE_CHARACTERS.filter((c) => !guessedIds.has(c.id)),
    [guessedIds]
  );

  const matches = useMemo<SearchMatch[]>(() => {
    const q = normalizeSearchText(query);
    if (!q) {
      return availableCharacters.slice(0, 8).map((character) => ({
        character,
        matchedAlias: null,
      }));
    }

    const scored: { match: SearchMatch; score: number }[] = [];

    for (const character of availableCharacters) {
      const normName = normalizeSearchText(character.name);
      if (normName.startsWith(q)) {
        scored.push({
          match: { character, matchedAlias: null },
          score: 0,
        });
        continue;
      }

      if (normName.includes(q)) {
        scored.push({
          match: { character, matchedAlias: null },
          score: 1,
        });
        continue;
      }

      const aliasHit = character.aliases?.find((alias) =>
        normalizeSearchText(alias).includes(q)
      );
      if (aliasHit) {
        const starts = normalizeSearchText(aliasHit).startsWith(q);
        scored.push({
          match: { character, matchedAlias: aliasHit },
          score: starts ? 2 : 3,
        });
      }
    }

    scored.sort(
      (a, b) =>
        a.score - b.score ||
        a.match.character.name.localeCompare(b.match.character.name)
    );

    return scored.slice(0, 8).map((item) => item.match);
  }, [availableCharacters, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, matches.length]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const commitCharacter = (character: DuneCharacter) => {
    onSelect(character);
    setQuery('');
    setIsOpen(false);
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) =>
        matches.length > 0 ? (prev + 1) % matches.length : 0
      );
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) =>
        matches.length > 0 ? (prev - 1 + matches.length) % matches.length : 0
      );
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      if (matches.length > 0) {
        const chosen = matches[Math.min(activeIndex, matches.length - 1)];
        commitCharacter(chosen.character);
      }
      return;
    }

    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const showDropdown = isOpen && !disabled && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative z-30 mx-auto w-full max-w-[285px]">
      {/* Chamfered brutalist search bar */}
      <div className="dune-monolith-shell dune-monolith-shell--primary p-[1px]">
        <div className="dune-monolith-surface dune-monolith-surface--primary relative flex items-center gap-2 px-3 py-2 backdrop-blur-md">
          <Search
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#E2C08D]/70"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={showDropdown}
            aria-controls="dunedle-character-listbox"
            aria-autocomplete="list"
            aria-label={t.searchPlaceholder}
            disabled={disabled}
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? t.searchCompleted : t.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-[13px] text-[#F8E7BF] placeholder:text-[#E2C08D]/45 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          />

          {query && !disabled ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={t.clearSearch}
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#E2C08D]/55 transition-colors hover:bg-white/10 hover:text-[#F8E7BF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}

          <button
            type="button"
            disabled={disabled || matches.length === 0 || !query.trim()}
            onClick={() => {
              if (matches.length > 0) {
                commitCharacter(
                  matches[Math.min(activeIndex, matches.length - 1)].character
                );
              }
            }}
            aria-label={t.submitGuess}
            title={t.submitGuess}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#BAE6FD] transition-all hover:bg-[#38BDF8]/25 disabled:cursor-not-allowed disabled:border-[#E2C08D]/15 disabled:bg-white/[0.04] disabled:text-[#E2C08D]/35"
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Autocomplete dropdown — instant 1-click / 1-tap submission */}
      {showDropdown ? (
        <div
          id="dunedle-character-listbox"
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+6px)] max-h-64 overflow-y-auto rounded-sm border border-[#E2C08D]/30 bg-[#100C09]/95 py-1 shadow-[0_20px_48px_-10px_rgba(0,0,0,0.92)] backdrop-blur-xl"
        >
          {matches.length === 0 ? (
            <div className="px-4 py-3 text-center text-xs text-[#E2C08D]/55">
              {t.searchNoMatch(query.trim())}
            </div>
          ) : (
            matches.map(({ character, matchedAlias }, idx) => {
              const isHighlighted = idx === activeIndex;
              return (
                <button
                  key={character.id}
                  type="button"
                  role="option"
                  aria-selected={isHighlighted}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => commitCharacter(character)}
                  className={`flex w-full cursor-pointer items-center gap-3 px-3.5 py-2 text-left transition-colors ${
                    isHighlighted
                      ? 'bg-[#38BDF8]/12 text-white'
                      : 'text-[#F6E3B4] hover:bg-white/[0.05]'
                  }`}
                >
                  <CharacterAvatar character={character} size="md" />

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium text-[#FBE8C2]">
                      {character.name}
                    </div>
                    <div className="truncate text-[11px] text-[#E2C08D]/65">
                      {matchedAlias ? (
                        <>
                          {t.searchAliasLabel}{' '}
                          <span className="text-[#38BDF8]">{matchedAlias}</span>
                        </>
                      ) : (
                        character.house
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      ) : null}
    </div>
  );
}
