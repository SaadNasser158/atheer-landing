import { store, origin, version, titles, pages, features, faq, listening, listeningFAQ } from './copy.mjs'
import { legal } from './legal.mjs'

const shapes = {
 globe:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4" ry="9.4"/><path d="M3 9h18M3 15h18"/>',
 play:'<path fill="currentColor" stroke="none" d="M5 4Q5 .7 7.9 2.4l13 7.9q2.8 1.7 0 3.4l-13 7.9Q5 23.3 5 20z"/>',
 pause:'<rect x="5" y="3" width="5" height="18" rx="1.4" stroke="none" fill="currentColor"/><rect x="14" y="3" width="5" height="18" rx="1.4" stroke="none" fill="currentColor"/>',
 apple:'<path fill="currentColor" stroke="none" d="M16.7.6c.3 2.6-1.9 5.2-4.5 5.1-.3-2.4 2-4.9 4.5-5.1ZM20.9 8.3a5.1 5.1 0 0 0-2.4 4.3c0 2 1.3 3.8 3.1 4.5-.5 1.7-1.3 3-2.3 4.3-1.6 2-2.4 2.4-4.6 1.6-1.7-.7-2.8-.7-4.6.1-2.1.8-3 .1-4.5-1.8-2.5-3.4-4.2-9-1.7-12.5 1.7-2.5 4.3-3 6.6-2.1 1.8.6 1.9.7 3.8-.1 2.4-1 5.2-.5 6.6 1.7Z"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 next:'<path d="m9 5 7 7-7 7"/>',
 down:'<path d="m5 9 7 7 7-7"/>',
 menu:'<path d="M3 8h18M3 16h18"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',
 dots:'<path stroke-width="3" d="M5 12h.1m6.9 0h.1m6.9 0h.1"/>',
 text:'<path d="M5 3h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M7 8h10M7 12h6"/>',
 audio:'<path d="M2 10v4m4-8v12M10 3v18m4-13v8m4-11v14m4-9v4" stroke-width="2.2"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
 bookmark:'<path d="M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v18l-7-5-7 5z"/>',
 speed:'<path d="M4 17a9 9 0 1 1 16 0H4Zm8-5 4-5"/><circle cx="12" cy="12" r="1"/>',
 music:'<path d="m3 3 18 18M9 9v8.5M9 5l11-2v12M13 9l7-1.5M18 14a4 4 0 0 1 2 0"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/>',
 resume:'<path d="M3 10a9 9 0 1 1 2.5 8.5M3 4v6h6M12 7v5l3.5 2.5"/>',
 storage:'<ellipse cx="12" cy="5.5" rx="8.5" ry="3.5"/><path d="M3.5 5.5v13c0 4.7 17 4.7 17 0v-13M3.5 12c0 4.7 17 4.7 17 0"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 6 6"/>',
 rewind:'<path d="M12 1 8.7 4 12 7m-3.3-3H13a9 9 0 1 1-8.3 4.8"/><text x="12" y="16.2" font-size="8" text-anchor="middle" font-family="Arial" font-weight="bold" fill="currentColor" stroke="none">15</text>',
 forward:'<path d="m12 1 3.3 3L12 7m3.3-3H11a9 9 0 1 0 8.3 4.8"/><text x="12" y="16.2" font-size="8" text-anchor="middle" font-family="Arial" font-weight="bold" fill="currentColor" stroke="none">30</text>',
 wifi:'<path d="M2 8q10-9 20 0M5.5 12q6.5-6 13 0M9 16q3-3 6 0" stroke-width="3"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
}
export const icon = name => `<svg class="ic ic-${name}" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`
export const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export const pathTo = (lang, key='home') => (lang==='ar'?'/ar/':'/') + (pages[key] ?? '')
export const badge = ar => `<a class="badge" href="${store}"><img width="153" height="51" src="/assets/store-${ar?'ar':'en'}.svg" alt="${ar?'حمّل أثير من آب ستور':'Download Atheer on the App Store'}"></a>`

