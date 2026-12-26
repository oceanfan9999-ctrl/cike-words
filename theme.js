try {
  document.documentElement.dataset.theme =
    localStorage.getItem('cike.mode') ||
    (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')
} catch {}
