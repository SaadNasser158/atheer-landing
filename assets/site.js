'use strict'
const $ = (selector, root=document) => root.querySelector(selector)
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)]
const ar = document.documentElement.lang === 'ar'
document.documentElement.classList.add('js')

// Switching the language preserves the reader's place on anchored pages.
$('.locale').addEventListener('click', event => {
  const hash = location.hash
  if (['#features', '#ipad', '#faq', '#listening', '#sample', '#credits'].includes(hash)) event.currentTarget.hash = hash
})

const toggle = $('.menu')
function setMenu(open) {
  toggle.setAttribute('aria-expanded', open)
  $('#nav').classList.toggle('open', open)
  if (open) $('#nav a').focus({preventScroll:true})
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => { if (!toggle.contains(e.target)) setMenu(false) })
document.addEventListener('focusin', e => {
  if (toggle.getAttribute('aria-expanded') === 'true' && !$('#nav').contains(e.target) && !toggle.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    toggle.focus()
  }
})

const tabs = $$('[data-mode]')
tabs.forEach(btn => {
  btn.onclick = () => tabs.forEach(b => {
    b.setAttribute('aria-pressed', b === btn)
    document.getElementById(b.getAttribute('aria-controls')).hidden = b !== btn
  })
})

function setupPlayer(container) {
  const audio = $('audio',container)
  const progress = $('input',container)
  const play = $('[data-play]',container)
  const cues = $$('[data-time]',container)
  const line = $('[data-line]',container)
  let current = -1
  const clock = sec => '0:' + String(Math.max(0,Math.floor(sec))).padStart(2,'0')
  function update() {
    const now = audio.currentTime
    if (progress) {
      progress.value = now
      progress.style.setProperty('--at', now/28*100+'%')
      $('.time span',container).textContent = clock(now)
      $('.time span:last-child',container).textContent = '−'+clock(Math.ceil(28-now))
    }
    const next = Math.max(0, cues.findLastIndex(c => Number(c.dataset.time) <= now))
    if (current === next) return
    if (current >= 0) cues[current].removeAttribute('aria-current')
    cues[next].setAttribute('aria-current','true')
    if (line) line.textContent = cues[next].textContent
    current = next
  }
  function start() {
    audio.play().catch(err => {
      if(err.name==='AbortError') return
      if(!$('.audio-error',container)){
        const error=document.createElement('p')
        error.className='audio-error'
        error.textContent=ar?'تعذّر تشغيل الصوت. جرّب مرة أخرى.':'Audio unavailable. Please try again.'
        container.append(error)
      }
    })
  }
  if (play) {
    const state = () => {
      container.classList.toggle('playing',!audio.paused)
      play.setAttribute('aria-label',audio.paused ? (ar?'تشغيل المقطع':'Play sample') : (ar?'إيقاف مؤقت':'Pause sample'))
    }
    play.onclick = () => audio.paused ? start() : audio.pause()
    audio.addEventListener('play', state)
    audio.addEventListener('pause', state)
    progress.oninput = () => {audio.currentTime=+progress.value;update()}
    $$('[data-skip]',container).forEach(btn => btn.onclick=()=>{
      audio.currentTime=Math.max(0,Math.min(28,audio.currentTime+Number(btn.dataset.skip)))
      update()
    })
    const speed=$('[data-speed]',container)
    speed.onclick=()=>{
      const speeds=[1,1.25,1.5,2,.75]
      audio.playbackRate=speeds[(speeds.indexOf(audio.playbackRate)+1)%speeds.length]
      speed.textContent=audio.playbackRate+'×'
    }
  } else {
    cues.forEach(c=> c.onclick=()=>{audio.currentTime=Number(c.dataset.time); update(); start()})
  }
  audio.addEventListener('play',()=>$('.audio-error',container)?.remove())
  audio.addEventListener('timeupdate',update)
  audio.addEventListener('seeked',update)
  audio.addEventListener('ended',()=>{audio.currentTime=0;update()})
  update()
}
$$('[data-player]').forEach(setupPlayer)

// The phone, film and comparison share the page. Play only the selected clip.
const media = $$('audio,video')
media.forEach(item => item.addEventListener('play', () => {
  if (!item.paused) media.forEach(other => { if (other !== item) other.pause() })
}))
function setupComparison(button) {
  const audio = $('audio', button.closest('.tempo'))
  const playLabel = button.getAttribute('aria-label')
  const update = () => {
    const playing = !audio.paused
    button.classList.toggle('playing',playing)
    button.setAttribute('aria-label',playing ? button.dataset.pauseLabel : playLabel)
  }
  function showProgress() {
    const fraction = audio.currentTime / audio.duration || 0
    button.style.setProperty('--played',fraction * 100 + '%')
    if (!audio.paused) frame = requestAnimationFrame(showProgress)
  }
  let frame
  audio.onplay = () => {
    update()
    cancelAnimationFrame(frame)
    showProgress()
  }
  audio.onpause = () => {
    cancelAnimationFrame(frame)
    update()
  }
  audio.onended = () => button.style.removeProperty('--played')
  button.onclick = async () => {
    if (!audio.paused) return audio.pause()
    try {
      await audio.play()
    } catch (error) {
      if (error.name === 'AbortError') return
      // Fall back to native controls if the browser blocks custom playback.
      button.hidden = true
      audio.hidden = false
      audio.focus()
    }
  }
  audio.hidden = true
  button.hidden = false
}
$$('[data-compare]').forEach(setupComparison)

const film = $('dialog')
if(film && film.showModal) {
  const video=$('video',film)
  $('[data-film]').onclick=event=>{
    event.preventDefault()
    media.forEach(item => item.pause())
    film.showModal()
    if(!video.getAttribute('src'))video.src=event.currentTarget.href
    video.play().catch(()=>{})
  }
  $('[data-close]').onclick=()=>film.close()
  film.addEventListener('click',e=>{if(e.target===film)film.close()})
  film.addEventListener('close',()=>{video.pause();video.currentTime=0})
}

// Draw a single, deterministic set of fine wave paths behind the player.
// The backing store never needs a frame loop or a layout read while scrolling.
function drawSignal(canvas) {
  const w=1600,h=920
  canvas.width=w*1.5
  canvas.height=h*1.5
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  ctx.scale(1.5,1.5)
  let seed=461
  const random=()=>((seed=Math.imul(16807,seed)>>>0)/4294967296)
  const bell=(x,c,b)=>Math.exp(-(((x-c)/b)**2))
  const y=(x,n)=> h*.51+66*Math.sin(x*.008+1.45+n*.65) +
    Math.sin(x*.012+n*3.2)*bell(x,535,187)*90 +
    Math.cos(x*.0101+n*3.4)*bell(x,1115,264)*192 +
    Math.sin(x*.016+n*.75)*24+n*58
  ctx.globalCompositeOperation='lighter'
  for(let i=0;i<98;i++){
    const t=i/97
    ctx.strokeStyle='rgba(176,206,246,'+(.06+random()*.117)+')'
    ctx.lineWidth=.45+random()*.7
    ctx.beginPath()
    for(let x=140;x<=w;x+=3)ctx.lineTo(x,y(x,t))
    ctx.stroke()
  }
  for(let j=0;j<12500;j++){
    const x=random()*w
    const y0=y(x,random())+((random()+random()+random())-1.5)*(random()**2)*285
    const r=random()
    ctx.fillStyle='rgba(195,215,244,'+(.075+.62*random()**3)+')'
    ctx.fillRect(x,y0,.45+r*r*1.45,.45+r*r*1.45)
  }
}
if($('#ribbons'))drawSignal($('#ribbons'))
