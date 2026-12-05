import { useEffect } from 'react'

/**
 * Per-page document title + meta description. Title is suffixed with the
 * brand name except when passed as the full string (endsWith check keeps
 * re-renders cheap).
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    if (title) {
      document.title = title.endsWith('Mediline')
        ? title
        : `${title} | Mediline Healthcare Solutions`
    }
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}