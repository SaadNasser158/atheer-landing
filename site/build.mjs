import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { origin, version, pages, features, faq, listening, listeningFAQ, story, wiki } from './copy.mjs'
import { layout, pathTo, icon, badge, escape } from './ui.mjs'
import { waveforms } from './waveforms.mjs'
import { legal } from './legal.mjs'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))

function player(ar) {
 const t=(a,b)=>ar?b:a
 return `<div class="stage">
  <canvas id="ribbons" aria-hidden="true"></canvas>
  <div class="phone" data-player>
   <div class="glass">
    <div class="screen">
     <div class="status" dir="ltr" aria-hidden="true">9:41<span class="island"></span><span class="signal"><i></i><i></i><i></i><i></i></span>${icon('wifi')}<span class="battery"></span></div>
     <div class="minibar">${icon('down')}<span>${icon('audio')}${t('Now Playing','قيد التشغيل')}</span>${icon('dots')}</div>
     <img class="moon" src="/assets/night.webp" alt="" width="960" height="960" fetchpriority="high">
     <div class="controls">
      <div class="track"><b>${t('Night Fishing','الصيد ليلًا')}</b><small>${t('Atheer Originals','أثير • صوت إنجليزي بترجمة عربية')}</small></div>
      <div class="sentence" data-line>${story[t('en','ar')][0][1]}</div>
      <div class="progress" dir="ltr">
        <input aria-label="${t('Seek within the sample','التنقل داخل المقطع')}" type="range" min="0" max="28" step="0.1" value="0">
        <div class="time"><span>0:00</span><span>−0:28</span></div>
      </div>
      <div class="transport" dir="ltr">
       <button data-speed aria-label="${t('Playback speed','سرعة التشغيل')}">1×</button>
       <button data-skip="-15" aria-label="${t('Back 15 seconds','الرجوع ١٥ ثانية')}">${icon('rewind')}</button>
       <button data-play aria-label="${t('Play sample','تشغيل المقطع')}">${icon('play')}${icon('pause')}</button>
       <button data-skip="30" aria-label="${t('Forward 30 seconds','تقديم ٣٠ ثانية')}">${icon('forward')}</button>
       <a href="${t('','/ar')}/guides/podcast-transcripts/#sample" aria-label="${t('Read a sample transcript','اقرأ نصًا تجريبيًا')}">${icon('text')}</a>
      </div>
     </div>
     <div class="home-bar"></div>
    </div>
   </div>
   <audio src="/assets/fishing.m4a" preload="none"></audio>
   <div hidden>${story[t('en','ar')].map(([time,line])=>`<span data-time="${time}">${line}</span>`).join('')}</div>
  </div>
 </div>`
}
function questions(rows) {
 return `<div class="faq-list">${rows.map(([q,a])=>`<details><summary>${escape(q)}${icon('plus')}</summary><p>${escape(a)}</p></details>`).join('\n')}</div>`
}

function speedComparison(lang) {
 const ar=lang==='ar', t=(a,b)=>ar?b:a
 const clips=waveforms[lang]
 const seconds=new Intl.NumberFormat(ar?'ar-SA-u-nu-arab':'en',{minimumFractionDigits:1,maximumFractionDigits:1})
 const track=(variant,title)=>{
   const {duration,bars}=clips[variant]
   // Use the same time scale for both rows, including on narrow screens.
   const width=(100*bars.length/clips.long.bars.length).toFixed(2)
   const path=bars.map((v,i)=>`M${i*4+2} ${50-Math.max(2,v/2)}v${Math.max(4,v)}`).join('')
   return `<div class="tempo">
    <button type="button" data-compare aria-label="${t('Play','تشغيل')} ${title}" data-pause-label="${t('Pause','إيقاف مؤقت')} ${title}" hidden>
     <span class="listen-icon">${icon('play')}${icon('pause')}</span>
     <span class="tempo-title">${title}</span>
     <span class="tempo-time">${seconds.format(duration)}${t('s',' ث')}</span>
     <span dir="ltr" class="waves" aria-hidden="true">
      <svg width="${width}%" height="46" viewBox="0 0 ${bars.length*4} 104" preserveAspectRatio="none" stroke-width="2.4" stroke-linecap="round">
       <path id="bars-${variant}" d="${path}"/><use href="#bars-${variant}"/>
      </svg>
     </span>
    </button>
    <noscript><span>${title}</span></noscript>
    <audio controls preload="none" src="/assets/pace-${lang}-${variant}.mp3" aria-label="${title}"></audio>
   </div>`
 }
 return `<figure class="comparison">
   <blockquote>${ar?`«${wiki[0][1].replace(/\.$/,'')}»`:'“I once asked my father why he only went fishing at night.”'}</blockquote>
   ${track('long',t('With a long pause','مع وقفة طويلة'))}
   ${track('short',t('Smart Speed','السرعة الذكية'))}
   <figcaption>${t('We added 1.6 seconds of silence to the first clip to illustrate the difference. Synthetic narration from <cite>Night Fishing</cite>.','أضفنا ١٫٦ ثانية من الصمت إلى المقطع الأول لتوضيح الفرق. مقتطف معدّل من <a href="/ar/guides/podcast-transcripts/#credits">ويكي بودكاست المغرب</a>، تسجيل أنس السدراتي، برخصة <a dir="ltr" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.')}</figcaption>
 </figure>`
}

