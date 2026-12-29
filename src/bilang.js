// Counts how many people open the app, with the counter that comes with Vercel, where the app lives. No cookie, and nothing from the record.
// The address can carry the whole record behind the # (see dala in store.js), so a visit leaves with the bare address only.
const bare = (visit) => ({ ...visit, url: visit.url.split(/[?#]/)[0] })

export function bilang() {
  window.va = (...what) => (window.vaq ??= []).push(what)
  window.va('beforeSend', bare)
  document.head.append(Object.assign(document.createElement('script'), { src: '/_vercel/insights/script.js' }))
}
