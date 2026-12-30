'use strict'
// Extra sections for the public launch concept only.
;(()=>{
 const el=(parent,where,s)=>parent.insertAdjacentHTML(where,s)
 const desktopImages=new IntersectionObserver(rows=>{
  for(const entry of rows)if(entry.isIntersecting){
   entry.target.src=entry.target.dataset.image
   desktopImages.unobserve(entry.target)
  }
 },{rootMargin:'500px'})
 all('.monitor img[data-image]').forEach(img=>desktopImages.observe(img))
 const split=$('#split')
 el(split,'afterend',`<section class="world chapter" id="world">
  <div class="planet"><canvas aria-hidden="true"></canvas></div>
  <div><div class="kicker">${t('Маршруты · демо','Routes · demo')}</div>
  <h2>${t('Куда пойдёт<br>трафик?','Where does<br>traffic go?')}</h2>
  <p>${t('Выберите точку выхода на глобусе. В приложении список стран зависит от вашей подписки.','Choose an exit location on the globe. In the app, available countries depend on your subscription.')}</p>
  <div class="presets">${cities.map((city,i)=>`<button aria-pressed="${!i}">${city}</button>`).join('')}</div>
  <output></output></div></section>
  <section class="chapter dpi" id="dpi">
  <div><div class="kicker">NEIX DPI</div><h2>${t('Локально<br>или через VPN','Local mode<br>or VPN')}</h2>
  <p>${t('Переключите режим и проследите за путём запроса. Это демонстрация без сетевых проверок.','Switch modes to see how a request travels. This demo makes no network checks.')}</p>
  <div class="presets"><button aria-pressed="true">NEIX DPI</button><button aria-pressed="false">VPN</button></div></div>
  <div class="trace"><div class="trace-line"><span>${icon('home')}${t('Устройство','Device')}</span><i></i><span>${icon('spark')}<b>NEIX DPI</b></span><i></i><span>${icon('globe')}${t('Сайт','Site')}</span></div>
  <output></output></div></section>`)
 let target=0,active=false,loop=0,prev=0,clock=0,dirty=true
 const planet=$('.planet canvas'),paint=drawOrbit(planet,true)
 function orbit(now){
  loop=0
  if(!active||document.hidden)return
  if(dirty||(!paused&&now-prev>=32)){
   const size=planet.clientWidth,ratio=Math.min(1.6,devicePixelRatio)
   if(planet.width!==Math.round(size*ratio))planet.width=planet.height=Math.round(size*ratio)
   const dt=Math.min(.09,(now-prev)/1000)
   if(!paused)clock+=dt
   paint({w:size,h:size,dpr:ratio,time:clock,x:0,y:0,shift:0,route:target,dt,paused})
   dirty=false;prev=now
  }
  if(!paused)loop=requestAnimationFrame(orbit)
 }
 function refresh(){dirty=true;if(!loop)loop=requestAnimationFrame(orbit)}
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)refresh()}).observe(planet)
 new ResizeObserver(refresh).observe(planet)
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',refresh)
 function choose(i){
  target=i
  $('.world output').textContent=t('Устройство → ','Device → ')+cities[i]+t(' → Сайт',' → Site')
  refresh()
 }
 group('.world button',choose);choose(0)
 function trace(i){
  $('.trace').classList.toggle('tunnel',!!i)
  $('.trace b').textContent=i?cities[target]:'NEIX DPI'
  $('.trace output').textContent=i?t('Устройство подключается к серверу провайдера. Сайт видит адрес выхода VPN.','Your device connects through the provider. The site sees the VPN exit address.'):t('Обработка идёт на устройстве без подписки и удалённого VPN-сервера. Внешний IP не меняется. Результат зависит от сети.','Traffic is processed on your device without a subscription or remote VPN server. Your public IP stays the same. Results depend on the network.')
 }
 group('.dpi button',trace);trace(0)
 $('.world .presets').addEventListener('click',()=>{if($('.trace').classList.contains('tunnel'))trace(1)})

 const providers=$('#providers')
 const compare=[
  [t('Импорт и обновление подписок','Import and refresh subscriptions'),true],
  [t('Правила маршрутизации','Routing rules'),true],
  [t('Ссылка на кабинет в подписке','Portal link in subscription'),true],
  [t('Оформление провайдера','Provider branding'),false],
  [t('Рассылки по устройствам','Device campaigns'),false],
  [t('Привязка через NEIX Connect','NEIX Connect linking'),false],
 ]
 el(providers,'afterend',`<section class="chapter configurator" id="premium-preview">
 <div><div class="kicker">Premium · ${t('Конструктор','Studio')}</div><h2>${t('Ваш стиль<br>в NEIX','Your style<br>in NEIX')}</h2>
 <p>${t('Соберите пример карточки подписки. Изменения видны только на этой странице.','Create a sample subscription card. Your changes stay on this page.')}</p>
 <label>${t('Имя сервиса','Service name')}<input maxlength="36" placeholder="${t('Ваш сервис','Your service')}" autocomplete="off"></label>
 <div class="tones">${palette.map((v,i)=>`<button aria-label="${t(['Мята','Лаванда','Малина','Янтарь','Жемчуг','Лёд'][i],['Mint','Lavender','Berry','Amber','Pearl','Ice'][i])}" style="--paint:${v}" aria-pressed="${!i}"></button>`).join('')}</div>
 <div class="presets shapes">${[t('Прямая','Square'),t('Мягкая','Soft'),t('Капсула','Pill'),t('Лист','Leaf')].map((v,i)=>`<button aria-pressed="${i===2}">${v}</button>`).join('')}</div>
 <label class="inline"><input type="checkbox" checked> ${t('Кнопка кабинета','Account button')}</label>
 <button class="reset">${t('Сбросить','Reset')}</button></div>
 <div class="sample-stage"><div class="sample">
 <div><strong></strong><span>Premium</span></div><div>${t('Осталось 18 дней','18 days left')}<b>60 / 200 GB</b></div><div class="bar"></div>
 <button class="open-preview">${t('Личный кабинет','My account')}</button>
 <div class="server"><b class="flag"></b>${cities[0]}<small>38 ms</small></div>
 <div class="server"><b class="flag f1"></b>${cities[1]}<small>87 ms</small></div></div></div>
 </section>
 <section class="wide" id="plans"><div class="kicker">${t('Для провайдеров','For providers')}</div>
 <h2>${t('Что даёт Premium','What Premium adds')}</h2>
 <table><thead><tr><th>${features}</th><th>${t('Базовые','Basic')}</th><th>Premium</th></tr></thead>
 <tbody>${compare.map(([feature,included])=>`<tr><th scope="row">${feature}</th><td>${included?t('Да','Yes'):'—'}</td><td>${t('Да','Yes')}</td></tr>`).join('')}</tbody></table>
 <p>${t('Доступ зависит от тарифа. Для Connect нужна интеграция кабинета.','Features depend on your plan. Connect requires a portal integration.')}</p>
 <div class="actions"><a href="${manual}#button" class="second">${t('Создать кнопку импорта','Build an import button')} ${icon('right')}</a>${login}</div></section>`)
 const editor=$('.configurator'),card=$('.sample'),input=$('.configurator input'),check=$('.inline input')
 const update=()=>{
  const text=input.value.trim()
  card.querySelector('strong').textContent=text||input.placeholder
  $('.open-preview').hidden=!check.checked
 }
 input.oninput=check.onchange=update
 group('.tones button',i=>editor.style.setProperty('--tone',palette[i]))
 group('.shapes button',i=>$('.open-preview').style.borderRadius=['3px','14px','40px','28px 4px'][i])
 $('.open-preview').onclick=()=>$('.sample-button').click()
 $('.reset').onclick=()=>{input.value='';check.checked=true;$('.tones button').click();$('.shapes button:nth-child(3)').click();update()}
 update()

 const more=[
 [t('Где взять подписку?','Where can I get a subscription?'),t('За подключение к серверам отвечает ваш провайдер. Возьмите ссылку в его кабинете или боте и не передавайте её другим людям.','Your provider runs the servers. Get a link from their portal or bot and keep it private.')],
 [t('Как установить на телефон и компьютер?','How do I install on mobile and desktop?'),t('На Android скачайте универсальный APK. На Windows запустите установщик, на macOS откройте DMG для своего процессора, на Linux выберите пакет своего дистрибутива.','On Android get the universal APK. On Windows run the installer. On macOS choose a DMG for your chip. On Linux use a package for your distribution.')],
 [t('Что делать, если подключение не удалось?','What if the connection fails?'),t('Проверьте интернет и срок подписки. Обновите список серверов и попробуйте другой сервер. Если это не помогло, обратитесь в поддержку провайдера.','Check your Internet connection and subscription expiry. Refresh your servers and try a different one. If it persists, contact provider support.')],
 [t('Нужна ли подписка для NEIX DPI?','Does NEIX DPI require a subscription?'),t('Нет. Локальный режим не меняет ваш внешний IP и работает не во всех сетях.','No. Local mode keeps your public IP and may not work on every network.')]
 ]
 el($('#download details'),'beforebegin',`<h3 id="faq">${t('Частые вопросы','Frequently asked questions')}</h3>`)
 for(const [q,a] of more)el($('#download'),'beforeend',`<details><summary>${q}</summary><p>${a}</p></details>`)
 el($('#download'),'beforebegin',`<section class="wide" id="privacy"><div class="kicker">${t('Приватность','Privacy')}</div>
 <h2>${t('Где остаются данные','Where your data goes')}</h2>
 <div class="facts">${[
  [t('На устройстве','On device'),t('Настройки, ключи и история подключений хранятся на устройстве в зашифрованном виде.','Your settings, keys and connection history are stored encrypted on your device.')],
  [t('У провайдера','Your provider'),t('При обновлении подписки сервер получает ссылку, идентификатор устройства (HWID) и сведения о системе.','On refresh, the subscription server receives your link, hardware identifier (HWID) and system information.')],
  [t('В NEIX','NEIX services'),t('Для проверки Premium клиент передаёт домен подписки и данные устройства. При автообновлении NEIX проверяет подпись пакета.','For Premium checks the app sends the subscription domain and device data. NEIX verifies signatures on automatic updates.')]
 ].map(([label,desc])=>`<div><h3>${label}</h3><p>${desc}</p></div>`).join('')}</div>
 <a class="second" href="${repo}/blob/main/docs/privacy.md">${t('Политика конфиденциальности','Privacy policy')} ↗</a></section>`)
 el($('#plans'),'afterend',`<section class="wide" id="updates"><div class="kicker">GitHub Releases</div>
 <h2>${t('История версий','Release history')}</h2><div class="entries"></div>
 <a class="second" href="${repo}/releases">${t('Все версии','All releases')} ↗</a></section>`)
 const english={'v0.9.4':'Server selection, VPN recovery, diagnostics, Premium and Connect','v0.9.3':'Server checks, VPN routing and interface improvements','v0.9.2':'Fixes and NEIX Connect pilot','v0.9.1':'Account portal, notifications and fixes'}
 for(const row of window.NEIX_RELEASE.notes){
  const entry=document.createElement('a')
  entry.href=repo+'/releases/tag/'+row.tag
  const badge=document.createElement('strong'),desc=document.createElement('span')
  badge.textContent=row.tag
  desc.textContent=en?english[row.tag]||'Release notes on GitHub':row.summary||'Описание на GitHub'
  entry.append(badge,desc,iconNode())
  $('.entries').append(entry)
 }
 function iconNode(){const a=document.createElement('i');a.innerHTML=icon('right');return a}
 const links=[['world',t('Глобус','Globe')],['dpi','NEIX DPI'],['privacy',t('Приватность','Privacy')],['faq','FAQ'],['premium-preview',t('Конструктор','Studio')],['plans','Premium'],['updates',t('Версии','Releases')]]
 el($('#features'),'beforebegin',`<div class="jump">${links.map(([key,title])=>`<a href="#${key}">${title}</a>`).join('')}</div>`)
 if(location.hash){
  const anchor=document.getElementById(location.hash.slice(1))
  if(anchor)document.fonts.ready.then(()=>anchor.scrollIntoView({behavior:'instant'}))
 }
})()
