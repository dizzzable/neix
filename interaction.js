// Local examples only. InnerHTML templates contain fixed bilingual strings.
;(()=>{
const en=document.documentElement.lang==='en'
const t=(ru,eng)=>en?eng:ru
const items=(list,current=0)=>list.map((x,i)=>`<button type="button" aria-pressed="${i===current}">${x}</button>`).join('')
const pick=(node,fn)=>[...node.children].forEach((b,i)=>b.onclick=()=>{
 for(const a of node.children)a.setAttribute('aria-pressed',String(a===b))
 fn(i)
})
const animate=el=>{
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('paused'))
  el.animate([{opacity:.34,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
}
const lock=`<svg width="15" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="7" width="12" height="10" rx="3"/><path d="M5 7V4a3 3 0 0 1 6 0v3M8 11v2"/></svg>`
function routes(host,editor=false){
 const proxy=t('Через VPN','VPN'),direct=t('Напрямую','Direct')
 const names=['YouTube','Telegram','Steam',t('Банк','Bank'),t('Браузер','Browser'),'Discord','Spotify']
 const presets=[[1,1,null,0,null,null,null],[null,1,1,null,0,1,null]]
 const locks=[[true,false,false,true],[false,false,true]]
 const custom=[null,null,0,null,null,null,null]
 const active=[true,true], modes=[1,1]
 let service=0,limit=4
 host.innerHTML=`<div class="pills providers-pick">${items(['NEIX · Plus','NEIX · Play'])}</div>
 <div class="pills modes">${items([t('Рекомендации','Suggested'),t('Смешанный','Mixed'),t('Фиксированный','Fixed')],1)}</div>
 <label class="lab-toggle"><input type="checkbox" checked>${t('Применять набор подписки','Use subscription preset')}</label>
 <div class="route-lines"></div><div class="pills"><button class="more-routes">+ ${t('Приложение','Add app')}</button><button class="clear-routes">${t('Сбросить','Reset')}</button></div>
 <p class="lab-note" aria-live="polite"></p>`
 const table=host.querySelector('.route-lines'),msg=host.querySelector('.lab-note'),check=host.querySelector('input')
 const modeBar=host.querySelector('.modes')
 const initial=presets.map(p=>[...p]),initialLocks=locks.map(p=>[...p])
 const paint=(focus='')=>{
  const rules=presets[service], mode=modes[service],enabled=active[service]
  check.checked=enabled
  ;[...modeBar.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
  table.innerHTML=''
  for(let i=0;i<names.length;i++){
   if(i>=limit&&rules[i]==null&&custom[i]==null)continue
   const offered=rules[i]!=null&&enabled
   const pinned=offered&&(mode===2||(mode===1&&locks[service][i]))
   const protectedVPN=offered&&rules[i]===0&&custom[i]===1
   const personal=!offered||protectedVPN||(!pinned&&custom[i]!=null)
   const result=personal?(custom[i]??1):rules[i]
   const label=protectedVPN?t('Личная защита','Personal protection'):!personal?t('Провайдер','Provider'):custom[i]!=null?t('Моё правило','My rule'):t('По умолчанию','Default')
   const row=document.createElement('div')
   row.className='route-line'
   row.innerHTML=`<div><b>${names[i]}</b><small>${label}</small></div>
    ${editor?`<button class="edit-rule" title="${t('Правило провайдера','Provider rule')}" aria-label="${t('Правило провайдера','Provider rule')} · ${names[i]}">${rules[i]==null?'+':rules[i]?'VPN':'↗'}</button>`:''}
    ${editor&&mode===1&&rules[i]!=null?`<button class="edit-lock" aria-label="${t('Закрепить','Lock')} · ${names[i]}" aria-pressed="${!!locks[service][i]}">${lock}</button>`:''}
    <button class="route-choice" data-vpn="${result}" aria-label="${names[i]} · ${result?proxy:direct}" ${pinned?'disabled':''}>${pinned?lock:''}${result?proxy:direct}</button>`
   table.append(row)
   const bind=(cls,fun)=>{
    const b=row.querySelector('.'+cls)
    if(!b)return
    b.dataset.id=cls+i
    b.onclick=()=>{fun();paint(b.dataset.id)}
   }
   bind('edit-rule',()=>{rules[i]=rules[i]==null?1:rules[i]===1?0:null;if(rules[i]==null)locks[service][i]=false})
   bind('edit-lock',()=>locks[service][i]=!locks[service][i])
   bind('route-choice',()=>{custom[i]=1-result})
  }
  host.querySelector('.more-routes').disabled=!names.some((_,i)=>i>=limit&&rules[i]==null&&custom[i]==null)
  msg.textContent=enabled&&rules.some((r,i)=>r===0&&custom[i]===1)?
    t('Личное требование VPN важнее прямого маршрута.','A personal VPN requirement overrides a direct route.'):
    t('Замок закрепляет маршрут в наборе. В клиенте прямой выход нужно подтвердить.','A lock pins a route within a preset. Direct access needs confirmation in the app.')
  if(focus)table.querySelector('[data-id="'+focus+'"]')?.focus({preventScroll:true})
 }
 pick(host.querySelector('.providers-pick'),i=>{service=i;paint();animate(table)})
 pick(modeBar,i=>{modes[service]=i;paint()})
 check.onchange=()=>{active[service]=check.checked;paint()}
 host.querySelector('.more-routes').onclick=()=>{do{limit++}while(limit<names.length&&presets[service][limit-1]!=null);paint()}
 host.querySelector('.clear-routes').onclick=()=>{custom.fill(null);custom[2]=0;limit=4;modes.fill(1);active.fill(true);initial.forEach((v,i)=>{presets[i]=[...v];locks[i]=[...initialLocks[i]]});paint()}
 paint()
}
function journey(dialog,mark){
 const steps=[
  [t('Подписка добавлена','Subscription added'),t('Ваш провайдер уже определён. Откройте его обычный кабинет из карточки подписки.','Your provider is already selected. Open its regular portal from the subscription card.'),t('Личный кабинет','My account')],
  [t('Вход в кабинет','Sign in'),t('Действующая сессия откроется сразу. Если её нет, выберите способ входа провайдера.','An existing session opens immediately. Otherwise use a sign-in method supported by your provider.'),t('Войти в демо','Demo sign-in')],
  [t('Главное устройство','Primary device'),t('Только владелец подтверждает привязку. На другом устройстве остаётся обычный вход.','Only the account owner confirms linking. Other devices can use regular sign-in.'),t('Подтвердить привязку','Confirm linking')],
  [t('Устройство привязано','Device linked'),t('Провайдер может напомнить о продлении и открыть нужный раздел кабинета.','The provider can send a renewal reminder with a link to the right portal section.'),t('Показать уведомление','Preview notification')],
  [t('Осталось 3 дня','3 days left'),t('Срок подписки подходит к концу. Откройте уведомление, чтобы перейти к продлению.','Your subscription is about to expire. Open the notification to renew it.'),t('Открыть уведомление','Open notification')],
  [t('Продлить на месяц','Renew for a month'),t('Подписка Plus · Условия и способы оплаты определяет провайдер.','Plus subscription · Your provider sets the terms and payment methods.'),t('Продлить в демо','Simulate renewal')],
  [t('Подписка продлена','Subscription renewed'),t('Новый срок отобразится в кабинете. Повторный вход не нужен.','The new expiration date appears in your account. No extra sign-in needed.'),t('Пройти заново','Try again')]
 ]
 let step=0
 dialog.innerHTML=`<button class="dismiss-demo" aria-label="${t('Закрыть','Close')}">×</button><div class="kicker">NEIX Connect</div><div class="journey-progress"></div><div class="journey-body" aria-live="polite"></div><button class="notify"></button><small>${t('Демо без ввода данных, отправок и платежей.','Demo only. No credentials, messages or payments.')}</small>`
 const body=dialog.querySelector('.journey-body'),go=dialog.querySelector('.notify')
 function show(n){
  step=n
  dialog.querySelector('.journey-progress').innerHTML=steps.map((_,i)=>`<i class="${i<=n?'done':''}"></i>`).join('')
  body.innerHTML=`<div class="journey-phone"><div class="journey-art" data-stage="${n}"><img width="35" alt="" src="${mark}"><b>NEIX · Plus</b><span>${[t('Подписка','Subscription'),t('Кабинет провайдера','Provider account'),'Android',t('Привязано','Linked'),t('Напоминание · сейчас','Reminder · now'),t('Продление','Renewal'),t('Активна','Active')][n]}</span></div></div><h3 id="demo-title">${steps[n][0]}</h3><p>${steps[n][1]}</p>`
  if(n===2){
   const skip=document.createElement('button')
   skip.className='ordinary-login'
   skip.textContent=t('Оставить обычный вход','Keep regular sign-in')
   skip.onclick=()=>{show(5);go.focus()}
   body.append(skip)
  }
  if(n===1){
   const methods=document.createElement('div')
   methods.className='pills'
   methods.innerHTML=items(['Telegram','Google','Email'])
   pick(methods,i=>{go.textContent=t('Продолжить в демо · ','Continue in demo · ')+methods.children[i].textContent})
   const session=document.createElement('button')
   session.className='ordinary-login'
   session.textContent=t('Продолжить с сохранённой сессией','Continue with a saved session')
   session.onclick=()=>{show(2);go.focus()}
   body.append(session)
   body.append(methods)
  }
  go.textContent=steps[n][2]
  animate(body)
 }
 dialog.querySelector('.dismiss-demo').onclick=()=>dialog.close()
 go.onclick=()=>show((step+1)%steps.length)
 dialog.onclose=()=>show(0)
 show(0)
 return ()=>{dialog.showModal();go.focus()}
}
function language(a,restorePosition=true){
 if(!a)return
 const sections=()=>[...document.querySelectorAll('section[id],article[id]')].filter(n=>n.getClientRects().length)
 a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
  const anchor=sections().filter(s=>s.getBoundingClientRect().top<=innerHeight*.32).at(-1)
  if(!anchor)return
  const u=new URL(a.href)
  u.hash=anchor.id
  u.searchParams.set('pos',Math.round(-anchor.getBoundingClientRect().top/Math.max(1,anchor.offsetHeight)*10000))
  e.preventDefault();location.href=u.href
 })
 const pos=new URLSearchParams(location.search).get('pos')
 if(restorePosition&&pos!==null&&location.hash&&/^-?\d{1,6}$/.test(pos)){
  const restore=()=>{
   const anchor=document.getElementById(location.hash.slice(1))
   if(anchor)scrollTo({top:anchor.getBoundingClientRect().top+scrollY+anchor.offsetHeight*Number(pos)/10000,behavior:'instant'})
  }
  addEventListener('load',()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{restore();const url=new URL(location.href);url.searchParams.delete('pos');try{history.replaceState(null,'',url)}catch{}})),{once:true})
 }
}
function floating(links){
 const nav=document.createElement('div')
 nav.className='float-links'
 nav.setAttribute('role','navigation')
 nav.setAttribute('aria-label',t('Быстрые переходы','Quick navigation'))
 const lang=document.querySelector('a.lang')
 if(lang){
  const copy=document.createElement('a')
  copy.href=lang.href;copy.textContent=en?'RU':'EN'
  copy.setAttribute('aria-label',en?'Русский':'English')
  language(copy,false)
  nav.append(copy)
 }
 for(const [url,label] of links){
  const a=document.createElement('a');a.href=url;a.textContent=label;nav.append(a)
 }
 if(lang)nav.insertBefore(nav.firstElementChild,nav.lastElementChild)
 document.body.append(nav)
 let previous=scrollY
 const update=()=>{
  const movingDown=scrollY>previous+1
  previous=scrollY
  nav.hidden=scrollY<innerHeight*.78||innerHeight+scrollY>document.documentElement.scrollHeight-95||
   movingDown||!!document.activeElement?.closest('input,textarea,select,.demo-chart')
 }
 document.addEventListener('focusin',()=>{if(!nav.contains(document.activeElement))update()})
 document.addEventListener('focusout',()=>requestAnimationFrame(update))
 addEventListener('scroll',update,{passive:true});update()
}
window.neixDemo={t,items,pick,animate,routes,journey,language,floating}
})()
