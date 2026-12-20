"use client"

import { useCallback, useEffect, useReducer } from "react"

export type NotchlyToastKind = "success" | "error" | "info" | "loading"

export type NotchlyToast = {
  id: string
  kind: NotchlyToastKind
  title: string
  duration?: number
}

type NotchlyToastState = {
  active: NotchlyToast | null
}

type NotchlyToastAction =
  | { type: "enqueue"; toast: NotchlyToast }
  | { type: "dismiss"; id?: string }
  | { type: "update"; id: string; patch: Partial<Omit<NotchlyToast, "id">> }

const defaultDuration: Record<NotchlyToastKind, number> = {
  success: 3600,
  info: 3600,
  loading: 0,
  error: 0,
}

function normalizeToast(toast: NotchlyToast): NotchlyToast {
  return {
    ...toast,
    duration: toast.duration ?? defaultDuration[toast.kind],
  }
}

function reducer(
  state: NotchlyToastState,
  action: NotchlyToastAction
): NotchlyToastState {
  switch (action.type) {
    case "enqueue": {
      const toast = normalizeToast(action.toast)

      return { active: toast }
    }

    case "dismiss": {
      if (!state.active || (action.id && state.active.id !== action.id))
        return state
      return { active: null }
    }

    case "update": {
      if (state.active?.id === action.id) {
        return { ...state, active: { ...state.active, ...action.patch } }
      }

      return state
    }
  }
}

export function useNotchlyToastDemo() {
  const [state, dispatch] = useReducer(reducer, { active: null })

  useEffect(() => {
    const toast = state.active
    if (!toast || !toast.duration || toast.duration <= 0) return

    const timeout = window.setTimeout(() => {
      dispatch({ type: "dismiss", id: toast.id })
    }, toast.duration)

    return () => window.clearTimeout(timeout)
  }, [state.active])

  const show = useCallback((toast: NotchlyToast) => {
    dispatch({ type: "enqueue", toast })
  }, [])

  const dismiss = useCallback((id?: string) => {
    dispatch({ type: "dismiss", id })
  }, [])

  const clear = useCallback(() => {
    dispatch({ type: "dismiss" })
  }, [])

  const update = useCallback(
    (id: string, patch: Partial<Omit<NotchlyToast, "id">>) => {
      dispatch({ type: "update", id, patch })
    },
    []
  )

  return { activeToast: state.active, clear, dismiss, show, update }
}
