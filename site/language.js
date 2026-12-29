// One entry adds a language: its own name, its direction (ltr or rtl), then the texts in the order
// of the English ones. An unknown language falls back to English.
const languages = {
  en: ['English', 'ltr', 'Language', 'Model flight simulator',
    'Fly your first circuit with a trainer or ride the ridge lift in a glider. Thirteen models to fly right in your browser.',
    'Go flying', 'Watch demo', 'Keyboard · Touch · Gamepad · USB radio on desktop',
    'First flight', 'Altipio collects no data and does not track you.', 'Source code', 'Support',
    'Share', 'Altipio: fly radio-controlled aircraft right in your browser. Free, no sign-up.', 'Copy the link', 'Link copied', 'Email'],
  fr: ['Français', 'ltr', 'Langue', 'Simulateur de vol radiocommandé',
    'Faites votre premier tour de piste en avion école ou tenez la pente en planeur. Treize modèles à piloter dans votre navigateur.',
    'Aller voler', 'Voir la démo', 'Clavier · Doigt · Manette · Radio USB sur ordinateur',
    'Première fois', 'Altipio ne collecte aucune donnée et ne vous suit pas.', 'Code source', 'Soutenir',
    'Partager', 'Altipio : pilotez des avions radiocommandés dans votre navigateur. Gratuit, sans inscription.', 'Copier le lien', 'Lien copié', 'Courriel'],
  de: ['Deutsch', 'ltr', 'Sprache', 'Modellflugsimulator',
    'Flieg deine erste Platzrunde mit einem Trainer oder nutze den Hangaufwind mit einem Segler. Dreizehn Modelle direkt im Browser.',
    'Zum Flugplatz', 'Demo ansehen', 'Tastatur · Touch · Gamepad · USB-Sender am Rechner',
    'Erster Flug', 'Altipio erhebt keine Daten und nutzt kein Tracking.', 'Quellcode', 'Unterstützen',
    'Teilen', 'Altipio: RC-Flugmodelle direkt im Browser fliegen. Kostenlos und ohne Anmeldung.', 'Link kopieren', 'Link kopiert', 'E-Mail'],
  es: ['Español', 'ltr', 'Idioma', 'Simulador de aeromodelismo',
    'Vuela tu primer circuito con un entrenador o aprovecha la ascendencia de la ladera con un velero. Trece modelos en tu navegador.',
    'A volar', 'Ver demo', 'Teclado · Pantalla táctil · Mando · Emisora USB en ordenador',
    'Primer vuelo', 'Altipio no recoge datos ni te rastrea.', 'Código fuente', 'Apoyar',
    'Compartir', 'Altipio: pilota aviones de radiocontrol en tu navegador. Gratis y sin registro.', 'Copiar el enlace', 'Enlace copiado', 'Correo'],
  it: ['Italiano', 'ltr', 'Lingua', 'Simulatore di aeromodellismo',
    'Vola il tuo primo circuito con un modello scuola o sfrutta la dinamica in pendio con un aliante. Tredici modelli nel browser.',
    'In volo', 'Guarda la demo', 'Tastiera · Touch · Gamepad · Radio USB su computer',
    'Primo volo', 'Altipio non raccoglie dati e non ti traccia.', 'Codice sorgente', 'Sostieni',
    'Condividi', 'Altipio: pilota aerei radiocomandati nel tuo browser. Gratis, senza registrazione.', 'Copia il link', 'Link copiato', 'E-mail'],
}
// The address to share, never the one on screen, and the links as written for English.
const site = 'https://altipio.github.io/'
const share = document.getElementById('share')
const copy = document.getElementById('copy')
const copyLabel = copy.lastElementChild
const pages = [...share.querySelectorAll('a')].map(link => [link, link.getAttribute('href')])
const picker = document.getElementById('lang')
for (const [code, [name]] of Object.entries(languages)) picker.add(new Option(name, code))
const has = code => Object.prototype.hasOwnProperty.call(languages, code)
const preferred = navigator.languages.map(tag => tag.split('-')[0]).find(has) || 'en'
const requested = new URLSearchParams(location.search).get('lang')
function show(code, explicit) {
  document.documentElement.lang = code
  picker.value = code
  const [, direction, label, ...text] = languages[code].map((text, i) => text || languages.en[i])
  document.documentElement.dir = direction
  picker.setAttribute('aria-label', label)
  const ids = ['type','about','fly','watch','tools','guide','privacy','source','give','send']
  const [message, copyText, , mail] = text.slice(ids.length)
  share.firstElementChild.setAttribute('aria-label', text[ids.length - 1])
  copyLabel.textContent = copyText
  document.getElementById('mail').setAttribute('aria-label', mail)
  for (const [link, href] of pages)
    link.setAttribute('href', href.replace(encodeURIComponent(languages.en[13]), () => encodeURIComponent(message)))
  ids.forEach((id, i) => { document.getElementById(id).textContent = text[i] })
  for (const link of document.querySelectorAll('a[href^="/altipio-rc/"]')) {
    const url = new URL(link.href)
    if (explicit) url.searchParams.set('lang', code)
    link.setAttribute('href', url.pathname + url.search + url.hash)
  }
}
show(has(requested) ? requested : preferred, has(requested))
picker.hidden = false
picker.onchange = () => {
  history.replaceState(null, '', '?lang=' + picker.value)
  show(picker.value, true)
}
// Phones and tablets open the sharing sheet of the system, other browsers unfold the links.
share.firstElementChild.addEventListener('click', async e => {
  if (share.open || !navigator.share || !matchMedia('(pointer: coarse)').matches) return
  e.preventDefault()
  try {
    await navigator.share({ title: 'Altipio', text: languages[picker.value][13], url: site })
  } catch (error) {
    if (!['AbortError', 'InvalidStateError'].includes(error.name)) share.open = true
  }
})
copy.hidden = !navigator.clipboard
copy.onclick = () => navigator.clipboard.writeText(site).then(() => { copyLabel.textContent = languages[picker.value][15] + ' ✓' }, () => {})
// The links fold with Escape or a click elsewhere. Without scripts the buttons still work.
for (const box of [share, document.getElementById('support')]) {
  addEventListener('click', e => { if (!box.contains(e.target)) box.open = false })
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !box.open) return
    box.open = false
    box.firstElementChild.focus()
  })
}
