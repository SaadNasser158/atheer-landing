import {readFileSync, existsSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {origin, pages, store, version, listening, listeningFAQ, faq} from './copy.mjs'
import {pathTo, escape} from './ui.mjs'
import {waveforms} from './waveforms.mjs'

const read = name => readFileSync(name, 'utf8')
const sitemap = read('sitemap.xml')
const titles = new Set()
const targets = new Set()
const appID = store.split('/id').pop()
const aasa = JSON.parse(read('.well-known/apple-app-site-association'))
const components = aasa.applinks.details[0].components
const paths = ['episode/', 'podcast/', 'playlist/', 'l/']
const marketing = ['en','ar'].flatMap(lang=>Object.keys(pages).map(key=>pathTo(lang,key).slice(1)))
const assets = new Set()
for (const path of [...marketing,...paths]) {
  const html = read(path + 'index.html')
  const name = html.match(/<title>(.+?)<\/title>/)[1]
  assert.ok(!titles.has(name), name)
  titles.add(name)
  assert.ok(html.includes('app-id='+appID),path)
  assert.ok(html.includes('href="'+store+'"'),path)
  assert.equal(html.match(/<h1\b/g)?.length,1,path)
  for (const [_,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if (url.startsWith('https://apps.apple.com')) assert.equal(url, store)
    if (url.startsWith('/')) targets.add(url)
  }
  if (paths.includes(path)){
    assert.ok(html.includes('noindex'),path)
    assert.ok(!sitemap.includes('<loc>'+origin+'/'+path+'</loc>'),path)
    continue
  }
  assert.ok(!html.includes('noindex'),path)
  const ar=path.startsWith('ar/')
  const url=origin+'/'+path
  assert.ok(html.includes(ar?'lang="ar" dir="rtl"':'lang="en" dir="ltr"'),path)
  assert.ok(sitemap.includes('<loc>'+url+'</loc>'),path)
  assert.ok(html.includes('rel="canonical" href="'+url+'"'),path)
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  const app=graph.find(n=>n['@type']==='MobileApplication')
  const locale=ar?'ar':'en'
  assert.equal(app.downloadUrl,store)
  assert.equal(app.softwareVersion,version,path)
  assert.ok(app.featureList.includes(ar?'السرعة الذكية':'Smart Speed'),path)
  if(url===origin+pathTo(locale)){
    assert.ok(html.includes('<bdi>'+version+'</bdi>'),path)
    assert.ok(html.includes('href="'+pathTo(locale,'support')+'#listening"'),path)
    for(const [,name] of listening[locale]){
      assert.ok(html.includes('<h3>'+escape(name)+'</h3>'),name)
      assert.ok(app.featureList.includes(name),name)
    }
    const {long,short}=waveforms[locale]
    assert.ok(Math.abs(long.duration-short.duration-1.6)<.001,'check illustrative pause length')
    for(const [variant,clip] of Object.entries(waveforms[locale])){
      assert.ok(html.includes('src="/assets/pace-'+locale+'-'+variant+'.mp3"'),path)
      assert.equal(clip.bars.length,Math.ceil(clip.duration*20))
      assert.ok(clip.bars.every(value=>value>=0 && value<=100))
    }
  }
  if(url===origin+pathTo(locale,'support')){
    const answers=graph.find(n=>n['@type']==='FAQPage').mainEntity
    const rows=[...listeningFAQ[locale],...faq[locale]]
    assert.deepEqual(answers.map(q=>[q.name,q.acceptedAnswer.text]),rows,path)
    for(const [q,a] of rows) assert.ok(html.includes('<summary>'+escape(q)) && html.includes('<p>'+escape(a)+'</p>'),q)
  }
  for(const lang of ['en','ar','x-default']){
    const prefix=lang==='ar'?'ar/':''
    assert.ok(html.includes('hreflang="'+lang+'" href="'+origin+'/'+prefix+path.replace(/^ar\//,'')+'"'),path)
  }
  for(const [_,url] of html.matchAll(/content="https:\/\/atheerapp.org(\/assets\/[^"]+)"/g))assets.add(url)
  assert.ok(!components.some(item=>item['/'].endsWith('*')&&('/'+path).startsWith(item['/'].slice(0,-1))),path)
}
assert.equal(faq.ar.length,faq.en.length)
assert.equal(listeningFAQ.ar.length,listeningFAQ.en.length)
assert.deepEqual(listening.ar.map(([icon])=>icon),listening.en.map(([icon])=>icon))
for(const target of [...targets,...assets]){
  const [url,fragment]=target.split('#')
  const dest='.'+url+(url.endsWith('/')?'index.html':'')
  assert.ok(existsSync(dest),target)
  if(fragment)assert.ok(read(dest).includes('id="'+fragment+'"'),target)
}
assert.ok(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'))
assert.equal(JSON.parse(read('site.webmanifest')).related_applications[0].id,appID)
assert.equal(sitemap.match(/<loc>/g).length,marketing.length)
console.log('Verified '+marketing.length+' localized pages, '+paths.length+' share routes, '+targets.size+' local links, app IDs, structured data and sitemap.')
