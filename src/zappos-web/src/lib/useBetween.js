import { useEffect, useState } from 'react'

// True while the visitor is between the first screen's own buttons and the closing section, which has the same ones.
// The phone bar uses it, so it never repeats those.
export default function useBetween() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const actions = document.querySelector('.hero-actions, .ip-actions'), end = document.querySelector('.final')
    if (!actions) return undefined
    const check = () => setShow(actions.getBoundingClientRect().bottom < 0 && !(end && end.getBoundingClientRect().top < innerHeight * 0.7))
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [])
  return show
}