function listeningSection(lang) {
 const ar=lang==='ar', t=(a,b)=>ar?b:a
 return `<section id="features" aria-labelledby="speed-title" class="listening">
  <div class="wrap">
   <div class="listen-overview">
    <div class="listen-copy">
     <div class="eyebrow">${t('New in Atheer','الجديد في أثير')} <bdi>${version}</bdi></div>
     <h2 id="speed-title">${t('Shorter pauses.','صمت أقلّ.')}<br><em>${t('Same pace.','والكلام بنفس السرعة.')}</em></h2>
     <p>${t('Smart Speed shortens long pauses while keeping voices at your chosen speed. Turn it on for free, even mid-episode on supported streams.','«السرعة الذكية» تختصر فترات الصمت الطويلة مجانًا، وتُبقي الكلام بالسرعة اللي اخترتها. تقدر تفعّلها حتى في منتصف الحلقة إذا كان البث يدعمها.')}</p>
     <p>${t('Tap the playback speed to open <strong>Speed &amp; Sound</strong>. Atheer remembers your settings for each podcast.','اضغط على سرعة التشغيل لفتح <strong>«السرعة والصوت»</strong>. يحفظ أثير إعداداتك لكل بودكاست على حدة.')}</p>
     <a class="inline-link" href="${pathTo(lang,'support')}#listening">${t('How to set up playback','دليل إعدادات التشغيل')}${icon('arrow')}</a>
    </div>
    ${speedComparison(lang)}
   </div>
   <div class="listen-options">${listening[lang].map(([symbol,name,text])=>`<div>${icon(symbol)}<h3>${escape(name)}</h3><p>${escape(text)}</p></div>`).join('\n')}</div>
  </div>
 </section>`
}
function cta(ar){
 return `<section class="wrap finish">
 <img src="/assets/icon-192.png" width="90" height="90" loading="lazy" alt="">
 <h2>${ar?'وش ودّك تسمع؟':'What’s next in your queue?'}</h2>
 <p>${ar?'استمع مجانًا على الآيفون والآيباد. لا تحتاج إلى حساب في أثير.':'Listen free on iPhone and iPad. No Atheer account needed.'}</p>
 ${badge(ar)}
 <small dir="ltr">iOS 26+ &nbsp; · &nbsp; iPadOS 26+</small>
 </section>`
}
function home(lang) {
 const ar=lang==='ar', t=(a,b)=>ar?b:a
 const guide=pathTo(lang,'guide')
 return `<section class="hero">
 <div class="wrap intro">
  <div class="message">
    <a class="release" href="#features">${icon('audio')}<span>${t('New in Atheer','الجديد في أثير')} <bdi>${version}</bdi></span>${icon('next')}</a>
    <h1>${t('Listen closer.','اسمع بتركيز.')}<br><em>${t('Read along.','واقرأ مع الحلقة.')}</em></h1>
    <p>${t('Atheer is a podcast player for iPhone and iPad. Shorten pauses with Smart Speed, follow the transcript in Arabic or English, and tap any line to hear it again.','أثير مشغّل بودكاست للآيفون والآيباد. اختصر فترات الصمت بالسرعة الذكية، وتابع نص الحلقة بالعربية أو الإنجليزية، واضغط على أي جملة لتسمعها من جديد.')}</p>
    <div class="hero-cta">
      ${badge(ar)}
      <a href="/assets/atheer.mp4" class="film" data-film><span>${icon('play')}</span>${t('Watch the film','شاهد الفيلم')}</a>
    </div>
    <small>${t('Free to listen &nbsp;·&nbsp; No account required','استماع مجاني &nbsp;·&nbsp; بدون حساب')}</small>
  </div>
  ${player(ar)}
 </div>
</section>
<dialog aria-label="${t('Atheer short film','فيلم أثير')}">
 <button data-close aria-label="${t('Close film','أغلق الفيلم')}">${icon('close')}</button>
 <video controls playsinline preload="none" aria-label="${t('Night Fishing, an Atheer original with synthetic narration','الصيد ليلًا، قصة من أثير بصوت اصطناعي')}">
   <track kind="captions" label="English" srclang="en" src="/assets/en.vtt"${ar?'':' default'}>
   <track kind="subtitles" label="العربية" srclang="ar" src="/assets/ar.vtt"${ar?' default':''}>
 </video>
</dialog>
${listeningSection(lang)}
<section class="feature-wrap" id="ipad">
 <div class="wrap">
  <div class="eyebrow">${t('Atheer on iPad','أثير على الآيباد')}</div>
  <h2>${t('A bigger view of every episode.','مساحة أكبر لكل حلقة.')}</h2>
  <p class="lede">${t('See the player and transcript side by side. Try a free AI transcript of the first two minutes of an episode you choose.','شاهد المشغّل والنص جنبًا إلى جنب. جرّب تفريغ أول دقيقتين بالذكاء الاصطناعي مجانًا من حلقة تختارها.')}</p>
  <div class="explore">
   <div class="modes">${features[lang].map(([title,text],i)=>`<div class="mode"><button aria-pressed="${i===0}" data-mode="${i}" aria-controls="shot-${i}">${icon(['text','bookmark','audio','search'][i])}${title}</button><p>${text}</p></div>`).join('\n')}</div>
   <div class="tablet">${features[lang].map(([, ,alt],i)=>`<img id="shot-${i}" src="/assets/ipad-${lang}-${i+1}.webp" width="1560" height="1170" alt="${alt}" loading="lazy" ${i?'hidden':''}>`).join('')}</div>
  </div>
  <a class="inline-link" href="${guide}">${t('Try a synced transcript','جرّب قراءة نص مع الصوت')}${icon('arrow')}</a>
 </div>
</section>
<section id="faq" class="wrap faq-block">
 <div><div class="eyebrow">${t('FAQ','أسئلة شائعة')}</div>
 <h2>${t('Good to know.','قبل ما تبدأ.')}</h2>
 <a class="inline-link" href="${pathTo(lang,'support')}">${t('Visit support','مركز الدعم')}${icon('arrow')}</a></div>
 ${questions([faq[lang][0],listeningFAQ[lang][0],...faq[lang].slice(1,5)])}
</section>
${cta(ar)}`
}
function guide(lang){
 const ar=lang==='ar', t=(a,b)=>ar?b:a
 const lines=ar?wiki:story.en.map(([start,line],i)=>[i?start:3.65,line])
 const steps=ar?[
   ['اختر حلقة','افتح أي حلقة من مكتبتك أو ابحث عن بودكاست تحبّه. اضغط على شريط التشغيل لفتح المشغّل.'],
   ['افتح «اقرأ مع الحلقة»','إذا وفّر الناشر نصًا متوافقًا، يفتحه أثير مباشرة. إذا لم يتوفر، تقدر تختار «أنشئ معاينتي المجانية» لتجربة أول دقيقتين من حلقة واحدة مؤهلة. تحتاج إلى أثير برو لإنشاء نص كامل بالذكاء الاصطناعي.'],
   ['ابحث عن الكلمة اللي تتذكّرها','استخدم البحث في النص الكامل للعثور على العبارة. اضغط على الجملة لتسمعها من بدايتها، واحفظ اللحظة للرجوع لها لاحقًا.'],
   ['تخطَّ إلى بداية الجملة','اضغط على سرعة التشغيل ثم فعّل «التخطي إلى بداية الجملة» في «السرعة والصوت». عند التقديم أو الرجوع، يستخدم أثير النص المتزامن ليبدأ من جملة قريبة. إذا ما وجد جملة مناسبة، يتخطّى بالمدة اللي حدّدتها.']
 ]:[
   ['Start with an episode','Search for a podcast or choose an episode from your library. Press play, then tap the mini player to open the full player.'],
   ['Open Read along','If the publisher includes a compatible transcript, Atheer opens it for free. Otherwise, choose Generate my free preview to try the first two minutes of one eligible episode. Generating a full AI transcript requires Atheer Pro.'],
   ['Find a phrase and replay it','In the full transcript, search for a word you remember. Tap the matching line to play from that moment. Bookmark it to return later.'],
   ['Skip to a sentence','Tap the playback speed, then turn on Skip to Sentence Starts in Speed &amp; Sound. When you skip forward or back, Atheer uses the synced transcript to find a nearby sentence start. If it can’t find one, it uses your usual skip interval.']
 ]
 return `<article class="reading guide-content">
 <div class="eyebrow">${t('Read Along','اقرأ مع الحلقة')}</div>
 <h1>${t('How do I read a podcast while I listen?','كيف أقرأ نص البودكاست وأنا أسمعه؟')}</h1>
 <p class="lead">${t('Atheer Podcasts follows Arabic and English speech line by line on iPhone and iPad. If you remember a sentence but forgot when you heard it, you can jump straight back to it.','في أثير تقدر تتابع نص الحلقة بالعربية والإنجليزية على الآيفون والآيباد. إذا تذكّرت جملة ونسيت متى سمعتها، ارجع لها من النص مباشرة.')}</p>
 <section id="sample" data-player>
  <div class="eyebrow">${t('Interactive sample','تجربة تفاعلية')}</div>
  <h2>${t('Night Fishing','ويكي بودكاست المغرب')}</h2>
  <p>${t('Tap a line to hear it.','اضغط على أي جملة لتسمعها.')}</p>
  <audio preload="metadata" controls src="/assets/${t('fishing','wiki')}.m4a" aria-label="${t('Night Fishing sample','مقتطف من الحلقة ١١')}"></audio>
  <ol>${lines.map(([time,line])=>`<li><button data-time="${time}"><span dir="ltr">0:${String(Math.floor(time)).padStart(2,'0')}</span>${line}</button></li>`).join('')}</ol>
 </section>
 <div class="credits" id="credits">${t('An original story by Atheer with synthetic narration. The sample illustrates transcript playback.','الحلقة ١١ مع د. ولاء عبد المنعم. تسجيل أنس السدراتي. اقتطع أثير المقطع من الدقيقة ٣:٣١ تقريبًا إلى ٤:٠٠ وفرّغه. المقتطف والنص متاحان برخصة <a dir="ltr" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. <a href="https://commons.wikimedia.org/wiki/File:Wikipodcast_Morocco_-_Episode_11.webm">التسجيل الأصلي</a>.')}</div>
 <a class="inline-link" href="${pathTo(t('ar','en'),'guide')}#sample">${t('Try the Arabic podcast sample','جرّب المقطع الإنجليزي')}${icon('arrow')}</a>
 <section class="steps"><h2>${t('Try it with your own shows','جرّبها مع برامجك المفضلة')}</h2>
 ${steps.map(([title,text],i)=>`<h3>${i+1}. ${title}</h3><p>${text}</p>`).join('')}
 <p>${t('AI transcripts can miss names and words, especially when speakers overlap or switch dialects. Replay the original audio to check a quote.','قد يخطئ التفريغ الآلي في الأسماء وبعض الكلمات، خصوصًا مع تداخل الأصوات واختلاف اللهجات. ارجع للتسجيل الأصلي للتأكد من أي اقتباس.')}</p></section>
 </article>${cta(ar)}`
}
function body(lang,key){
 const ar=lang==='ar', t=(a,b)=>ar?b:a
 if (key==='home') return home(lang)
 if (key==='guide') return guide(lang)
 if (key==='support') return `<section class="reading support-content">
 <div class="eyebrow">${t('Atheer support','دعم أثير')}</div><h1>${t('How can we help?','كيف نقدر نساعدك؟')}</h1>
 <a class="inline-link" href="${pathTo(lang,'guide')}">${t('How to read a podcast transcript','دليل قراءة نص الحلقة')}${icon('arrow')}</a>
 <h2 id="listening">${t('Playback and storage','التشغيل والتخزين')} · <bdi>${version}</bdi></h2>
 ${questions(listeningFAQ[lang])}
 <h2>${t('Library, transcripts and Pro','المكتبة ونصوص الحلقات وأثير برو')}</h2>
 ${questions(faq[lang])}
 <h2>${t('Still need help?','تحتاج مساعدة إضافية؟')}</h2>
 <p>${t('Tell us what happened, which device you use and what version of Atheer you have.','راسلنا بتفاصيل المشكلة ونوع جهازك وإصدار أثير عندك.')}</p>
 <a class="inline-link" href="mailto:Alotaibi.saad158@gmail.com" dir="ltr">Alotaibi.saad158@gmail.com</a></section>`
 if (key==='error') return `<div class="reading"><div class="eyebrow">404</div><h1>Page not found</h1><p lang="ar" dir="rtl">الصفحة غير موجودة.</p><a class="inline-link" href="/">Atheer Podcasts</a> · <a href="/ar/" lang="ar">أثير بودكاست</a></div>`
 const {title,intro,sections}=legal[key][lang]
 return `<article class="reading legal"><h1>${title}</h1><p class="date">${intro}</p>${sections.map(([heading,html])=>`<section><h2>${heading}</h2>${html}</section>`).join('\n')}</article>`
}
const urls=[]
for(const lang of ['en','ar']){
 for (const key of Object.keys(pages)){
   const path=pathTo(lang,key)
   mkdirSync('.'+path,{recursive:true})
   writeFileSync('.'+path+'index.html',layout(lang,key,body(lang,key))+'\n')
   const alternates=['en','ar','x-default'].map(l=>`<xhtml:link rel="alternate" hreflang="${l}" href="${origin+pathTo(l,key)}"/>`).join('')
   urls.push(`<url><loc>${origin+path}</loc>${alternates}</url>`)
 }
}
writeFileSync('404.html',layout('en','error',body('en','error'))+'\n')
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`)
