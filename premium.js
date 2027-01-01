;(()=>{
const {t,items,pick,animate,floating,routes,journey}=window.neixDemo
const $=q=>document.querySelector(q)
const doc='../docs/'+t('index.html','en.html')
const login='https://premium.neix.cc/'
const tones=['#7cf0c5','#aebaff','#ff9fc6','#ffc576','#d2f98e','#82d6ff']
const brands=['Aurora','Violet','Bloom']
const power=`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M24 5v17M15 10a17 17 0 1 0 18 0"/></svg>`
const logo=`<svg viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M4 35 21 5l18 30-17-10Z" fill="currentColor"/><path d="m14 36 8-5 8 5-8 3Z" fill="currentColor" opacity=".62"/></svg>`
const field=(label,inside)=>`<label class="p-field"><span>${label}</span>${inside}</label>`
const select=(key,values)=>`<select id="${key}">${values.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>`
const toggle=(id,name,on=true)=>`<label class="lab-toggle">${name}<input id="${id}" type="checkbox" ${on?'checked':''}></label>`
const phone=`<div class="p-device">
 <div class="p-screen"><div class="season" aria-hidden="true"></div>
 <div class="p-cap"><img src="../assets/brand.svg" alt="NEIX"><button class="p-plus" aria-label="${t('Добавить демоподписку','Add demo subscription')}">+</button></div>
 <div class="p-core"><div class="mascot" aria-hidden="true"></div><button class="p-power" aria-label="VPN" aria-pressed="true">${power}</button></div>
 <div class="p-place">${t('Нидерланды','Netherlands')}</div>
 <div class="p-status"><i></i><span>${t('Защищено','Connected')}</span>　·　00:00:18</div>
 <button class="p-server p-tile"><i class="flag"></i><span><small>${t('Сервер','Server')}</small><b>${t('Амстердам','Amsterdam')}</b></span><strong><i>▂▅▇</i> <span>38 ms</span></strong> ›</button>
 <div class="p-sub p-tile">
 <div><i class="brand-logo">${logo}</i><b>Aurora</b><em>Premium</em><span>↻　···</span></div>
 <div class="p-meter"><span>${t('Осталось 18 дней','18 days left')}</span>60 / 200 GB</div>
 <div class="p-track"></div>
 <div class="p-banner" hidden></div>
 <button class="p-cab">${t('Личный кабинет','My account')}</button></div>
 <div class="p-dock p-tile">${[t('Главная','Home'),t('Серверы','Servers'),t('Маршруты','Routes'),t('Настройки','Settings')].map((x,i)=>`<button aria-pressed="${!i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="${['M3 11 12 3l9 8v10h-6v-8H9v8H3Z','M3 4H21V10H3ZM3 14H21V20H3ZM6 7H9M6 17H9','M4 4v7q0 3 4 3h8m-4-4 4 4-4 4M20 3v18','M3 7h18M3 17h18M8 4v6M16 14v6'][i]}"/></svg>${x}</button>`).join('')}</div>
 <div class="p-message" role="status" hidden></div></div></div>`
const mesh=`<svg class="p-orbit" viewBox="0 0 960 960" fill="none" aria-hidden="true"><defs><linearGradient id="tint"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
${Array.from({length:36},(_,i)=>`<ellipse cx="480" cy="480" rx="${310+i*5}" ry="${135+i*4}" transform="rotate(${-68+i*2.15} 480 480)" stroke="url(#tint)" stroke-width="1" opacity="${.16+i*.009}"/>`).join('')}</svg>`
$('main').innerHTML=`<div class="p-intro">
 <div class="p-talk">
 <section id="top" class="p-hero"><div class="kicker"><i></i> NEIX Premium</div>
 <h1>${t('Ваш сервис.<br><em>Внутри NEIX.</em>','Your service.<br><em>Inside NEIX.</em>')}</h1>
 <p>${t('Настройте клиент под свой бренд. Дайте абонентам удобный вход в кабинет, подберите маршруты и напомните о продлении.','Brand the client, bring your portal closer, configure routes and remind subscribers when it’s time to renew.')}</p>
 <div class="actions"><a class="pill-cta filled" href="#studio">${t('Собрать тему','Design a theme')} ↓</a><a href="#panel">${t('Попробовать панель','Explore the panel')} →</a></div>
 <div class="p-examples"><span>${t('Пример темы','Sample theme')}</span>${brands.map((name,i)=>`<button style="--sw:${tones[i]}" aria-pressed="${!i}" aria-label="${name}"><i></i></button>`).join('')}</div></section>
 <section id="studio" class="p-studio"><div class="kicker">01　/　Studio</div>
 <h2>${t('Примерьте свой стиль','Try your own style')}</h2>
 <p>${t('Настройки меняют демо. Нажмите кнопку питания в телефоне, чтобы увидеть анимацию.','Changes stay in the demo. Press the power button on the phone to see the animation.')}</p>
 <div class="editor-box"><div class="p-fields">
 ${field(t('Имя сервиса','Service name'),'<input id="p-name" maxlength="36" value="Aurora" autocomplete="off">')}
 ${field(t('Логотип · до 1 МБ','Logo · up to 1 MB'),`<span class="file-pick">${t('Выбрать файл','Choose file')} ↑<input id="p-logo" type="file" accept="image/png,image/webp,image/jpeg,image/svg+xml"></span>`)}
 </div><small class="upload-info" role="status">${t('PNG, WebP, JPG или SVG. Файл остаётся в браузере.','PNG, WebP, JPG or SVG. Files stay in this browser.')}</small>
 <div class="color-picks">${tones.map((tone,i)=>`<button style="--sw:${tone}" aria-label="${t(['Мята','Лаванда','Роза','Янтарь','Лайм','Небо'][i],['Mint','Lavender','Rose','Amber','Lime','Sky'][i])}" aria-pressed="${!i}"><i></i></button>`).join('')}<label><input id="p-tone" type="color" value="${tones[0]}" aria-label="${t('Свой цвет','Custom color')}"></label></div>
 <div class="p-fields">
 ${field(t('Форма кнопки','Power shape'),select('p-shape',t(['Круг','Квадрат','Лист','Капсула'],['Circle','Square','Leaf','Pill'])))}
 ${field(t('Знак на кнопке','Power symbol'),select('p-symbol',t(['Питание','Лого внутри','Только лого','Лого с контуром'],['Power','Logo inside','Logo only','Outlined logo'])))}
 ${field(t('Анимация','Animation'),select('p-motion',t(['Волна','Пульс','Поворот','Без движения'],['Wave','Pulse','Spin','None'])))}
 ${field(t('Персонаж','Mascot'),select('p-pet',t(['Нет','Кот','Лиса','Кролик'],['None','Cat','Fox','Bunny'])))}
 ${field(t('Эффект','Effect'),select('p-season',t(['Нет','Снег','Гирлянда','Новый год','Конфетти'],['None','Snow','String lights','New Year','Confetti'])))}
 ${field(t('Пинг','Ping'),select('p-ping',t(['Шкала и мс','Шкала','Цифры','Точка'],['Bars and ms','Bars','Numbers','Dot'])))}
 ${field(t('Скругление окон','Corner radius'),'<input type="range" min="0" max="36" value="24" id="p-corner">')}
 ${field(t('Свечение','Glow'),'<input type="range" min="0" max="65" value="30" id="p-glow">')}
 </div>${field(t('Баннер','Banner'),`<input id="p-text" maxlength="65" placeholder="${t('Новости сервиса','Service news')}">`)}
 <div class="p-flags">${toggle('p-account',t('Кабинет','Account'))}${toggle('p-border',t('Рамка логотипа','Logo border'),false)}${toggle('p-emoji',t('Анимированные эмодзи','Animated emoji'))}</div>
 <div class="actions"><button id="p-apply" class="pill-cta filled">${t('Применить тему','Apply theme')}</button><button id="p-reset">${t('Сбросить','Reset')}</button></div>
 <small id="p-result" role="status"></small></div></section></div>
 <div class="p-showcase"><div class="p-art">${mesh}<div class="halo"></div></div>${phone}<div class="stage-caption">${t('Интерактивный макет','Interactive preview')}　/　Android</div></div>
 </div>
 <section id="panel" class="p-section"><div class="kicker">02　/　NEIX Premium</div><h2>${t('Панель провайдера','Provider dashboard')}</h2>
 <p>${t('Выберите раздел и измените пример. Данные вымышлены, действия остаются на этой странице.','Open any section to try it. This example uses fictional data and never changes your account.')}</p>
 <div class="panel-window"><div class="panel-top"><img alt="NEIX" src="../assets/brand.svg">Premium<span>${t('Демонстрация','Demo')} · Aurora</span></div>
 <div class="panel-tabs"></div><div class="panel-content"></div></div></section>
 <section id="connect" class="p-section double"><div><div class="kicker">03　/　NEIX Connect</div><h2>${t('От напоминания до продления','From reminder to renewal')}</h2>
 <p>${t('Абонент открывает ваш кабинет и входит привычным способом. Для быстрого повторного входа на главном устройстве подключите Connect.','Open your existing portal with your regular sign-in methods. Add Connect for returning users on their primary device.')}</p>
 <div class="actions"><button class="pill-cta filled test-account">${t('Пройти путь абонента','Try the subscriber flow')}</button><a href="${doc}#premium">${t('Как подключить','Connect setup')} →</a></div></div>
 <div class="flow-list">${[t('Подписка и кабинет','Subscription and portal'),t('Вход и привязка устройства','Sign-in and device linking'),t('Уведомление от сервиса','Service notification'),t('Продление в кабинете','Renewal in the portal')].map((name,i)=>`<div><span>0${i+1}</span>${name}</div>`).join('')}</div></section>
 <section id="pricing" class="p-section double"><div><div class="kicker">04　/　${t('Калькулятор','Calculator')}</div><h2>${t('Сколько устройств активно?','How many active devices?')}</h2><p>${t('Измените количество устройств и посмотрите расчёт за месяц. Для одного провайдера повторные обращения с одного устройства учитываются один раз.','Adjust the device count to estimate a month. Repeat activity from the same device counts once per provider.')}</p><a class="lab-link" href="${login}billing">${t('Тарифы в кабинете','View plans in Premium')} ↗</a></div>
 <div class="editor-box"><div class="price-type kicker">${t('Тарифы Premium','Premium plans')}</div>
 <div class="price-inputs" hidden>
 <div class="price-plan" hidden>${field(t('Тариф','Plan'),'<select></select>')}</div>
 ${field(t('Активные устройства','Active devices'),'<input type="number" value="500" required min="1" max="1000000">')}
 <input aria-label="${t('Устройства','Devices')}" type="range" min="1" max="10000" value="500">
 <div class="price-sample" hidden>${field(t('Условная ставка за устройство, ₽','Sample rate per device, ₽'),'<input id="sample-rate" type="number" min="0" max="9999" step="0.0001" value="1" required>')}</div>
 <output aria-live="polite"></output><div class="price-detail"></div></div>
 <small role="status"></small><button class="price-retry lab-link" hidden>${t('Обновить тарифы','Reload plans')} ↻</button></div></section>
 <section id="start" class="p-section double"><div><div class="kicker">05　/　${t('Интеграции','Integrations')}</div><h2>${t('Подключите сервис','Connect your service')}</h2><a class="pill-cta filled" href="${login}">${t('Открыть Premium','Open Premium')} ↗</a></div><div class="flow-list">${[['remnawave','Remnawave'],['3x-ui','3x-ui'],['plugin','Rezeis / Reiwa'],['sdk','SDK / REST API']].map(([key,title])=>`<a href="${doc}#${key}">${title}<span>↗</span></a>`).join('')}</div></section><dialog class="demo-account" aria-labelledby="demo-title"></dialog>`
const open=journey($('.demo-account'),'../assets/mark.svg')
$('.test-account').onclick=$('.p-cab').onclick=$('.p-plus').onclick=open
const phoneBox=$('.p-device'),button=$('.p-power'),notice=$('.p-message')
let fileData='',ticket=0,displayTimer
const info=$('.upload-info'),plainInfo=info.textContent
function toast(text){
 clearTimeout(displayTimer);notice.textContent=text;notice.hidden=false;animate(notice)
 displayTimer=setTimeout(()=>notice.hidden=true,3200)
}
const pets=[
 '',[['  1     1  ',' 121111121 ',' 111111111 ','11211111211','11122222111','11222222211',' 122232221 ','  1111111  '],'#b3c4d2'],
 [['1         1','11       11','12111111121',' 111111111 ',' 112111211 ','22211111222',' 222111222 ','  2223222  '],'#ff995d'],
 [[' 11     11 ',' 121   121 ',' 121   121 ',' 111111111 ','11111111111','11311111311','11111211111',' 111121111 ','  1111111  '],'#fff4ea']
]
function paintPet(i){
 const p=$('.mascot')
 p.hidden=!i
 if(!i)return
 const [rows,color]=pets[i],palette=['',color,i===3?'#feacc0':'white','#192322']
 p.innerHTML=`<svg viewBox="0 0 11 ${rows.length}" shape-rendering="crispEdges">${rows.map((row,y)=>[...row].map((px,x)=>px===' '?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${palette[[3,7].includes(x)&&y===4?3:px]}"/>`).join('')).join('')}</svg>`
}
function paintSeason(i){
 const snow=i===1||i===3,lights=i===2||i===3
 $('.season').innerHTML=(lights?`<div class="cord">${Array.from({length:10},(_,n)=>`<i style="--n:${n};background:${tones[n%6]}"></i>`).join('')}</div>`:'')+
 (snow||i===4?Array.from({length:26},(_,n)=>`<i style="left:${(n*39)%100}%;animation-delay:-${n*.39}s;animation-duration:${5+n%6}s;--flake:${snow?'white':tones[n%6]};--size:${2+n%4}px"></i>`).join(''):'')+
 (i===3?'<div class="drifts"></div>':'')
}
const option=key=>Number($('#p-'+key).value)
const name=()=>$('#p-name').value.trim()||'Aurora'
const mini=document.createElement('div')
mini.className='mini-sample'
mini.innerHTML=`<div class="mini-mark"></div><div><b></b><a href="#preview">${t('Показать телефон','Show phone')} ↑</a></div>`
$('.p-showcase').id='preview'
$('.editor-box').before(mini)
function apply(){
 const tone=$('#p-tone').value
 const symbol=option('symbol')
 const style=phoneBox.style
 document.body.style.setProperty('--preview',tone)
 const rgb=[1,3,5].map(i=>parseInt(tone.slice(i,i+2),16))
 style.setProperty('--print',rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>146?'#041710':'#fff')
 style.setProperty('--curve',option('corner')+'px')
 style.setProperty('--glow',option('glow')+'px')
 style.setProperty('--shape',['50%','25%','49% 9%','45px'][option('shape')])
 button.dataset.shape=option('shape')
 button.dataset.symbol=symbol
 const img=fileData?`<img src="${fileData}" alt="">`:logo
 button.innerHTML=symbol?img:power
 $('.brand-logo').innerHTML=img
 mini.querySelector('b').textContent=name()
 mini.querySelector('.mini-mark').innerHTML=symbol?img:power
 mini.querySelector('.mini-mark').style.borderRadius=style.getPropertyValue('--shape')
 document.querySelectorAll('.p-examples button').forEach((el,i)=>el.setAttribute('aria-pressed',String(tones[i]===tone&&brands[i]===name())))
 document.querySelectorAll('.color-picks button').forEach((el,i)=>el.setAttribute('aria-pressed',String(tones[i]===tone)))
 $('.brand-logo').classList.toggle('border',$('#p-border').checked)
 $('.p-sub b').textContent=name()
 $('.panel-top span').textContent=t('Демонстрация · ','Demo · ')+name()
 $('.p-sub b').title=name()
 $('.p-cab').hidden=!$('#p-account').checked
 const banner=$('.p-banner')
 banner.textContent=$('#p-text').value
 banner.hidden=!banner.textContent
 if($('#p-emoji').checked)highlightEmoji(banner)
 const ping=option('ping')
 $('.p-server strong i').hidden=ping===2
 $('.p-server strong i').textContent=ping===3?'●':'▂▅▇'
 $('.p-server strong span').hidden=ping===1||ping===3
 paintPet(option('pet'));paintSeason(option('season'))
}
function highlightEmoji(node){
 const pieces=node.textContent.split(/(⚡|🔥|⭐|✨|❤️|🚀|🎉|✅)/u)
 node.textContent=''
 pieces.forEach((v,i)=>{if(i%2){const el=document.createElement('span');el.textContent=v;node.append(el)}else node.append(v)})
}
function pulse(){
 const index=option('motion')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||index===3)return
 button.animate([[{scale:.83,opacity:.65},{scale:1.07},{scale:1}],[{scale:1},{scale:.92},{scale:1.06},{scale:1}],[{rotate:'-150deg',scale:.7},{rotate:'0deg',scale:1}]][index],{duration:660,easing:'ease-out'})
 $('.mascot').animate([{transform:'translate(-50%,50%)'},{transform:'translate(-50%,-55%)'},{transform:'translate(-33%,-20%) rotate(9deg)'},{transform:'translate(-50%,-32%)'}],{duration:820})
}
button.onclick=()=>{
 const on=button.getAttribute('aria-pressed')!=='true'
 button.setAttribute('aria-pressed',String(on))
 $('.p-status span').textContent=on?t('Защищено','Connected'):t('Отключено','Offline')
 $('.p-status').classList.toggle('off',!on)
 pulse()
}
let second=false
$('.p-server').onclick=()=>{
 second=!second
 $('.p-place').textContent=second?t('Германия','Germany'):t('Нидерланды','Netherlands')
 $('.p-server b').textContent=second?t('Франкфурт','Frankfurt'):t('Амстердам','Amsterdam')
 $('.p-server strong span').textContent=second?'46 ms':'38 ms'
 $('.p-server i.flag').classList.toggle('german',second)
 pulse()
}
pick($('.p-dock'),i=>{
 if(!i)$('#top').scrollIntoView()
 if(i===1)$('.p-server').click()
 if(i===2){tab(5);$('#panel').scrollIntoView()}
 if(i===3)$('#studio').scrollIntoView()
})
function sample(i){
 ticket++
 $('#p-logo').value='';fileData='';info.textContent=plainInfo
 $('#p-name').value=brands[i]
 $('#p-tone').value=tones[i]
 for(const [key,value] of Object.entries({shape:i,symbol:i===1?1:0,pet:i?i:0,season:i===2?3:0,motion:i,ping:0,corner:24,glow:30}))$('#p-'+key).value=value
 $('#p-account').checked=$('#p-emoji').checked=true
 $('#p-border').checked=false;$('#p-text').value=i===2?'✨ '+t('С Новым годом!','Happy New Year!'):''
 $('#p-result').textContent=''
 document.querySelectorAll('.p-examples button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 apply();pulse()
}
document.querySelectorAll('.p-examples button').forEach((b,i)=>b.onclick=()=>sample(i))
document.querySelectorAll('.color-picks button').forEach((b,i)=>b.onclick=()=>{$('#p-tone').value=tones[i];apply()})
$('.p-studio').oninput=e=>{if(e.target.type!=='file'){apply();$('#p-result').textContent=''}}
$('#p-reset').onclick=()=>sample(0)
$('#p-apply').onclick=()=>{
 apply();pulse()
 const result=t('Тема применена в демо. В открытом NEIX тема выбранного провайдера обновляется без перезапуска VPN.','Theme applied in the demo. An open NEIX client updates the selected provider theme without restarting the VPN.')
 if(innerWidth<=760)$('#preview').scrollIntoView({block:'center'})
 $('#p-result').textContent=result;toast(t('Тема обновлена','Theme updated'))
}
$('#p-logo').onchange=async e=>{
 const id=++ticket
 const file=e.target.files[0]
 if(!file)return
 try{
  if(!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(file.type)||file.size>1048576)throw Error()
  if(file.type==='image/svg+xml'){
   const raw=await file.text()
   if(/<!|<\?|script|foreignObject|href|url\s*\(|@import|<style|<image|<animate|<filter/i.test(raw.replace(/^\s*<\?xml[^>]+>/i,'')))throw Error()
  }
  const src=URL.createObjectURL(file)
  const im=new Image()
  try{im.src=src;await im.decode()}finally{URL.revokeObjectURL(src)}
  if(!im.naturalWidth||!im.naturalHeight||Math.max(im.naturalHeight,im.naturalWidth)>4096)throw Error()
  if(id!==ticket)return
  const canvas=document.createElement('canvas');canvas.width=canvas.height=192
  const ratio=192/Math.max(im.naturalWidth,im.naturalHeight)
  const w=im.naturalWidth*ratio,h=im.naturalHeight*ratio
  canvas.getContext('2d').drawImage(im,(192-w)/2,(192-h)/2,w,h)
  fileData=canvas.toDataURL();$('#p-symbol').value=1
  info.textContent=t('Логотип загружен локально.','Logo loaded locally.')
  apply()
 }catch{
  if(id===ticket){info.textContent=t('Проверьте размер и формат. Для SVG используйте простые контуры без внешних ресурсов.','Check file size and format. Use a simple SVG with no external assets.');e.target.value=''}
 }
}
apply()
const observer=new IntersectionObserver(r=>phoneBox.classList.toggle('onstage',r[0].isIntersecting))
observer.observe(phoneBox)

const titles=t(['Обзор','Устройства','Домены','Конфигурация','Витрина','Маршрутизация','Автоподбор','Рассылки','Connect','Аналитика'],['Overview','Devices','Domains','Configuration','Storefront','App routing','Auto select','Campaigns','Connect','Analytics'])
const tabs=$('.panel-tabs'),content=$('.panel-content')
tabs.innerHTML=items(titles)
const latest=window.NEIX_RELEASE.version,previous=window.NEIX_RELEASE.notes[1]?.tag.slice(1)||latest
const data=[['01','Android',latest,'Plus',2],['02','Windows',latest,'Play',12],['03','Android TV',previous,'Plus',7],['04','Android',previous,'Play',1],['05','macOS',latest,'Plus',8],['06','Linux',latest,'Play',30]]
const description=(ru,en)=>`<p>${t(ru,en)}</p>`
const panelLink=(key)=>`<a class="lab-link" href="${doc}#${key}">${t('Открыть инструкцию','Read documentation')} →</a>`
function audience(draft){
 const all=t('Все','All')
 content.insertAdjacentHTML('beforeend',`<div class="p-fields audience">
 ${field(t('Платформа','Platform'),select('pf',[all,...new Set(data.map(r=>r[1]))]))}
 ${field(t('Версия','Version'),select('pv',[all,latest,previous]))}
 ${field(t('Тариф','Plan'),select('pt',[all,'Plus','Play']))}
 ${field(t('До окончания','Expires in'),select('pe',[all,t('До 3 дней','Up to 3 days'),t('До 7 дней','Up to 7 days')]))}
 ${field(t('Домен','Domain'),select('pd',[all,'sub.example.org','play.example.org']))}
 </div><output class="recipient-count"></output>
 ${draft?`<div class="p-fields draft">
 <div>${field(t('Заголовок','Title'),`<input id="subject" maxlength="60" value="${t('Новые серверы','New servers')}">`)}
 ${field(t('Сообщение','Message'),`<textarea id="copy" rows="3" maxlength="240">${t('⚡ Попробуйте новый маршрут через Хельсинки.','⚡ Try the new route through Helsinki.')}</textarea>`)}
 ${field(t('Когда показать','Display time'),select('timing',t(['Сейчас','По расписанию','За 3 дня до окончания'],['Now','Schedule','3 days before expiry'])))}
 <input type="datetime-local" id="when" aria-label="${t('Дата и время','Date and time')}" hidden>
 ${toggle('chain',t('Напомнить через день, если не открыли','Repeat in a day if unopened'),false)}</div>
 <div class="notification-screen"><div class="mock-clock">09:41</div><div class="demo-alert"><small><b class="sender"></b>　·　${t('Демо','Preview')}</small><strong></strong><p></p><span></span></div></div></div>
 <small>${t('Показан пример отбора устройств. Ничего не отправляется и не планируется.','Example audience only. Nothing is sent or scheduled.')}</small>`:'<div class="sample-list"></div>'}`)
 const filter=()=>{
  const results=data.filter((r,i)=>(!$('#pd').selectedIndex||$('#pd').selectedIndex===1+i%2)&&['pf','pv','pt'].every((k,i)=>{const a=$('#'+k);return !a.selectedIndex||a.selectedOptions[0].textContent===r[i+1]})&&r[4]<=[Infinity,3,7][$('#pe').selectedIndex]&&(!draft||$('#timing').value!=='2'||r[4]<=3))
  $('.recipient-count').textContent=t('Подходит устройств · ','Matching devices · ')+results.length+' / '+data.length
  if(!draft){
   $('.sample-list').innerHTML=results.map(([id,os,v,plan,days])=>`<div><span>${id}</span><b>${os}</b><span>${v}</span><span>${plan}</span><span>${days} ${t('дн.','d')}</span></div>`).join('')||t('Измените фильтры, чтобы увидеть устройства.','Try a different filter.')
   return
  }
  $('.sender').textContent=name()
  $('.demo-alert strong').textContent=$('#subject').value
  $('.demo-alert p').textContent=$('#copy').value
  highlightEmoji($('.demo-alert p'))
  $('#when').hidden=$('#timing').value!=='1'
  $('.demo-alert>span').textContent=($('#when').hidden?$('#timing').selectedOptions[0].textContent:$('#when').value.replace('T',' ')||t('Выберите дату','Select a date'))+($('#chain').checked?t(' · Повтор через 24 ч',' · Repeat after 24 h'):'')
 }
 content.oninput=filter;filter()
}
function chart(analytics){
 const points=[3,5,4,8,7,10,9,13,16,12,17,19,21,24,23,20,25,26,30,31,34,32,38,41,40,47,50,48,53,57]
 content.insertAdjacentHTML('beforeend',`<div class="pills period">${items(t(['7 дней','30 дней'],['7 days','30 days']))}</div><div class="stats"></div><div class="demo-chart"></div><output class="chart-read"></output>`)
 const draw=n=>{
  const series=points.slice(n?0:-7)
  const details=i=>{
   const value=series[i]
   $('.stats').innerHTML=(analytics?[[t('Показы','Views'),value*7],[t('Открытия','Opens'),value*3],[t('Переходы','Clicks'),value]]:[[t('Устройства','Devices'),value*4],[t('Новые','New'),value],[t('Проекты','Projects'),2]]).map(([name,value])=>`<div><small>${name}</small><strong>${value}</strong></div>`).join('')
   $('.chart-read').textContent=t('День ','Day ')+(i+1)+' · '+(analytics?t('Переходы','Clicks'):t('Новые устройства','New devices'))+' · '+value
   ;[...$('.demo-chart').children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
  }
  $('.demo-chart').innerHTML=series.map((v,i)=>`<button aria-label="${t('День','Day')} ${i+1} · ${v}" style="--level:${v/60*100}%"></button>`).join('')
  ;[...$('.demo-chart').children].forEach((el,i)=>el.onfocus=el.onpointerenter=el.onclick=()=>details(i))
  details(series.length-1)
 }
 pick($('.period'),draw);draw(0)
}
let moved=false
function tab(i){
 ;[...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 content.oninput=null
 if(tabs.scrollWidth>tabs.clientWidth){
  const button=tabs.children[i]
  tabs.scrollLeft=button.offsetLeft-tabs.children[0].offsetLeft-(tabs.clientWidth-button.offsetWidth)/2
 }
 content.innerHTML=`<h3>${titles[i]}</h3>`
 const add=html=>content.insertAdjacentHTML('beforeend',html)
 if(i===0||i===9)chart(i===9)
 if(i===1||i===7)audience(i===7)
 if(i===2){
  add(description('При обновлении старого адреса NEIX может получить новый. Оба домена нужно подтвердить. Старый адрес должен оставаться доступным во время перехода.','NEIX can receive a new URL when refreshing the old one. Verify both domains and keep the original address available during migration.')+`<div class="flow-list"><div>old.example.org <span>✓</span></div><div>new.example.org <span>✓</span></div></div><button class="pill-cta filled migrate"></button><output class="lab-note"></output>`)
  const state=()=>{$('.migrate').textContent=moved?t('Повторить пример','Reset example'):t('Перенести демоподписку','Move demo subscription');content.querySelector('output').textContent=(moved?'new':'old')+'.example.org · '+t('текущий адрес','current URL')}
  $('.migrate').onclick=()=>{moved=!moved;state()};state()
 }
 if(i===3){
  add(description('Настройка может действовать только в одной сети. Клиент сверяет доступные права и личные параметры.','Limit an option to a specific network. The client checks permissions and personal preferences.')+`<div class="p-fields">${field(t('Профиль','Profile'),select('network',['Wi-Fi','LTE']))}${field(t('Тайм-аут пинга, с','Ping timeout, s'),'<input id="ping-wait" type="number" min="1" max="15" value="5">')}</div>${toggle('try-net',t('Подключение по Wi-Fi','Connected via Wi-Fi'))}<output class="lab-note"></output>`+panelLink('profiles'))
  content.oninput=()=>{content.querySelector('output').textContent=$('#try-net').checked===($('#network').value==='0')?t('Профиль совпал · ','Matched · ')+Math.min(15,Math.max(1,$('#ping-wait').valueAsNumber||1))+' s':t('Сеть не совпадает. Личные настройки сохранены.','No match. Personal settings remain.')};content.oninput()
 }
 if(i===4){
  add(description('Проверьте, как будет выглядеть объявление у абонента. Настройте логотип, фон и кнопку в Studio.','Preview a subscriber announcement. Customize the logo, background and button in Studio.')+field(t('Текст баннера','Banner text'),'<input id="offer" maxlength="65" value="✨ Aurora Plus">')+`<div class="banner-demo"></div><a class="lab-link" href="#studio">Studio ↑</a>`)
  content.oninput=()=>{$('.banner-demo').textContent=$('#offer').value;highlightEmoji($('.banner-demo'));$('#p-text').value=$('#offer').value;apply()};content.oninput()
 }
 if(i===5){
  add(description('Измените маршрут кнопкой VPN, ↗ или +. Замок закрепляет отдельное правило. Справа показан итог с учётом личного выбора.','Cycle through VPN, ↗ or + to set a provider route. Lock individual rules. The result on the right includes personal choices.')+'<div class="lab-routes"></div>'+panelLink('apps'))
  routes($('.panel-content .lab-routes'),true)
 }
 if(i===6){
  add(description('Покажите абоненту группу из его тарифа. Учитываются только доступные ему серверы.','Offer subscribers a group for their plan. Only servers already in their subscription qualify.')+`<div class="p-fields">${field('X-Neix-Plan',select('tier',['plus','play']))}${field(t('Стратегия','Strategy'),select('priority',t(['Порядок провайдера','По задержке'],['Provider order','Latency'])))}</div><div class="flow-list"></div>`+panelLink('auto'))
  content.oninput=()=>{
   const cities=$('#tier').selectedIndex?[['Tokyo',87],['Frankfurt',46]]:[['Helsinki',52],['Amsterdam',38],['Frankfurt',46]]
   if($('#priority').selectedIndex)cities.sort((a,b)=>a[1]-b[1])
   $('.panel-content .flow-list').innerHTML=cities.map(([city,ms],j)=>`<div>${j?'':'✓ '}${city}<span>${ms} ms</span></div>`).join('')
  };content.oninput()
 }
 if(i===8){
  add(description('Один проект объединяет домен подписки и подтверждённый кабинет. Проверьте путь абонента на примере.','One project connects the subscription domain and verified portal. Try a subscriber journey.')+`<div class="flow-list"><div>sub.example.org <span>✓</span></div><div>account.example.org <span>✓</span></div></div><button class="pill-cta filled">${t('Пройти демо','Start demo')}</button>`+panelLink('premium'))
  content.querySelector('button').onclick=open
 }
 animate(content)
}
pick(tabs,tab)
const panelKeys=['overview','devices','domains','configuration','storefront','apps','auto','campaigns','connect','analytics']
const requested=panelKeys.indexOf(new URLSearchParams(location.search).get('tab'))
tab(location.hash==='#panel'?Math.max(0,requested):0)
floating([['#top','↑'],['#studio','Studio'],['#panel',t('Панель','Panel')],['#pricing',t('Расчёт','Pricing')]])
if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
})()
