import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
const files = readdirSync('site').sort()
assert.deepEqual(files, ['LICENSE','NOTICE','aircraft.svg','field.svg','index.html','language.js','mark.svg','share.jpg','style.css'])
const read = f => readFileSync('site/'+f, 'utf8')
const source = files.filter(f=>!f.endsWith('.jpg')).map(read).join('\n')
assert(!/\b(fetch|sendBeacon|XMLHttpRequest|localStorage|sessionStorage|WebSocket|serviceWorker)\b|document\.cookie|@import|<iframe/i.test(source))
const page = read('index.html')
// Links to share the home page: official pages, with its public address.
const shared = /^(https:\/\/(wa\.me\/\?|www\.facebook\.com\/sharer\/sharer\.php\?|x\.com\/intent\/post\?|t\.me\/share\/url\?|www\.reddit\.com\/submit\?|www\.linkedin\.com\/sharing\/share-offsite\/\?|bsky\.app\/intent\/compose\?|share\.joinmastodon\.org\/#)|mailto:\?).*https%3A%2F%2Faltipio\.github\.io%2F(&|$)/
for (const [,url] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert(files.includes(url) || url.startsWith('/altipio-rc/') ||
    ['https://altipio.github.io/','https://github.com/altipio','https://github.com/altipio/altipio-rc',
      'https://github.com/sponsors/nicolas-albert','https://www.tipeee.com/altipio'].includes(url) || shared.test(url),url)
}
assert(page.includes('property="og:image" content="https://altipio.github.io/share.jpg"'))
// Every language has every text, and nothing else than its entry adds one.
const languages = Function(read('language.js').match(/^const languages = \{[\s\S]*?^\}/m)[0] + '; return languages')()
for (const locale of ['en','fr']) assert(languages[locale], locale)
for (const [code, texts] of Object.entries(languages)) {
  assert.equal(new Intl.Locale(code).language, code.split('-')[0])
  assert.equal(texts.length, languages.en.length, code + ': a text is missing or in excess')
  assert(texts.every(text => typeof text === 'string' && text.trim()), code + ': empty text')
  assert(['ltr','rtl'].includes(texts[1]), code)
}
assert.equal(page.match(/target="_blank" rel="noopener noreferrer"/g).length, 10)
// Links shown as a logo alone keep a name, for the tooltip and for screen readers.
assert.equal(page.match(/aria-label="[^"]+"><svg viewBox="0 0 (16|24) \1" width="24" height="24" aria-hidden="true">/g).length, 9)
assert(!/<details[^>]*\bopen\b/.test(page), 'Links stay folded until the visitor opens them')
const image = readFileSync('site/share.jpg')
assert(image.length < 150000 && !/Exif|XMP |Photoshop/.test(image.toString('latin1')))
assert.equal(createHash('sha256').update(image).digest('hex'), 'e4d9fcbc8b24aaee9d7d5218da34a24c236cb29eb677d106229401c45e8e5fa5')
console.log('Home page assets, links and sharing card OK')
