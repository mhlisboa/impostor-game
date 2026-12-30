import { Minus, Plus, Shuffle, Undo2, UserPlus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import AddForm from '../components/AddForm.tsx'
import Button from '../components/Button.tsx'
import Screen from '../components/Screen.tsx'
import ScreenHeader from '../components/ScreenHeader.tsx'
import Section from '../components/Section.tsx'
import SortableList from '../components/SortableList.tsx'
import {
  createSession,
  eligibleWords,
  maxImpostors,
  validateSetup,
  type GameSession,
} from '../features/game/engine.ts'
import { getModes } from '../features/game/modes.ts'
import { participantFromPlayer, validatePlayerName } from '../features/players/usePlayers.ts'
import { useI18n } from '../i18n/index.ts'
import type {
  ImpostorMode,
  Participant,
  Player,
  Preferences,
  WordBankData,
} from '../types/index.ts'
import { shuffle, uid } from '../utils/random.ts'
import { MAX_NAME_LENGTH, cleanText } from '../utils/text.ts'

interface Props {
  players: Player[]
  bank: WordBankData
  preferences: Preferences
  onPreferencesChange: (prefs: Preferences) => void
  onStart: (session: GameSession) => void
  onBack: () => void
}

function initialParticipants(players: Player[], ids: string[]): Participant[] {
  return ids
    .map((id) => players.find((p) => p.id === id))
    .filter((p): p is Player => p !== undefined)
    .map(participantFromPlayer)
}

export default function SetupPage({
  players,
  bank,
  preferences,
  onPreferencesChange,
  onStart,
  onBack,
}: Props) {
  const { locale, t } = useI18n()
  const modes = getModes(locale)
  const caseLocale = locale === 'pt' ? 'pt-BR' : 'en-US'

  const [participants, setParticipants] = useState<Participant[]>(() =>
    initialParticipants(players, preferences.participantFavoriteIds),
  )
  /** Ordens anteriores (para "restaurar"). Zerado quando a lista de participantes muda. */
  const [history, setHistory] = useState<Participant[][]>([])
  const [impostorCount, setImpostorCount] = useState(preferences.impostorCount)
  const [mode, setMode] = useState<ImpostorMode>(preferences.mode)
  const [categoryIds, setCategoryIds] = useState<string[]>(preferences.categoryIds)

  const enabledCategories = bank.categories.filter((c) => c.enabled)
  const effectiveCategoryIds = categoryIds.filter((id) => enabledCategories.some((c) => c.id === id))
  const maxImp = maxImpostors(participants.length)
  const impostors = Math.min(Math.max(impostorCount, 1), maxImp)

  const input = { participants, impostorCount: impostors, mode, categoryIds: effectiveCategoryIds }
  const errors = validateSetup(input, bank, locale)

  // Persiste as preferências escolhidas preservando metadados (seedVersion, soundEnabled, locale).
  const favoriteIdsKey = participants
    .map((p) => p.favoriteId)
    .filter((id): id is string => id !== undefined)
    .join(',')
  useEffect(() => {
    onPreferencesChange({
      seedVersion: preferences.seedVersion,
      soundEnabled: preferences.soundEnabled,
      locale: preferences.locale,
      impostorCount,
      mode,
      categoryIds,
      participantFavoriteIds: favoriteIdsKey === '' ? [] : favoriteIdsKey.split(','),
    })
  }, [
    preferences.seedVersion,
    preferences.soundEnabled,
    preferences.locale,
    impostorCount,
    mode,
    categoryIds,
    favoriteIdsKey,
    onPreferencesChange,
  ])

  const names = participants.map((p) => p.name)

  function changeMembers(next: Participant[]) {
    setParticipants(next)
    setHistory([])
  }

  function reorder(next: Participant[]) {
    setHistory((h) => [...h, participants])
    setParticipants(next)
  }

  function restoreOrder() {
    const previous = history[history.length - 1]
    if (!previous) return
    setParticipants(previous)
    setHistory((h) => h.slice(0, -1))
  }

  function addTemporary(name: string): string | null {
    const error = validatePlayerName(name, names, locale)
    if (error) return error
    changeMembers([...participants, { id: uid('p'), name: cleanText(name) }])
    return null
  }

  function toggleFavorite(player: Player) {
    const existing = participants.find((p) => p.favoriteId === player.id)
    if (existing) {
      changeMembers(participants.filter((p) => p.id !== existing.id))
    } else if (names.some((n) => n.toLocaleLowerCase(caseLocale) === player.name.toLocaleLowerCase(caseLocale))) {
      return
    } else {
      changeMembers([...participants, participantFromPlayer(player)])
    }
  }

  function toggleCategory(id: string) {
    setCategoryIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }

  function start() {
    const result = createSession(input, bank, locale)
    if (result.ok) onStart(result.session)
  }

  const available = eligibleWords(bank, effectiveCategoryIds, mode).length

  return (
    <Screen>
      <ScreenHeader title={t.setup.title} onBack={onBack} />

      <Section
        title={t.setup.participantsTitle(participants.length)}
        description={t.setup.participantsDescription}
      >
        {players.length > 0 && (
          <div className="mb-4">
            <p className="mb-2 text-sm text-fg-muted">{t.setup.favorites}</p>
            <div className="flex flex-wrap gap-2">
              {players.map((p) => {
                const selected = participants.some((x) => x.favoriteId === p.id)
                const blocked =
                  !selected &&
                  names.some((n) => n.toLocaleLowerCase(caseLocale) === p.name.toLocaleLowerCase(caseLocale))
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    disabled={blocked}
                    onClick={() => toggleFavorite(p)}
                    title={blocked ? t.setup.duplicateTitle : undefined}
                    className={`min-h-11 rounded-full border px-4 text-sm font-medium transition disabled:opacity-40 ${
                      selected
                        ? 'border-accent bg-accent/15 text-fg'
                        : 'border-border bg-surface text-fg-muted hover:text-fg'
                    }`}
                  >
                    {p.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="mb-4">
          <p className="mb-2 flex items-center gap-1.5 text-sm text-fg-muted">
            <UserPlus className="size-4" aria-hidden="true" /> {t.setup.temporaryPlayer}
          </p>
          <AddForm
            placeholder={t.setup.namePlaceholder}
            buttonLabel={t.setup.include}
            maxLength={MAX_NAME_LENGTH}
            onSubmit={addTemporary}
          />
        </div>

        {participants.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-5 text-center text-fg-muted">
            {t.setup.emptyParticipants}
          </p>
        ) : (
          <>
            <SortableList
              items={participants}
              getId={(p) => p.id}
              onReorder={reorder}
              renderItem={(p, i) => (
                <>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-bold text-fg-muted">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate pl-2 font-medium">
                    {p.name}
                    {!p.favoriteId && (
                      <span className="ml-2 text-xs font-normal text-fg-muted">
                        {t.setup.temporaryBadge}
                      </span>
                    )}
                  </span>
                  <button
                    type="button"
                    aria-label={t.setup.removeAria(p.name)}
                    onClick={() => changeMembers(participants.filter((x) => x.id !== p.id))}
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2 hover:text-fg"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </>
              )}
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                icon={<Shuffle className="size-5" aria-hidden="true" />}
                disabled={participants.length < 2}
                onClick={() => reorder(shuffle(participants))}
              >
                {t.setup.shuffle}
              </Button>
              <Button
                aria-label={t.setup.undoAria}
                icon={<Undo2 className="size-5" aria-hidden="true" />}
                disabled={history.length === 0}
                onClick={restoreOrder}
              >
                {t.setup.undo}
              </Button>
            </div>
          </>
        )}
      </Section>

      <Section
        title={t.setup.impostorsTitle}
        description={t.setup.impostorsDescription(maxImp, participants.length)}
      >
        <div className="flex items-center justify-center gap-6 rounded-2xl border border-border bg-surface p-3">
          <Button
            aria-label={t.setup.fewerImpostorsAria}
            disabled={impostors <= 1}
            onClick={() => setImpostorCount(impostors - 1)}
            icon={<Minus className="size-5" aria-hidden="true" />}
          />
          <output aria-live="polite" className="min-w-12 text-center text-4xl font-black">
            {impostors}
          </output>
          <Button
            aria-label={t.setup.moreImpostorsAria}
            disabled={impostors >= maxImp}
            onClick={() => setImpostorCount(impostors + 1)}
            icon={<Plus className="size-5" aria-hidden="true" />}
          />
        </div>
      </Section>

      <Section title={t.setup.modeTitle}>
        <div role="radiogroup" aria-label={t.setup.modeTitle} className="flex flex-col gap-2">
          {modes.map((m) => {
            const checked = mode === m.id
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => setMode(m.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  checked ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:bg-surface-2'
                }`}
              >
                <span className="block font-semibold">{m.label}</span>
                <span className="block text-sm text-fg-muted">{m.description}</span>
              </button>
            )
          })}
        </div>
      </Section>

      <Section title={t.setup.categoriesTitle} description={t.setup.categoriesDescription}>
        {enabledCategories.length === 0 ? (
          <p className="text-fg-muted">{t.setup.noActiveCategories}</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {enabledCategories.map((c) => {
              const selected = effectiveCategoryIds.includes(c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleCategory(c.id)}
                  className={`min-h-11 rounded-full border px-4 text-sm font-medium transition ${
                    selected
                      ? 'border-accent bg-accent/15 text-fg'
                      : 'border-border bg-surface text-fg-muted hover:text-fg'
                  }`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        )}
        <p className="mt-3 text-sm text-fg-muted">{t.setup.availableWords(available)}</p>
      </Section>

      <div className="sticky bottom-0 -mx-4 mt-auto border-t border-border bg-bg/95 px-4 pt-3 pb-1 backdrop-blur">
        {errors.length > 0 && (
          <ul role="alert" className="mb-3 list-disc space-y-1 pl-5 text-sm text-danger">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        )}
        <Button size="lg" variant="primary" fullWidth disabled={errors.length > 0} onClick={start}>
          {t.setup.confirm}
        </Button>
      </div>
    </Screen>
  )
}
