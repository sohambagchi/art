import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Returns a navigate function that wraps navigation in document.startViewTransition()
 * when supported. Falls back to plain navigation on unsupported browsers.
 */
export function useViewTransition() {
  const navigate = useNavigate()

  const transitionTo = useCallback((to: string) => {
    if ('startViewTransition' in document) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (document as any).startViewTransition(() => {
        navigate(to)
      })
    } else {
      navigate(to)
    }
  }, [navigate])

  return transitionTo
}
