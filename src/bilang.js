// Counts how many people open the app, with the counter that comes with Vercel, where the app lives. No cookie, and nothing from the record.
// The address can carry the whole record behind the # (see dala in store.js), so a visit leaves with the bare address only.
const bare = (visit) => ({ ...visit, url: visit.url.split(/[?#]/)[0] })
const today = () => new Date().toDateString()

export function bilang() {
  window.va = (...what) => (window.vaq ??= []).push(what)
  window.va('beforeSend', bare)
  document.head.append(Object.assign(document.createElement('script'), { src: '/_vercel/insights/script.js' }))
  let counted = today()
  document.addEventListener('visibilitychange', () => { // a phone left open overnight counts on the new day too
    if (document.hidden || counted === today()) return
    counted = today()
    window.va('pageview', {})
  })
}
