// Update the built site only. No application source or signing credentials required.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { lstatSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInNewContext } from 'node:vm'

const repo = 'dizzzable/neix'
const releases = 'https://github.com/' + repo + '/releases/'
const tag = /^v(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})$/
const suffixes = ['x64-setup.exe', 'x64-setup-offline.exe', 'android_universal.apk',
  'aarch64.dmg', 'x64.dmg', 'amd64.AppImage', 'amd64.deb', 'rpm']
const script = 'window.NEIX_RELEASE='
const stable = r => r?.draft === false && r.prerelease === false && tag.test(r.tag_name)
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const encode = data => script + JSON.stringify(data).replaceAll('<','\\u003c')

export function snapshot(latest, history) {
  assert(stable(latest) && latest.html_url === releases + 'tag/' + latest.tag_name, 'Expected official stable release')
  const version = latest.tag_name.slice(1)
  const assets = {}
  for (const suffix of suffixes) {
    const name = suffix === 'rpm' ? 'NEIX-' + version + '-1.x86_64.rpm' : 'NEIX_' + version + '_' + suffix
    const files = latest.assets.filter(a => a.name === name)
    const url = releases + 'download/v' + version + '/' + name
    const [file] = files
    assert(files.length === 1 && file.state === 'uploaded' && Number.isSafeInteger(file.size) &&
      file.size > 0 && file.browser_download_url === url && /^sha256:[a-f0-9]{64}$/.test(file.digest),
      'Incomplete or invalid release asset: ' + name)
    assets[suffix] = url
  }
  const notes = []
  for (const r of [latest,...history]) {
    if (!stable(r) || notes.some(n => n.tag === r.tag_name)) continue
    const lines = (r.body || '').split('\n').map(s => s.trim())
    const summary = lines.filter(s => s.startsWith('### ')).slice(0,4).map(s => s.slice(4)).join(' · ')
      || lines.find(s => s && !s.startsWith('#')) || ''
    notes.push({tag:r.tag_name, summary:summary.slice(0,180), date:r.published_at?.slice(0,10) || ''})
    if (notes.length === 6) break
  }
  return {version, assets, notes}
}

function once(text, before, after) {
  assert.equal(text.split(before).length, 2, 'Unexpected site template or release snapshot')
  return text.replace(before, () => after)
}

export function updatePage(html, old, next, en) {
  let page = once(html, 'landing.js?v=' + old.version, 'landing.js?v=' + next.version)
  page = once(page, 'NEIX　/　v' + old.version, 'NEIX　/　v' + next.version)
  for (const suffix of suffixes) {
    page = once(page, 'href="' + old.assets[suffix] + '"', 'href="' + next.assets[suffix] + '"')
  }
  const entries = page.match(/<div class="entries">(.+?)<\/div>/s)?.[1]
  assert(entries && entries.includes(releases + 'tag/v' + old.version), 'Missing release history')
  const arrow = entries.match(/<i><svg [^]*?<\/svg><\/i>/)?.[0]
  assert(arrow, 'Missing release icon')
  const english = new Map([...entries.matchAll(/<strong>(v[\d.]+)<\/strong><span>([^<]*)<\/span>/g)].map(m => [m[1],m[2]]))
  const rows = next.notes.map(({tag,summary}) => {
    const caption = en ? english.get(tag) || 'Release notes on GitHub' : escape(summary || 'Описание на GitHub')
    return '<a href="' + releases + 'tag/' + tag + '"><strong>' + tag + '</strong><span>' + caption + '</span>' + arrow + '</a>'
  })
  return once(page, entries, rows.join(''))
}

export function updateSite(dir, next) {
  const read = name => {
    const path = join(dir,name)
    assert(lstatSync(path).isFile(), name)
    return readFileSync(path,'utf8')
  }
  assert.equal(read('CNAME').trim(),'neix.cc')
  const prior = read('release.js').trim()
  assert(prior.startsWith(script))
  const old = JSON.parse(prior.slice(script.length))
  assert(tag.test('v' + old.version))
  const diff = next.version.split('.').map((x,i) => +x - Number(old.version.split('.')[i])).find(x => x)
  assert(!diff || diff > 0, 'Refusing a downgrade')
  const out = new Map()
  for (const lang of ['ru','en']) {
    const home = lang === 'ru' ? 'index.html' : 'en.html'
    out.set(home, updatePage(read(home), old, next, lang === 'en'))
    const guide = lang === 'ru' ? 'providers.html' : 'providers-en.html'
    let text = once(read(guide), 'release.js?v=' + old.version, 'release.js?v=' + next.version)
    for (const os of ['Android','Windows']) {
      text = once(text, 'NEIX/' + old.version + '/' + os, 'NEIX/' + next.version + '/' + os)
    }
    out.set(guide, text)
  }
  out.set('landing.js', once(read('landing.js'), prior, encode(next)))
  out.set('release.js', encode(next) + '\n')
  // Only the pinned MIT uqr 0.1.3 browser bundle already distributed on neix.cc.
  assert(lstatSync(join(dir,'assets')).isDirectory())
  const qr = read('assets/qr.js').replaceAll('\r\n','\n')
  assert.equal(createHash('sha256').update(qr).digest('hex'),
    'fa3cd1d714682a9868f04d251950f17e9f3d9e5810de59ebdd5bbb054c970b5b')
  const window = {}
  runInNewContext(qr, {window,TextEncoder}, {timeout:2000})
  out.set('assets/apk.svg',window.neixQR(next.assets['android_universal.apk'], {border:4}))
  const changed = [...out].filter(([name,content]) => read(name) !== content)
  for (const [name,content] of changed) writeFileSync(join(dir,name),content)
  console.log('NEIX ' + next.version + ': 8 installers verified, ' + changed.length + ' files updated')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const get = async path => {
    const response = await fetch('https://api.github.com/repos/' + repo + '/releases' + path, {
      redirect:'error', signal:AbortSignal.timeout(20000), headers: {Accept:'application/vnd.github+json',
        ...(process.env.GH_TOKEN && {Authorization:'Bearer ' + process.env.GH_TOKEN})}
    })
    if (!response.ok) throw Error('GitHub API status ' + response.status)
    return response.json()
  }
  const [latest,history] = await Promise.all([get('/latest'),get('?per_page=30')])
  updateSite(process.argv[2], snapshot(latest,history))
}
