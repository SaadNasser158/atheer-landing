import {readFileSync, existsSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {origin, pages, store} from './copy.mjs'
import {pathTo} from './ui.mjs'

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
  assert.equal(graph.find(n=>n['@type']==='MobileApplication').downloadUrl,store)
  for(const lang of ['en','ar','x-default']){
    const prefix=lang==='ar'?'ar/':''
    assert.ok(html.includes('hreflang="'+lang+'" href="'+origin+'/'+prefix+path.replace(/^ar\//,'')+'"'),path)
  }
  for(const [_,url] of html.matchAll(/content="https:\/\/atheerapp.org(\/assets\/[^"]+)"/g))assets.add(url)
  assert.ok(!components.some(item=>item['/'].endsWith('*')&&('/'+path).startsWith(item['/'].slice(0,-1))),path)
}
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
