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
import { MODES } from '../features/game/modes.ts'
import { participantFromPlayer, validatePlayerName } from '../features/players/usePlayers.ts'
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
  const errors = validateSetup(input, bank)

  // Persiste as preferências escolhidas.
  const favoriteIdsKey = participants
    .map((p) => p.favoriteId)
    .filter((id): id is string => id !== undefined)
    .join(',')
  useEffect(() => {
    onPreferencesChange({
      seedVersion: preferences.seedVersion,
      soundEnabled: preferences.soundEnabled,
      impostorCount,
      mode,
      categoryIds,
      participantFavoriteIds: favoriteIdsKey === '' ? [] : favoriteIdsKey.split(','),
    })
  }, [preferences.seedVersion, preferences.soundEnabled, impostorCount, mode, categoryIds, favoriteIdsKey, onPreferencesChange])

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
    const error = validatePlayerName(name, names)
    if (error) return error
    changeMembers([...participants, { id: uid('p'), name: cleanText(name) }])
    return null
  }

  function toggleFavorite(player: Player) {
    const existing = participants.find((p) => p.favoriteId === player.id)
    if (existing) {
      changeMembers(participants.filter((p) => p.id !== existing.id))
    } else if (names.some((n) => n.toLocaleLowerCase('pt-BR') === player.name.toLocaleLowerCase('pt-BR'))) {
      // Evita duplicar um nome já presente (ex.: participante temporário com o mesmo nome).
      return
    } else {
      changeMembers([...participants, participantFromPlayer(player)])
    }
  }

  function toggleCategory(id: string) {
    setCategoryIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }

  function start() {
    const result = createSession(input, bank)
    if (result.ok) onStart(result.session)
  }

  const available = eligibleWords(bank, effectiveCategoryIds, mode).length

  return (
    <Screen>
      <ScreenHeader title="Nova partida" onBack={onBack} />

      <Section
        title={`Participantes (${participants.length})`}
        description="A ordem abaixo é a ordem em que o celular será passado."
      >
        {players.length > 0 && (
          <div className="mb-4">
            <p className="mb-2 text-sm text-fg-muted">Favoritos</p>
            <div className="flex flex-wrap gap-2">
              {players.map((p) => {
                const selected = participants.some((x) => x.favoriteId === p.id)
                const blocked =
                  !selected &&
                  names.some((n) => n.toLocaleLowerCase('pt-BR') === p.name.toLocaleLowerCase('pt-BR'))
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    disabled={blocked}
                    onClick={() => toggleFavorite(p)}
                    title={blocked ? 'Já existe um participante com esse nome' : undefined}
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
            <UserPlus className="size-4" aria-hidden="true" /> Participante temporário
          </p>
          <AddForm
            placeholder="Nome"
            buttonLabel="Incluir"
            maxLength={MAX_NAME_LENGTH}
            onSubmit={addTemporary}
          />
        </div>

        {participants.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-5 text-center text-fg-muted">
            Selecione favoritos ou inclua participantes.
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
                      <span className="ml-2 text-xs font-normal text-fg-muted">temporário</span>
                    )}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remover ${p.name}`}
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
                Embaralhar
              </Button>
              <Button
                aria-label="Restaurar ordem anterior"
                icon={<Undo2 className="size-5" aria-hidden="true" />}
                disabled={history.length === 0}
                onClick={restoreOrder}
              >
                Desfazer
              </Button>
            </div>
          </>
        )}
      </Section>

      <Section title="Impostores" description={`No máximo ${maxImp} para ${participants.length} participantes.`}>
        <div className="flex items-center justify-center gap-6 rounded-2xl border border-border bg-surface p-3">
          <Button
            aria-label="Menos um impostor"
            disabled={impostors <= 1}
            onClick={() => setImpostorCount(impostors - 1)}
            icon={<Minus className="size-5" aria-hidden="true" />}
          />
          <output aria-live="polite" className="min-w-12 text-center text-4xl font-black">
            {impostors}
          </output>
          <Button
            aria-label="Mais um impostor"
            disabled={impostors >= maxImp}
            onClick={() => setImpostorCount(impostors + 1)}
            icon={<Plus className="size-5" aria-hidden="true" />}
          />
        </div>
      </Section>

      <Section title="Modalidade do impostor">
        <div role="radiogroup" aria-label="Modalidade do impostor" className="flex flex-col gap-2">
          {MODES.map((m) => {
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

      <Section
        title="Categorias"
        description="Você pode escolher mais de uma. Categorias desativadas ficam ocultas."
      >
        {enabledCategories.length === 0 ? (
          <p className="text-fg-muted">Nenhuma categoria ativa. Ative uma em Palavras.</p>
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
        <p className="mt-3 text-sm text-fg-muted">
          {available} {available === 1 ? 'palavra disponível' : 'palavras disponíveis'} para esta modalidade.
        </p>
      </Section>

      <div className="sticky bottom-0 -mx-4 mt-auto border-t border-border bg-bg/95 px-4 pt-3 pb-1 backdrop-blur">
        {errors.length > 0 && (
          <ul role="alert" className="mb-3 list-disc space-y-1 pl-5 text-sm text-danger">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        )}
        <Button
          size="lg"
          variant="primary"
          fullWidth
          disabled={errors.length > 0}
          onClick={start}
        >
          Confirmar partida
        </Button>
      </div>
    </Screen>
  )
}