function metadata(lang,key,title,description) {
 const ar=lang==='ar', link=origin+pathTo(lang,key)
 const logo=origin+'/assets/icon-512.png'
 const home=origin+pathTo(lang)
 const featureList = [
   ar?'السرعة الذكية':'Smart Speed', ar?'السرعة والصوت':'Speed & Sound',
   ...listening[lang].map(f=>f[1]), ar?'التخطي إلى بداية الجملة':'Skip to Sentence Starts',
   ...features[lang].map(f=>f[0])
 ]
 const app={'@type':'MobileApplication','@id':origin+'/#app',name:'Atheer Podcasts',alternateName:['أثير بودكاست','أثير','Atheer'],author:{'@type':'Person',name:'Saad Nasser'},url:home,image:logo,applicationCategory:'MultimediaApplication',softwareVersion:version,operatingSystem:'iOS 26+, iPadOS 26+',inLanguage:['ar','en'],downloadUrl:store,installUrl:store,offers:{'@type':'Offer',price:'0',priceCurrency:'USD',url:store},description:titles[lang].home[1],featureList,screenshot:origin+`/assets/ipad-${lang}-1.webp`}
 const page={'@type':key==='guide'?'Article':'WebPage',url:link,name:title,headline:title,description,inLanguage:lang,about:{'@id':app['@id']},isPartOf:{'@id':origin+'/#website'}}
 if(key==='guide'){page.author=app.author;page.image=[app.screenshot]}
 const graph=[{'@type':'WebSite','@id':origin+'/#website',name:'Atheer Podcasts',url:origin+'/',inLanguage:['ar','en']},page,app]
 if(key==='support') {page['@type']='FAQPage';page.mainEntity=[...listeningFAQ[lang], ...faq[lang]].map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
 return `<link rel="canonical" href="${link}">
  ${['en','ar','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${origin+pathTo(l,key)}">`).join('\n  ')}
  <meta property="og:type" content="${key==='guide'?'article':'website'}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:site_name" content="Atheer Podcasts">
  <meta property="og:url" content="${link}">
  <meta property="og:locale" content="${ar?'ar_SA':'en_US'}">
  <meta property="og:locale:alternate" content="${ar?'en_US':'ar_SA'}">
  <meta property="og:image" content="${origin}/assets/social-${lang}.jpg">
  <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${ar?'أثير بودكاست على الآيفون':'Atheer Podcasts on iPhone'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${origin}/assets/social-${lang}.jpg">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`
}

export function layout(lang,key,content) {
 const ar=lang==='ar', other=ar?'en':'ar', t=(a,b)=>ar?b:a
 const home=pathTo(lang), route=k=>pathTo(lang,k)
 const [title,desc]=titles[lang][key]||[legal[key][lang].title+' | '+t('Atheer Podcasts','أثير بودكاست'),legal[key][lang].description]
 const brand=`<a class="brand" href="${home}" aria-label="${t('Atheer Podcasts home','أثير بودكاست · الرئيسية')}"><img src="/assets/icon-192.png" alt="" width="48" height="48">${t('Atheer','أثير')}</a>`
 const navLink=(href,label)=>`<a href="${href}"${href===route(key)&&key!=='error'?' aria-current="page"':''}>${label}</a>`
 return `<!doctype html>
<html lang="${lang}" dir="${ar?'rtl':'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(desc)}">
  <meta name="theme-color" content="#070809">
  <meta name="apple-itunes-app" content="app-id=6760922966">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/${ar?'noto':'inter'}.woff2" as="font" type="font/woff2" crossorigin>
  ${key==='error'?'<meta name="robots" content="noindex">':metadata(lang,key,title,desc)}
  <link rel="stylesheet" href="/assets/site.css">
  <script defer src="/assets/site.js"></script>
</head>
<body class="${key}">
<a class="skip" href="#main">${t('Skip to content','تخطَّ إلى المحتوى')}</a>
<header class="mast">
 <div class="wrap top">
  ${brand}
  <nav id="nav" aria-label="${t('Main navigation','القائمة الرئيسية')}">
    ${navLink(home+'#features',t('Features','المزايا'))}
    ${navLink(route('guide'),t('Read Along','اقرأ مع الحلقة'))}
    ${navLink(home+'#faq',t('FAQ','أسئلة شائعة'))}
    ${navLink(route('support'),t('Support','الدعم'))}
  </nav>
  <div class="actions">
   <a class="locale" href="${pathTo(other,key)}" lang="${other}" hreflang="${other}">${icon('globe')}${t('العربية','English')}</a>
   <a class="pill" href="${store}">${icon('apple')}${t('Download','حمّل التطبيق')}</a>
   <button class="menu" aria-controls="nav" aria-expanded="false" aria-label="${t('Menu','القائمة')}">${icon('menu')}${icon('close')}</button>
  </div>
 </div>
</header>
<main id="main">${content}</main>
<footer>
 <div class="wrap foot">
   ${brand}
   <nav aria-label="${t('Footer','روابط الموقع')}">
   ${navLink(route('support'), t('Support','الدعم'))}
   ${navLink(route('privacy'), t('Privacy','الخصوصية'))}
   ${navLink(route('terms'), t('Terms','الشروط'))}
   <a href="https://x.com/saadbuild" dir="ltr" rel="noreferrer">@saadbuild</a></nav>
   <p>${t('© 2026 Saad Nasser','© 2026 سعد ناصر')}</p>
 </div>
</footer>
</body>
</html>`
}
