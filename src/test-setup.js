// jsdom has no dialog, media queries or file links, so the tests stand in for them.
HTMLDialogElement.prototype.showModal = function () { this.open = true }
window.matchMedia = () => ({ matches: false })
window.scrollTo = () => {}
globalThis.IS_REACT_ACT_ENVIRONMENT = true
