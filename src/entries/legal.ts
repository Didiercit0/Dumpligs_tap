const backLink = document.querySelector<HTMLAnchorElement>('.info-back')

backLink?.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  if (history.length < 2 || !document.referrer.startsWith(location.origin + '/')) return

  event.preventDefault()
  history.back()
})
