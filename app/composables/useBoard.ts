import { createBoard } from '~/utils/board'
import type { BoardState } from '~/utils/board'

/** Zustand des Boards mit Rückgängig (30 Schritte) und kurzer Rückmeldung. */
export function useBoard() {
  const state = ref<BoardState>(createBoard())
  const history: string[] = []
  const toast = ref<{ text: string, undo: boolean }>()
  let timer: ReturnType<typeof setTimeout> | undefined

  function notify(text: string, undo: boolean) {
    toast.value = { text, undo }
    clearTimeout(timer)
    timer = setTimeout(() => { toast.value = undefined }, 6000)
  }
  function act(text: string, change: (s: BoardState) => void) {
    history.push(JSON.stringify(state.value))
    if (history.length > 30) history.shift()
    change(state.value)
    notify(text, true)
  }
  function undo() {
    const last = history.pop()
    if (last) state.value = JSON.parse(last)
    notify('Rückgängig gemacht', false)
  }
  const reset = () => act('Demo zurückgesetzt', () => { state.value = createBoard() })
  onBeforeUnmount(() => clearTimeout(timer))
  return { state, toast, act, undo, reset }
}
