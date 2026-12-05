import { create } from 'zustand'

/**
 * Global lead-intent state.
 * Any section (nav CTA, hero, emergency band) can open the lead form modal
 * pre-filled with a staffing category or contact intent, without prop drilling.
 * `formOpen` controls the modal visibility; `presetPosition` pre-fills the
 * position dropdown; `contactIntent` switches between staffing/consultation mode.
 */
const useLeadStore = create((set) => ({
  formOpen: false,
  presetPosition: '',
  contactIntent: 'staffing',
  lastAction: 0,

  openForm: (presetPosition = '') =>
    set((s) => ({
      formOpen: true,
      presetPosition,
      contactIntent: 'staffing',
      lastAction: s.lastAction + 1,
    })),
  openContact: () =>
    set((s) => ({
      formOpen: true,
      presetPosition: '',
      contactIntent: 'consultation',
      lastAction: s.lastAction + 1,
    })),
  closeForm: () => set({ formOpen: false, presetPosition: '' }),
}))

export default useLeadStore