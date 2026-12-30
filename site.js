'use strict'
const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const theme=document.body.className
const en=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='en'
const t=(ru,eng)=>en?eng:ru
document.documentElement.lang=t('ru','en')
document.title=theme==='silk'?t('NEIX — твой клиент на каждый день','NEIX — your everyday VPN client'):t('NEIX — бесплатный VPN-клиент','NEIX — free VPN client')
const repo='https://github.com/dizzzable/neix'
const version=window.NEIX_RELEASE?.version||'0.9.4', base=repo+'/releases/download/v'+version+'/'
const packages=[
 ['Windows','10 / 11 · x64',[['.exe','x64-setup.exe'],[t('Офлайн','Offline'),'x64-setup-offline.exe']]],
 ['Android','7+ · Phone / TV',[['.apk','android_universal.apk']]],
 ['macOS','13+ · .dmg',[['Apple Silicon','aarch64.dmg'],['Intel','x64.dmg']]],
 ['Linux','x64',[['AppImage','amd64.AppImage'],['.deb','amd64.deb'],['.rpm','rpm']]]
]
const url=f=>window.NEIX_RELEASE?.assets[f]||base+(f==='rpm'?`NEIX-${version}-1.x86_64.rpm`:`NEIX_${version}_${f}`)
const ua=navigator.userAgent
const os=/android/i.test(ua)?1:/iphone|ipad|ipod/i.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?-1:/Win/.test(ua)?0:/Mac/.test(ua)?2:/Linux/.test(ua)?3:-1
const paths={
 down:'M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4',
 right:'M3 12h17M13 5l7 7-7 7',arrow:'M12 3v18m-7-7 7 7 7-7',
 power:'M12 2v10 M6.4 5.4A9 9 0 1 0 17.6 5.4',plus:'M4 12h16M12 4v16',
 globe:'M21.5 12a9.5 9.5 0 1 1-19 0a9.5 9.5 0 1 1 19 0M3 12h18M12 2.5q-8 9.5 0 19q8-9.5 0-19',
 route:'M4 21V8m0 0 5 5m-5-5-3 5M4 19q16 0 16-14m-5 4 5-5 2 6',
 spark:'M12 2q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z',
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z',
 server:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1',
 sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z',check:'m4 12 5 5L20 6',
 menu:'M3 8h18M3 16h18',close:'M5 5l14 14m0-14L5 19',
 Windows:'M3 5l8-1v7H3zM13 3.8 21 3v8h-8zM3 13h8v7l-8-1zM13 13h8v8l-8-.8z',
 Android:'M2 18c0-12 20-12 20 0ZM6 5l3 5m9-5-3 5M7 14h.3m9 0h.3',
 macOS:'M19 9a5 5 0 0 0 1 8c-3 7-5 3-8 3s-5 4-8-4 3-11 8-8q4-3 7 1ZM12 6q0-4 4-4-1 4-4 4Z',
 Linux:'M5 16V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12M3 17h18v4H3zM9 7l2 2-2 2m4 0h2'
}
function icon(name){return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="${name==='Windows'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`}
const brand='<img src="assets/brand.svg" alt="NEIX" class="brand">'
const dl=t('Скачать','Download'),features=t('Возможности','Features'),look=t('Оформление','Themes'),platforms=t('Платформы','Platforms')
const showcase=document.body.hasAttribute('data-launch')
const portal='https://premium.neix.cc/'
const enter=t('Вход в Premium','Premium login')
const provider=t('Провайдерам','Providers')
const help=t('Документация','Documentation')
const manual=en?'providers-en.html':'providers.html'
const login=`<a class="provider-login" target="_blank" rel="noopener noreferrer" href="${portal}">${enter} ↗</a>`
const nav=`<a href="#features">${features}</a><a href="#style">${look}</a><a href="#download">${platforms}</a>${showcase?`<a href="#providers">${provider}</a><a href="${manual}" class="manual-nav">${help}</a>`:''}`
const primary=`<div class="actions"><a class="cta" href="${[0,1].includes(os)?url(packages[os][2][0][1]):'#download'}">${icon(os>=0?packages[os][0]:'down')} ${dl}${os>=0?t(' для ',' for ')+packages[os][0]:''}</a><a class="second" href="${os>=0?'#download':'#features'}">${os>=0?t('Все платформы','All platforms'):features} ${icon('right')}</a></div>`
const cities=[t('Амстердам','Amsterdam'),t('Токио','Tokyo'),t('Нью-Йорк','New York')]
const story=[
 [t('Добавьте подписку','Add your subscription'),t('Вставьте ссылку от провайдера или отсканируйте QR-код. Серверы появятся в приложении.','Paste your provider’s link or scan a QR code to load your servers.')],
 [t('Выберите сервер','Choose a server'),t('Сравните задержку или оставьте выбор приложению. NEIX найдёт самый быстрый ответ.','Compare latency or let NEIX choose the fastest response.')],
 [t('Задайте маршруты','Choose what to tunnel'),t('Пустите мессенджер через VPN, а игру оставьте на прямом соединении.','Send your messenger through the VPN and keep your game on a direct connection.')],
 [t('Откройте кабинет','Open your account'),t('У провайдеров с NEIX Connect можно привязать устройство, получать уведомления и продлевать подписку в кабинете.','With a NEIX Connect provider, link your device, receive alerts and renew in your provider’s account.')]
]
const local=t('Демо подключения','Connection demo')
function power(){return `<button type="button" class="power" aria-label="${local}" aria-pressed="true">${icon('power')}</button>`}
function server(i){return `<div class="server"><b class="flag f${i}"></b>${cities[i]}<small>▂▅▇　${[38,87,64][i]} ms</small></div>`}
function phone(live){
return `<div class="phone ${live?'live':'story-phone'}"><div class="screen">
<div class="status">9:41 <span>▴ ▴ ◒ ▰</span></div>
<div class="appbar">${brand}${icon('plus')}</div>
${live?`<div class="glass connection"><span class="vpn">●　${t('Защищено','Connected')} · TUN</span>
${power()}<strong class="timer">00:42:17</strong><small>${t('ВРЕМЯ СЕССИИ','SESSION TIME')}</small>
${server(0)}<div class="meter"><div>↓ 31,8 <small>Mbps</small></div><div>↑ 4,2 <small>Mbps</small></div></div></div>
<div class="glass sub"><b>${t('Моя подписка','Subscription')}</b> <span>12 h　⟳</span><p>${t('Осталось 18 дней','18 days left')}　　　　 59,8 GB</p><div class="bar"></div></div>`:
story.map(([title],i)=>`<div class="pane ${i?'':'visible'}"><h3>${[t('Подписки','Subscriptions'),t('Серверы','Servers'),t('Маршруты','Routes'),'NEIX Connect'][i]}</h3>
${[
`<div class="glass scan">${icon('plus')}${t('Добавить подписку','Add subscription')}</div><div class="glass rows"><b>${t('Из буфера обмена','Paste link')}</b><b>${t('Сканировать QR-код','Scan QR code')}</b></div>`,
`<div class="glass rows"><b>${t('Автовыбор','Auto select')}${icon('check')}</b>${[0,1,2].map(server).join('')}</div>`,
`<div class="glass rows"><b>${t('Всё через VPN','All via VPN')}</b><b>${t('Раздельное','Split tunneling')}${icon('check')}</b></div><div class="glass rows"><b>Telegram <em>VPN</em></b><b>${t('Игры','Games')} <em>${t('Напрямую','Direct')}</em></b></div>`,
`<div class="glass rows"><b>${t('Моя подписка','My subscription')}</b><div class="bar"></div><p>${t('До продления 3 дня','Renewal in 3 days')}</p><div class="cab">${t('Личный кабинет','My account')}</div></div><div class="glass rows"><b>${t('Устройство привязано','Device linked')}${icon('check')}</b></div>`
][i]}</div>`).join('')}
<div class="dock">${['home','server','route','sliders'].map(icon).join('')}</div>
</div></div>`}
const palette=['#7cf0c5','#aebaff','#ff79ae','#ffb845','#e8e4de','#76d4ff']
const options=(name,labels)=>`<div class="choices" data-prop="${name}">${labels.map((v,i)=>`<button aria-pressed="${!i}">${v}</button>`).join('')}</div>`
const hero={
silk:`<div class="scene device">${phone(true)}</div><div class="intro">
<div class="release"><i></i> ${t('Бесплатный VPN-клиент','Free VPN client')}</div>
<h1>${t('Твой клиент<br><em>на каждый день.</em>','Your everyday<br><em>VPN client.</em>')}</h1>
<p>${t('Подключай подписки, управляй маршрутами и пользуйся интернетом так, как удобно тебе.','Add your subscriptions, manage your routes and browse the way you like.')}</p>${primary}</div>`,
chrome:`<div class="sculpt"><div class="shadow"></div><canvas id="metal" aria-hidden="true"></canvas></div>
<div class="intro"><h1>${t('Ваш VPN. <em>Ваши правила.</em>','Your VPN. <em>Your rules.</em>')}</h1>
<p>${t('Один бесплатный клиент для всех ваших VPN-подписок.','One free client for all your VPN subscriptions.')}</p>${primary}</div>`,
orbit:`<div class="intro"><div class="release"><i></i> NEIX　/　VPN CLIENT</div>
<h1>${t('Выберите<br>свой маршрут<span>.</span>','Choose<br>your route<span>.</span>')}</h1>
<p>${t('Подключите подписку и решайте, какие приложения работают через VPN. Бесплатно на четырёх платформах.','Add your subscription and decide which apps use the VPN. Free on four platforms.')}</p>${primary}</div>
<div class="route-control"><span>${t('ДЕМО МАРШРУТА','ROUTE DEMO')}</span><div>${cities.map((city,i)=>`<button aria-pressed="${!i}">${city}</button>`).join('')}</div></div>`
}
const style=`<section class="studio section" id="style">
<div class="copy"><div class="kicker">${look}</div><h2>${t('Как вам<br>нравится.','Make it<br>yours.')}</h2>
<p>${t('Смените акцент, форму кнопки и стиль. Нажмите на кнопку питания, чтобы увидеть анимацию.','Pick a color, shape and style. Press the power button to preview the animation.')}</p>
<div class="palette">${palette.map((c,i)=>`<button aria-label="${t(['Мята','Лаванда','Малина','Янтарь','Жемчуг','Небо'][i],['Mint','Lavender','Berry','Amber','Pearl','Sky'][i])}" aria-pressed="${!i}" style="--swatch:${c}"></button>`).join('')}</div>
${options('style',[t('Стекло','Glass'),'Material'])}${options('shape',[t('Круг','Circle'),t('Квадрат','Square'),t('Лист','Leaf')])}
${options('light',[t('Тёмная','Dark'),t('Светлая','Light')])}</div>
<div class="stage"><div class="rings"></div>${phone(true)}</div></section>`
const split=`<section class="section split" id="split">
<div class="copy"><div class="kicker">${t('Демонстрация','Interactive demo')}　/　Split tunneling</div><h2>${t('Два пути<br>в сеть','Two ways<br>online')}</h2>
<p>${t('Переключайте приложения в демо. Выбранные пойдут через VPN, остальные подключатся напрямую.','Toggle apps in this demo. Selected apps use the VPN. The rest connect directly.')}</p></div>
<div class="diagram">${[t('Браузер','Browser'),t('Мессенджер','Chat'),t('Игры','Games')].map((v,i)=>`<button aria-pressed="${i!==2}">${icon(['globe','spark','plus'][i])} ${v}<i></i><b></b><small>${i===2?t('Напрямую','Direct'):'VPN'}</small></button>`).join('')}</div>
</section>`
const extra=theme==='orbit'?split:`<section class="desktop" id="desktop"><div class="kicker">NEIX　/　Desktop</div>
<h2>${theme==='chrome'?t('Стекло или Material?','Glass or Material?'):t('На большом экране','On the big screen')}</h2>
${theme==='chrome'?`<p>${t('Сдвиньте границу, чтобы сравнить два стиля.','Drag to compare the two styles.')}</p>`:options('desktop',[t('Стекло','Glass'),'Material'])}
<div class="monitor"><img loading="lazy" decoding="async" width="1280" height="800" ${showcase?"data-image":"src"}="${showcase?'assets/app/'+t('ru','en')+'-desktop-material.jpg':'assets/desktop-material.png'}" alt="NEIX · Material"><img loading="lazy" decoding="async" width="1280" height="800" ${showcase?"data-image":"src"}="${showcase?'assets/app/'+t('ru','en')+'-desktop-glass.jpg':'assets/desktop-home.png'}" alt="NEIX · Glass">
${theme==='chrome'?`<div class="divider">↔</div><input type="range" min="0" max="100" value="50" aria-label="${t('Сравнить стили','Compare styles')}">`:''}</div></section>`
const providers=`<section class="provider-section" id="providers">
<div class="copy"><div class="kicker">NEIX Premium</div>
<h2>${t('Провайдерам','For providers')}</h2>
<p>${t('Добавьте NEIX в список клиентов на странице подписки. Для обычного импорта Premium не требуется.','Add NEIX to the list of apps on your subscription page. Basic imports are free.')}</p>
<div class="actions"><a class="cta" href="${manual}">${help} ${icon('right')}</a>${login}</div></div>
<div class="paths">
<a href="${manual}#remnawave"><strong>Remnawave</strong><span>${t('Правило ответа SRR и формат подписки','Response rule and subscription format')}</span>${icon('right')}</a>
<a href="${manual}#3x-ui"><strong>3x-ui</strong><span>${t('Сервер подписок, путь и Sub ID','Subscription server, path and Sub ID')}</span>${icon('right')}</a>
<a href="${manual}#premium"><strong>Premium · Connect</strong><span>${t('Домен, оформление и вход в кабинет','Domain, branding and account sign-in')}</span>${icon('right')}</a>
</div></section>`
const tour=`<section id="features" class="tour section">
<div class="stage">${phone(false)}</div>
<div class="copy"><div class="kicker">${features}</div><h2>${t('Внутри NEIX','Inside NEIX')}</h2>
<div class="steps">${story.map(([title,desc],i)=>`<button aria-expanded="${!i}"><strong>0${i+1}</strong>${title}${icon('plus')}<span>${desc}</span></button>`).join('')}</div></div></section>`
$('#app').innerHTML=`<header><div class="shell"><a href="#top">${brand}</a><nav>${nav}</nav><div class="tools">${showcase?login:''}<a class="lang" href="${showcase?(en?'index.html':'en.html')+'#top':('?lang='+(en?'ru':'en'))}">${icon('globe')} ${t('EN','RU')}</a><a href="#download" class="get">${dl} ${icon('down')}</a><button class="menu" aria-label="${t('Меню','Menu')}" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main><section class="hero" id="top"><canvas id="art" aria-hidden="true"></canvas><div class="shell">${hero[theme]}
<div class="edge"><a href="${theme==='chrome'?'#style':theme==='orbit'?'#split':'#features'}">${icon('arrow')} ${t('Листайте вниз','Scroll down')}</a><button class="motion"></button></div></div></section>
<div class="shell">${showcase?tour+style+split+extra:theme==='chrome'?style+extra+tour:theme==='orbit'?extra+tour+style:tour+style+extra}
<section id="download"><div class="kicker">NEIX　/　v${version}</div>
<h2>${t('Скачать NEIX','Download NEIX')}</h2>
<p>${t('Для подключения нужна подписка вашего провайдера.','You’ll need a subscription from your provider.')}</p>
<div class="downloads">${packages.map(([sys,info,files],i)=>`<div class="os ${i===os?'current':''}">${icon(sys)}<h3>${sys}</h3><span>${info}</span><div>${files.map(([label,f])=>`<a href="${url(f)}">${label} ${icon('down')}</a>`).join('')}${i===1?'<button class="qr">QR</button>':''}</div></div>`).join('')}</div>
<details><summary>${t('Как начать пользоваться NEIX?','How do I get started?')}</summary><p>${t('Установите приложение, нажмите «+» и добавьте ссылку или QR-код от вашего VPN-провайдера. Выберите сервер и нажмите кнопку подключения.','Install NEIX, tap + and add a link or QR code from your VPN provider. Select a server and press the power button.')}</p></details>
<details><summary>${t('Как получить обновление?','How do I update?')}</summary><p>${t('NEIX проверяет подписанные обновления. Установщики также доступны на','NEIX checks for signed updates. Installers are also available on')} <a href="${repo}/releases/latest">GitHub Releases ↗</a></p></details>
</section>${showcase?providers:''}</div></main>
<footer class="shell"><a href="#top">${brand}</a>${showcase?`<a href="${manual}">${help}</a>${login}`:''}<a href="${repo}/blob/main/docs/privacy.md">${t('Приватность','Privacy')}</a><a href="${showcase?'#updates':repo+'/releases'}">${t('История версий','Releases')}</a><a href="${repo}">GitHub ↗</a></footer>
<dialog><button aria-label="${t('Закрыть','Close')}">${icon('close')}</button><h3>NEIX · Android</h3><img src="assets/apk.svg" alt="QR Android APK"><a href="${url(packages[1][2][0][1])}">${dl} .apk</a></dialog>`

all('.pane').forEach(el=>el.setAttribute('aria-hidden','true'))
const menu=$('.menu'),header=$('header')
function toggleMenu(show){
 header.classList.toggle('open',show)
 menu.setAttribute('aria-expanded',show)
 menu.innerHTML=icon(show?'close':'menu')
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'))
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
$('.qr').onclick=()=>$('dialog').showModal()
$('dialog button').onclick=()=>$('dialog').close()
function group(sel,fn){
 const buttons=all(sel)
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(el=>el.setAttribute('aria-pressed',el===b))
  fn(i)
 })
}
all('.diagram button').forEach(el=>el.onclick=()=>{
 const vpn=el.getAttribute('aria-pressed')!=='true'
 el.setAttribute('aria-pressed',vpn)
 el.querySelector('small').textContent=vpn?'VPN':t('Напрямую','Direct')
 if(showcase)el.dispatchEvent(new Event('reroute',{bubbles:true}))
})
if($('.monitor input'))$('.monitor input').oninput=e=>$('.monitor').style.setProperty('--pos',e.target.value+'%')
let route=0
group('.palette button',i=>{
 $('.studio').style.setProperty('--tone',palette[i])
})
all('.choices').forEach(el=>{
 const key=el.dataset.prop
 group(`[data-prop="${key}"] button`,i=>{
  if(key==='desktop')$('.desktop').dataset.mode=i
  else $('.studio').dataset[key]=i
 })
})
group('.route-control button',i=>{route=i;redraw=true})
all('.power').forEach(b=>b.onclick=()=>{
 const screen=b.closest('.screen')
 const off=screen.classList.toggle('off')
 b.setAttribute('aria-pressed',!off)
 screen.querySelector('.vpn').textContent=off?t('Отключено','Offline'):t('●　Защищено · TUN','●　Connected · TUN')
 screen.querySelector('.timer').textContent=off?'00:00:00':'00:00:01'
 screen.querySelector('.meter').style.visibility=off?'hidden':'visible'
})
function step(n){
 all('.steps button').forEach((el,i)=>el.setAttribute('aria-expanded',i===n))
 all('.pane').forEach((el,i)=>el.classList.toggle('visible',i===n))
}
all('.steps button').forEach((el,i)=>el.onclick=()=>{
 const opened=el.getAttribute('aria-expanded')==='true'
 step(opened?-1:i)
 if(opened)all('.pane')[i].classList.add('visible')
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches
const motion=$('.motion')
function setMotion(value){
 paused=value
 document.documentElement.classList.toggle('paused',paused)
 const label=paused?t('Включить анимацию','Play animation'):t('Остановить анимацию','Pause animation')
 motion.setAttribute('aria-label',label)
 motion.title=label
 motion.innerHTML=icon(paused?'play':'pause')
 redraw=true
}
let redraw=true
setMotion(paused)
motion.onclick=()=>setMotion(!paused)
reduce.addEventListener('change',()=>setMotion(reduce.matches))
const heroEl=$('.hero'),art=$('#art'),device=$('.device')
let w,h,dpr,px=0,py=0,x=0,y=0,time=0,last=0,active=true
const draw=makeScene(art)
const launch=document.body.hasAttribute('data-launch')?createLaunch(heroEl,device):null
function resize(){
 w=heroEl.clientWidth;h=heroEl.clientHeight
 dpr=Math.min(devicePixelRatio,w<700?2:1.5)
 art.width=Math.round(w*dpr);art.height=Math.round(h*dpr)
 redraw=true
}
resize()
new ResizeObserver(resize).observe(heroEl)
new IntersectionObserver(([entry])=>{active=entry.isIntersecting}).observe(heroEl)
heroEl.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 px=e.clientX/w-.5;py=e.clientY/h-.5
})
heroEl.onpointerleave=()=>{px=py=0}
let prevScroll=-1
function frame(now){
 requestAnimationFrame(frame)
 if(!active||document.hidden||(!redraw&&(paused||now-last<1000/65)))return
 const dt=Math.min(.06,(now-last)/1000)
 last=now
 if(!paused)time+=dt
 x+=(px-x)*.08;y+=(py-y)*.08
 const shift=paused?0:Math.max(0,Math.min(scrollY/h,1))
 if(launch?.playing && launch.frame({w,h,dpr,time,paused,shift,x,y,resize:redraw},draw)){
  redraw=false
  return
 }
 if(device)device.style.transform=`perspective(1400px) translate3d(0,${Math.sin(time*1.35)*8+shift*84}px,0) rotateZ(${9-shift*13+x*5}deg) rotateY(${-17+x*24+shift*20}deg) rotateX(${6-y*14}deg)`
 draw({w,h,dpr,time,x,y,shift,route,paused,dt,resize:redraw})
 redraw=false
}
requestAnimationFrame(frame)
const reveals=new IntersectionObserver(items=>items.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');reveals.unobserve(e.target)}
}),{threshold:.1})
all('.section,#download,.desktop').forEach(s=>reveals.observe(s))
window.addEventListener('scroll',()=>{
 if(paused)return
 const monitor=$('.monitor')
 if(monitor){
  const box=monitor.getBoundingClientRect()
  const fraction=Math.max(0,Math.min(1,(box.top-innerHeight*.28)/innerHeight))
  monitor.style.transform=`perspective(1250px) rotateX(${fraction*27}deg) scale(${1-fraction*.13})`
 }
 const b=$('.tour').getBoundingClientRect()
 const p=(innerHeight*.2-b.top)/b.height
 if(p>0&&p<1&&innerWidth>800&&!$('.tour').dataset.interacted){
  const n=Math.max(0,Math.min(3,Math.floor(p*4)))
  if(n!==prevScroll){prevScroll=n;step(n)}
 }
},{passive:true})
