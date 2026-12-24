// Sets theme and language before the first paint.
(function () {
  var d = document.documentElement, t = 'light', l = 'en'
  try { t = localStorage.getItem('pugazh-tex.theme') || t; l = localStorage.getItem('pugazh-tex.lang') || l } catch (e) { /* use the defaults */ }
  if (['light', 'dark', 'contrast'].indexOf(t) < 0) t = matchMedia('(prefers-contrast: more)').matches ? 'contrast' : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  d.dataset.theme = t; d.lang = l === 'ta' ? 'ta' : 'en'
})()
