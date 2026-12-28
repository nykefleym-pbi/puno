// Keeps the app's words and pictures in the app: no copying, no dragging out, no "save image", no saving or printing the page. What people
// type stays theirs to copy, and the share card and the backup go through their own buttons.
// shortcut: a screenshot, or the browser's own tools, cannot be stopped from inside a page.
const own = (e) => e.target.closest?.('input, textarea')
for (const what of ['copy', 'cut', 'dragstart', 'contextmenu']) window.addEventListener(what, (e) => own(e) || e.preventDefault())
window.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && ['s', 'p'].includes(e.key?.toLowerCase())) e.preventDefault() })
