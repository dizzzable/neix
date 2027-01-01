import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { snapshot,updateSite } from './sync-downloads.mjs'

const root = 'https://github.com/dizzzable/neix/releases/'
function release(version) {
  const assets = ['x64-setup.exe','x64-setup-offline.exe','android_universal.apk','aarch64.dmg',
    'x64.dmg','amd64.AppImage','amd64.deb','rpm'].map(suffix => {
    const name = suffix === 'rpm' ? 'NEIX-' + version + '-1.x86_64.rpm' : 'NEIX_' + version + '_' + suffix
    return {name,size:123,state:'uploaded',digest:'sha256:' + 'a'.repeat(64),
      browser_download_url:root + 'download/v' + version + '/' + name}
  })
  return {tag_name:'v'+version,html_url:root+'tag/v'+version,assets,prerelease:false,draft:false,
    body:'### A & B <script> $&',published_at:'2027-01-01T00:00:00Z'}
}
test('only official complete stable assets', () => {
  const r = release('1.0.0')
  const [file,...rest] = r.assets
  for (const patch of [{draft:true},{prerelease:true},{tag_name:'v1.0.0-beta.1'},{assets:rest},
    {assets:[file,...r.assets]},{html_url:'https://example.test/'}]) {
    assert.throws(() => snapshot({...r,...patch},[]))
  }
  for (const fields of [{size:0},{state:'new'},{digest:null},{browser_download_url:'https://example.test/' + file.name}])
    assert.throws(() => snapshot({...r,assets:[{...file,...fields},...rest]},[]))
  assert.equal(snapshot(r,[r,{...r,prerelease:true}]).notes.length,1)
})

test('upgrade, repeat, next release and downgrade on a disposable copy of Pages', {skip:!process.env.SITE_DIR}, t => {
  const temp=mkdtempSync(join(tmpdir(),'neix-pages-'))
  t.after(() => rmSync(temp,{recursive:true,force:true}))
  const read=name=>readFileSync(join(temp,name),'utf8')
  for(const name of ['CNAME','landing.js','release.js','index.html','en.html','providers.html','providers-en.html','assets/qr.js','assets/apk.svg'])
    cpSync(join(process.env.SITE_DIR,name),join(temp,name))
  const previous = JSON.parse(read('release.js').split('window.NEIX_RELEASE=')[1])
  const old=release(previous.version)
  let qr=read('assets/apk.svg')
  const major=Number(previous.version.split('.')[0])+1
  for(const version of [major+'.0.0',major+'.1.0']) {
    const data=snapshot(release(version),[old])
    updateSite(temp,data)
    const first=read('index.html')
    updateSite(temp,data)
    assert.equal(first,read('index.html'))
    assert(!first.includes('<script> $&'))
    assert(first.includes('A &amp; B &lt;script&gt; $&amp;'))
    for (const name of ['index.html','en.html']) {
      const html=read(name)
      assert.equal(html.split('/releases/download/').length,9)
      for (const url of Object.values(data.assets)) assert(html.includes('href="'+url+'"'))
      assert(html.includes('landing.js?v='+version))
    }
    for (const name of ['providers.html','providers-en.html'])
      assert(read(name).includes('NEIX/'+version+'/Android'))
    assert(read('landing.js').includes(read('release.js').trim()))
    assert.notEqual(read('assets/apk.svg'),qr)
    qr=read('assets/apk.svg')
    assert.throws(()=>updateSite(temp,snapshot(old,[])), /downgrade/)
    assert.equal(first,read('index.html'))
  }
})
