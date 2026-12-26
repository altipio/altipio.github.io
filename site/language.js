const languages = {
  en: ['Language', 'Model flight simulator',
    'Fly your first circuit with a trainer or ride the ridge lift in a glider. Twelve models to fly right in your browser.',
    'Go flying', 'Watch demo', 'Keyboard · Touch · Gamepad · USB radio on desktop',
    'First flight', 'Altipio collects no data and does not track you.', 'Source code', 'Support'],
  fr: ['Langue', 'Simulateur de vol radiocommandé',
    'Faites votre premier tour de piste en avion école ou tenez la pente en planeur. Douze modèles à piloter dans votre navigateur.',
    'Aller voler', 'Voir la démo', 'Clavier · Doigt · Manette · Radio USB sur ordinateur',
    'Première fois', 'Altipio ne collecte aucune donnée et ne vous suit pas.', 'Code source', 'Soutenir'],
  de: ['Sprache', 'Modellflugsimulator',
    'Flieg deine erste Platzrunde mit einem Trainer oder nutze den Hangaufwind mit einem Segler. Zwölf Modelle direkt im Browser.',
    'Zum Flugplatz', 'Demo ansehen', 'Tastatur · Touch · Gamepad · USB-Sender am Rechner',
    'Erster Flug', 'Altipio erhebt keine Daten und nutzt kein Tracking.', 'Quellcode', 'Unterstützen'],
  es: ['Idioma', 'Simulador de aeromodelismo',
    'Vuela tu primer circuito con un entrenador o aprovecha la ascendencia de la ladera con un velero. Doce modelos en tu navegador.',
    'A volar', 'Ver demo', 'Teclado · Pantalla táctil · Mando · Emisora USB en ordenador',
    'Primer vuelo', 'Altipio no recoge datos ni te rastrea.', 'Código fuente', 'Apoyar'],
  it: ['Lingua', 'Simulatore di aeromodellismo',
    'Vola il tuo primo circuito con un modello scuola o sfrutta la dinamica in pendio con un aliante. Dodici modelli nel browser.',
    'In volo', 'Guarda la demo', 'Tastiera · Touch · Gamepad · Radio USB su computer',
    'Primo volo', 'Altipio non raccoglie dati e non ti traccia.', 'Codice sorgente', 'Sostieni'],
}
const picker = document.getElementById('lang')
const has = code => Object.prototype.hasOwnProperty.call(languages, code)
const preferred = navigator.languages.map(tag => tag.split('-')[0]).find(has) || 'en'
const requested = new URLSearchParams(location.search).get('lang')
function show(code, explicit) {
  document.documentElement.lang = code
  picker.value = code
  const [label, ...text] = languages[code]
  picker.setAttribute('aria-label', label)
  const ids = ['type','about','fly','watch','tools','guide','privacy','source','give']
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
// The support links fold with Escape or a click elsewhere. Without scripts the button still works.
const support = document.getElementById('support')
addEventListener('click', e => { if (!support.contains(e.target)) support.open = false })
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !support.open) return
  support.open = false
  support.firstElementChild.focus()
})
