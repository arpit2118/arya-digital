import { useEffect } from 'react'

interface Meta {
  title: string
  description?: string
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/** Sets per-route <title> and description (and their Open Graph mirrors). */
export function useDocumentMeta({ title, description }: Meta) {
  useEffect(() => {
    document.title = title
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    if (description) {
      setMeta('meta[name="description"]', 'name', 'description', description)
      setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    }
  }, [title, description])
}
