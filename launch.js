// The art layer runs only between first paint and the phone handoff.
function createLaunch(hero,device){
 const file=name=>'assets/app/'+t('ru','en')+'-'+name+'.jpg'
 function display(scope,key){
  const screen=$(scope+' .screen')
  screen.className='screen capture'
  const img=new Image()
  if(scope!=='.device'){img.loading='lazy';img.decoding='async'}
  img.src=file(key)
  img.alt='NEIX'
  screen.replaceChildren(img)
  return [screen,img]
 }
 const [screen,home]=display('.device','on')
 $('.steps button:last-child span').textContent=t('Откройте личный кабинет из карточки подписки. Если провайдер подключил NEIX Connect, можно привязать устройство и получать уведомления.','Open your account from the subscription card. If your provider supports NEIX Connect, link your device to receive notifications.')
 const [,tour]=display('.tour','add')
 const [studio,look]=display('.studio','glass-dark-mint')
 const tabs=['add','servers','routes','on']
 const captions=story.map(row=>row[0])
 const servers=[['on',t('Амстердам','Amsterdam'),38],['de',t('Франкфурт','Frankfurt'),46],['fi',t('Хельсинки','Helsinki'),52]]
 const picker=document.createElement('div')
 picker.className='demo-servers'
 picker.setAttribute('role','group')
 picker.setAttribute('aria-label',story[1][0])
 const hint=document.createElement('output')
 hint.className='server-output'
 const appNames=[t('Браузер','Browser'),t('Мессенджер','Chat'),t('Игры','Games')]
 const diagram=$('.diagram')
 const summary=document.createElement('output')
 summary.className='split-summary'
 diagram.after(summary)
 function describe(){
  const chosen=all('.diagram button').flatMap((b,i)=>b.getAttribute('aria-pressed')==='true'?[appNames[i]]:[])
  summary.textContent=chosen.length?t('Через VPN · ','Using VPN · ')+chosen.join(' · '):t('Все приложения идут напрямую','All apps connect directly')
 }
 diagram.addEventListener('reroute',describe)
 describe()
 const switcher=document.createElement('div')
 switcher.className='picker-wrap'
 switcher.append(picker,hint)
 $('.tour .copy').append(switcher)
 const serverLabel=document.createElement('div')
 serverLabel.className='demo-hint'
 serverLabel.textContent=t('Демо · нажмите на сервер','Demo · pick a server')
 switcher.prepend(serverLabel)
 servers.forEach(([key,name,ping],i)=>{
  const button=document.createElement('button')
  button.textContent=name
  button.setAttribute('aria-pressed',false)
  button.onclick=()=>{
   step(1)
   $('.tour').dataset.interacted='true'
   tabs[1]=key
   for(const el of picker.children)el.setAttribute('aria-pressed',button===el)
   hint.textContent=`${name} · ${ping} ${t('мс','ms')} · ${t('Тестовые данные','Sample data')}`
   syncStep()
   if(!paused)tour.animate([{opacity:.3,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:420})
  }
  picker.append(button)
 })
 function syncStep(){
  const n=all('.steps button').findIndex(el=>el.getAttribute('aria-expanded')==='true')
  if(n>=0){
   tour.src=file(tabs[n])
   tour.alt=n===1&&hint.textContent?hint.textContent:captions[n]
  }
 }
 new MutationObserver(syncStep).observe($('.steps'),{attributes:true,subtree:true,attributeFilter:['aria-expanded']})
 syncStep()
 const variants=['glass-dark-mint','material-dark-mint','material-light-mint','glass-dark-ice','glass-dark-raspberry','glass-dark-violet']
 const names=['Glass · Mint','Material · Mint',t('Светлый Material','Light Material'),'Ice','Raspberry','Violet']
 const studioCopy=$('.studio .copy')
 studioCopy.querySelector('p').textContent=t('Сравните оформление одного экрана NEIX. Выберите тему, чтобы увидеть её на телефоне.','Compare the same screen in NEIX. Pick a theme to preview it on the phone.')
 studioCopy.querySelectorAll('.choices,.palette').forEach(node=>node.remove())
 const presets=document.createElement('div')
 presets.className='presets'
 studioCopy.append(presets)
 variants.forEach((v,i)=>{
  const button=document.createElement('button')
  button.textContent=names[i]
  button.setAttribute('aria-pressed',!i)
  button.onclick=()=>{
   for(const option of presets.children)option.setAttribute('aria-pressed',option===button)
   look.src=file(v);look.alt=names[i]
   $('.studio').style.setProperty('--tone',['#7cf0c5','#7cf0c5','#7cf0c5','#89daff','#ff6397','#b69dff'][i])
   if(!paused)studio.animate([{opacity:.56},{opacity:1}],{duration:380})
  }
  presets.append(button)
 })


 // D uses the actual client views, including the 390 x 844 power and dock hit areas.
 const hit=(name,label,fn)=>{
  const el=document.createElement('button')
  el.className='hit '+name
  el.setAttribute('aria-label',label)
  el.onclick=fn
  screen.append(el)
  return el
 }
 const power=hit('toggle',local,()=>connect(!connected))
 const openAccount=()=>{
  const dialog=$('.demo-account')
  dialog.showModal()
  dialog.querySelector('.notify').focus()
 }
 const account=hit('account-tap',t('Личный кабинет · демо','My account · demo'),openAccount)
 const tile=hit('server-tap',story[1][0],()=>show(1))
 const add=hit('add-tap',story[0][0],()=>{
  home.src=file('add')
  home.alt=captions[0]
  dismiss.hidden=false
  for(const node of screen.querySelectorAll('.hit:not(.dismiss)'))node.hidden=true
  dismiss.focus({preventScroll:true})
 })
 const dismiss=hit('dismiss',t('Закрыть пример','Close preview'),()=>{show(0);add.focus({preventScroll:true})})
 const dock=['on','servers','routes','settings']
 const labels=[t('Главная','Home'),t('Серверы','Servers'),t('Маршруты','Routes'),t('Настройки','Settings')]
 let connected=false,busy=0
 const dockKeys=dock.map((_,i)=>hit('nav'+i,labels[i],()=>show(i)))
 function show(i){
  home.src=file(i?dock[i]:busy?'busy':connected?'on':'off')
  home.alt='NEIX · '+labels[i]
  for(const button of [power,account,tile,add])button.hidden=i!==0
  dismiss.hidden=true
  dockKeys.forEach(k=>k.hidden=false)
  dockKeys.forEach((k,j)=>k.setAttribute('aria-pressed',i===j))
 }
 function connect(on,instant=false){
  clearTimeout(busy);busy=0
  connected=on
  if(on&&!instant&&!paused)busy=setTimeout(()=>{busy=0;if(!power.hidden)show(0)},790)
  power.setAttribute('aria-pressed',on)
  show(0)
 }
 connect(true,true)
 const client=window.mountPreview?.(screen,en,openAccount)
 const previewPanel=document.createElement('div')
 previewPanel.className='try-neix'
 const openDemo=document.createElement('button')
 openDemo.className='second'
 openDemo.innerHTML=icon('spark')+t('Попробовать демо','Explore demo')
 openDemo.onclick=()=>{
  picker.firstElementChild.click()
  const anchor=innerWidth>800?$('.tour') : switcher
  anchor.scrollIntoView({block:innerWidth>800?'center':'start'})
 }
 previewPanel.append(openDemo)
 $('.intro').append(previewPanel)
 const note=document.createElement('span')
 note.textContent=t('NEIX · демоподписка','NEIX · demo subscription')
 $('#download>p').textContent=t('NEIX на скриншотах — имя демонстрационной подписки. Мы не продаём VPN-доступ. Для подключения нужна подписка вашего провайдера.','NEIX is the sample subscription name in these screenshots. We do not sell VPN access. Connect using your own provider’s subscription.')
 previewPanel.append(note)
 $('.tour .steps').addEventListener('click',()=>{$('.tour').dataset.interacted='true'})
 const demo=document.createElement('dialog')
 demo.className='demo-account'
 demo.setAttribute('aria-labelledby','demo-title')
 demo.innerHTML=`<button class="dismiss-demo" aria-label="${t('Закрыть','Close')}">${icon('close')}</button>
 <div class="kicker">NEIX Connect · ${t('Пример','Preview')}</div>
 <h3 id="demo-title">${t('Личный кабинет','My account')}</h3>
 <p>${t('Здесь откроется кабинет вашего провайдера. С NEIX Connect можно привязать устройство и получать сообщения о подписке.','Your provider’s account opens here. With NEIX Connect, you can link your device and receive subscription updates.')}</p>
 <div class="alert-demo" role="status" hidden><img alt="" src="assets/mark.svg"><div><strong>NEIX</strong><span>${t('Подписка закончится через три дня. Продлить её можно в личном кабинете.','Your subscription ends in three days. Renew it from your account.')}</span></div></div>
 <button class="notify">${t('Показать уведомление','Preview notification')}</button>
 <small>${t('Только пример на странице. Сообщения не отправляются.','In-page preview only. No messages are sent.')}</small>`
 document.body.append(demo)
 $('.dismiss-demo').onclick=()=>demo.close()
 const sample=$('.alert-demo')
 demo.onclose=()=>{sample.hidden=true}
 $('.notify').onclick=()=>{
  sample.hidden=false
  if(!paused)sample.animate([{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],{duration:420})
 }
 const sampleButton=document.createElement('button')
 sampleButton.className='sample-button'
 sampleButton.textContent=t('Демо кабинета и уведомлений','Account and notification demo')
 sampleButton.onclick=openAccount
 $('.provider-section .copy').append(sampleButton)
 const film=document.createElement('canvas'),ctx=film.getContext('2d')
 film.className='streaks'
 film.setAttribute('aria-hidden','true')
 hero.append(film)
 const skip=document.createElement('button')
 skip.className='skip'
 skip.innerHTML=t('Пропустить','Skip')+icon('right')
 hero.prepend(skip)
 const replay=document.createElement('button')
 replay.className='replay'
 replay.innerHTML='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/></svg>'+t('Повторить','Replay')
 replay.setAttribute('aria-label',t('Повторить заставку','Replay intro'))
 $('.edge').insertBefore(replay,motion)
 const edge=$('.edge'),intro=$('.intro')
 const headerEl=$('header')
 const blocks=[headerEl,edge,intro,device]
 const hitAt=3.12
 const duration=4.97
 const fx=weave(ctx)
 let start,playing,layout,wasHit
 let visited=false
 try{visited=localStorage.getItem('neix.intro')==='seen'}catch{}
 function remember(){try{localStorage.setItem('neix.intro','seen')}catch{}}
 function clearStyles(){
  $('#art').style.removeProperty('opacity')
  device.style.removeProperty('opacity')
  screen.style.removeProperty('--shade')
  screen.style.removeProperty('--mask')
  headerEl.style.removeProperty('opacity')
  hero.style.removeProperty('--show')
 }
 function finish(){
  if(!playing)return
  const focused=document.activeElement===skip
  remember()
  playing=false
  skip.hidden=film.hidden=true
  film.width=film.height=1
  blocks.forEach(el=>el.inert=false)
  clearStyles()
  if(!wasHit){connect(true,true);client?.activate()}
  if(focused)replay.focus({preventScroll:true})
  redraw=true
 }
 function play(){
  playing=true;wasHit=false;start=undefined
  film.hidden=skip.hidden=false
  skip.style.opacity=1
  skip.style.pointerEvents="auto"
  blocks.forEach(el=>el.inert=true)
  hero.style.setProperty('--show',0)
  $('#art').style.opacity=0
  headerEl.style.opacity=device.style.opacity=0
  screen.style.setProperty('--shade',1)
  screen.style.removeProperty('--mask')
  connect(true,true);client?.reset()
  redraw=true
 }
 skip.onclick=finish
 replay.onclick=()=>{
  if(paused)setMotion(false)
  window.scrollTo({top:0,behavior:'instant'})
  play()
  skip.focus({preventScroll:true})
 }
 window.addEventListener('keydown',e=>{if(e.key==='Escape')finish()})
 window.addEventListener('scroll',()=>{if(scrollY>14)finish()},{passive:true})
 const smooth=(a,b,v)=>{const u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u)}
 function measure(w,h,dpr){
  film.width=Math.round(w*dpr);film.height=Math.round(h*dpr)
  device.style.transform='none'
  const box=hero.getBoundingClientRect(),r=device.getBoundingClientRect(),s=screen.getBoundingClientRect()
  layout={left:r.left-box.left+r.width/2,top:r.top-box.top+r.height/2,
   focus:s.top+s.height*204/844-r.top-r.height/2,width:r.width}
 }
 function frame(state,backdrop){
  const {w,h,dpr,time,x,y,paused,resize}=state
  if(paused||scrollY>14){finish();return false}
  if(start===undefined)start=time
  const now=time-start
  if(now>=duration){finish();return false}
  if(resize||!layout)measure(w,h,dpr)
  const {left,top,focus,width}=layout
  const vh=Math.min(innerHeight,h),mid=vh*.5,unit=Math.min(vh,w)
  const arrive=smooth(2.02,3.04,now)
  const mobile=w<=800
  const release=mobile?smooth(3.33,4.54,now):smooth(3.43,duration,now)
  const show=smooth(mobile?4.31:3.88,4.93,now)
  skip.style.opacity=1-smooth(3.52,3.88,now)
  skip.style.pointerEvents=now<3.88?'auto':'none'
  const delta=Math.max(0,now-hitAt)
  const kick=Math.sin(delta*18)*Math.exp(-delta*7)
  const size=Math.min(1.05,vh*.37/width)*(.45+.55*arrive-.094*kick)
  const zoom=size+(1-size)*release
  const tx=(w*.5-left)*(1-release)
  const ty=(mid-top+vh*.15*(1-arrive))*(1-release)+release*Math.sin(time*1.35)*8
  device.style.transform=`perspective(1400px) translate3d(${tx}px,${ty}px,0) rotateZ(${(9+x*5)*release-13*(1-arrive)}deg) rotateY(${(-17+x*24)*release+48*(1-arrive)}deg) rotateX(${(6-y*14)*release+18*(1-arrive)}deg) scale(${zoom})`
  device.style.opacity=smooth(2.06,2.77,now)
  hero.style.setProperty('--show',show)
  headerEl.style.opacity=smooth(3.95,4.93,now)
  if(now>=hitAt&&!wasHit){
   wasHit=true;connect(true,true);client?.activate()
  }
  const wake=smooth(hitAt,3.84,now)
  if(wake>0){
   const radius=720*wake*width/390
   screen.style.setProperty('--shade',1-wake)
   screen.style.setProperty('--mask',`radial-gradient(circle at 50% 24.2%, transparent ${radius*.72}px,black ${radius}px)`)
  }
  if(now>2.65)backdrop(state)
  else{
   const base=$('#art').getContext('2d')
   base.fillStyle='#030907';base.fillRect(0,0,w*dpr,h*dpr)
  }
  $('#art').style.opacity=smooth(2.65,4.54,now)
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.clearRect(0,0,w,h)
  fx(w,vh,unit,now,mid+focus*size,width*size,release)
  return true
 }
 if(!paused&&!location.hash&&!scrollY&&!visited)play()
 else{
  skip.hidden=film.hidden=true
  connect(true,true);client?.activate()
  if(!paused&&!location.hash&&visited){
   device.querySelector('.phone').animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:480})
  }
 }
 return {frame,get playing(){return playing}}
}

// Sample each half of the public mark by arc length. Each strand ends on that exact outline.
function weave(c){
 const outline='M43.08 1.46A5 5 0 0 1 51.62 5L51.62 35.57L10.82 76.37A2.8 2.8 0 0 0 10.82 80.33L41.62 111.13L41.62 96.77L23.28 78.44L30.35 71.36L51.62 92.63L51.62 123.2A5 5 0 0 1 43.08 126.74L3.75 87.4A12.8 12.8 0 0 1 3.75 69.3L41.62 31.43L41.62 17.07L0 58.69L0 44.55ZM72.75 126.74A5 5 0 0 1 64.22 123.2L64.22 92.63L105.02 51.83A2.8 2.8 0 0 0 105.02 47.87L74.22 17.07L74.22 31.43L92.55 49.76L85.48 56.84L64.22 35.57L64.22 5A5 5 0 0 1 72.75 1.46L112.09 40.8A12.8 12.8 0 0 1 112.09 58.9L74.22 96.77L74.22 111.13L115.84 69.51L115.84 83.65ZM57.92 49.1C57.92 57.8 64.68 64.1 74.02 64.1C64.68 64.1 57.92 70.4 57.92 79.1C57.92 70.4 51.16 64.1 41.82 64.1C51.16 64.1 57.92 57.8 57.92 49.1Z'
 const svg=new Path2D(outline)
 const halves=outline.slice(1).split('M').slice(0,2).map(d=>{
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d','M'+d)
  const length=path.getTotalLength()
  return Array.from({length:241},(_,i)=>{
   const p=path.getPointAtLength(length*i/240)
   return [p.x-57.92,p.y-64.1]
  })
 })
 const {sin,cos,PI}=Math,tau=PI*2
 const clamp=v=>Math.min(1,Math.max(0,v))
 const ease=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
 const mix=(a,b,t)=>a+(b-a)*t
 const seed=i=>.5+.5*sin(i*458.239+47)*cos(i*123.71)
 function glow(x,y,r,color,alpha,h=1){
  if(alpha<=0)return
  c.save();c.translate(x,y);c.scale(1,h)
  const g=c.createRadialGradient(0,0,0,0,0,r)
  g.addColorStop(0,color);g.addColorStop(.24,color+'72');g.addColorStop(.6,color+'20');g.addColorStop(1,color+'00')
  c.fillStyle=g;c.globalAlpha=clamp(alpha);c.fillRect(-r,-r,r*2,r*2);c.restore()
 }
 function bead(x,y,r,color,alpha){
  c.globalAlpha=clamp(alpha);c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function braid(w,h,u,t,size){
  const n=w>760?34:24
  const curl=ease(0,1.66,t)
  for(let k=0;k<2;k++){
   const sign=1-k*2
   const dye=c.createLinearGradient(-w*.5,0,w*.5,0)
   ;(k?['#076a83','#2fd6be','#9affd1','#b9ffdf','#24bb89']:['#1da380','#9affe2','#9fffc9','#5debc9','#117c75']).forEach((col,i)=>dye.addColorStop(i/4,col))
   for(let j=0;j<n;j++){
    const f=j/(n-1)-.5
    const bright=j%8===1
    let hx=0,hy=0
    const head=Math.floor(240*((.27+t*.54+seed(j)*.68)%1))
    c.beginPath()
    for(let i=0;i<=240;i++){
     const a=i/240
     const phase=t*3.1-a*8+f*.7+k*1.35
     const sweep=ease(.03+.52*a+.17*f,1.14+.52*a+.14*f,t)
     const flow=sin(a*5.2+t*1.68+k*2.7)
     const twist=sin(sweep*PI)
     const [lx,ly]=halves[k][i]
     const solid=ease(.52,1,sweep)
     const angle=a*tau+f*.7+t*2.35
     const px=sign*((a-.5)*w*1.23+u*(.21*sin(phase)+.12*f*cos(phase*1.2)))
     const py=sign*u*(.21*flow+.107*sin(phase)+f*(.21+.18*cos(a*8-t*2.5))+.14*(a-.5))
     const X=mix(px,lx*size*solid,sweep)+sign*u*.29*twist*cos(angle)
     const Y=mix(py,ly*size*solid,sweep)+sign*u*.22*twist*sin(angle)
     c.lineTo(X,Y)
     if(i===head){hx=X;hy=Y}
    }
    const alpha=(1-ease(1.34,1.78,t))*(bright?.72:.12+seed(j)*.23)*(1-.55*curl)
    c.lineWidth=bright?1.45:.73;c.strokeStyle=dye;c.globalAlpha=alpha;c.stroke()
    if(bright){
     c.globalAlpha=alpha*.085;c.lineWidth=10;c.stroke()
     glow(hx,hy,18,'#66ffcd',alpha)
     bead(hx,hy,1.7,'#eaffff',alpha*2)
    }
   }
  }
 }
 function sign(size,t,alpha){
  c.save();c.scale(size,size);c.translate(-57.92,-64.1)
  c.globalCompositeOperation='source-over'
  c.globalAlpha=alpha
  const shine=(t-1.42)*145-18
  const finish=c.createLinearGradient(-18,10,120,115)
  ;['#effff9','#64f7c1','#14775f','#a6ffdc','#f3fffb','#60e4bc','#29a286'].forEach((col,i)=>finish.addColorStop(i/6,col))
  c.fillStyle='#13594b'
  c.save();c.translate(0,1.5);c.fill(svg);c.restore()
  c.shadowBlur=22;c.shadowColor='#45f8bb70'
  c.fillStyle=finish;c.fill(svg);c.shadowBlur=0
  c.lineWidth=.68;c.strokeStyle='#cffff0';c.stroke(svg)
  c.clip(svg)
  const beam=c.createLinearGradient(shine-32,0,shine+32,24)
  beam.addColorStop(0,'#ffffff00');beam.addColorStop(.43,'#ffffffdd');beam.addColorStop(.55,'#ffffff44');beam.addColorStop(1,'#ffffff00')
  c.fillStyle=beam;c.fillRect(-2,-2,121,136)
  c.restore()
 }
 return (w,h,u,t,target,phoneWidth,release)=>{
  const snap=Math.pow(clamp((t-2.49)/.63),2.7)
  const bend=ease(2.07,2.52,t)
  const hit=Math.max(0,t-3.12)
  const fade=1-ease(3.12,3.23,t)
  const size=mix(u*.00275*(.93+.07*ease(1.15,1.92,t)+.25*bend),phoneWidth*.00094,snap)
  const cy=mix(h*.5+u*.06*bend,target,snap)
  c.save()
  c.globalCompositeOperation='lighter'
  glow(w*.46,h*.42,u*.95,'#0d684e',.47*(1-release))
  glow(w*.63,h*.61,u*.78,'#07665f',.36*(1-release))
  c.translate(w*.5,cy)
  const grip=ease(.8,1.61,t)
  glow(0,0,u*.43,'#28b881',.28*grip*fade)
  for(let i=0;i<195;i++){
   const a=i*2.39996+.05*t
   const r=(.095+seed(i+2)*.81)*(1-.42*grip+.18*hit)*u
   bead(cos(a)*r*1.75,sin(a)*r,.45+seed(i)*.83,'#b3ffdf',(.27+.22*sin(t*2+i))*(1-release))
  }
  if(t<1.78)braid(w,h,u,t,size)
  const aura=ease(.62,1.73,t)*(1-ease(2.15,2.8,t))
  if(aura>0)for(let i=0;i<13;i++){
   const a=t*.64+i*.26
   const radius=u*(.236+i*.005+.013*cos(a*3))
   c.globalAlpha=aura*(.12+.05*sin(i))
   c.lineWidth=i===5?1.4:.65;c.strokeStyle='#78efcf'
   c.beginPath();c.ellipse(0,0,radius,radius*(.86+.065*cos(a)),a,0,tau);c.stroke()
   const X=radius*cos(a*2.2),Y=radius*sin(a*2.2)*.9
   glow(X,Y,7,'#81ffde',aura*.7)
   bead(X,Y,1.3,'#dafff9',aura)
  }
  if(t>1.08&&fade>0){
   const alpha=ease(1.08,1.66,t)*fade
   glow(0,0,u*.17,'#79ffdc',alpha*.52)
   const flow=1-ease(1.48,1.92,t)
   glow(0,0,u*.41,'#9bffdf',alpha*flow,.03)
   if(snap>0&&snap<1){
    for(let i=4;i>0;i--){
     c.save();c.translate(0,(h*.5-cy)*i*.052)
     sign(size+i*.16*snap,t,.1*(1-i*.17));c.restore()
    }
   }
   sign(size,t,alpha)
  }
  c.restore()
  if(hit>0&&hit<1.42){
   c.save();c.globalCompositeOperation='lighter'
   c.translate(w/2,target)
   const fall=Math.exp(-6*hit)
   glow(0,0,u*.56,'#5bf9bb',fall)
   glow(0,0,w*.46,'#afffe7',fall,.045)
   for(let i=0;i<3;i++){
    const p=clamp((hit-i*.074)/1.07)
    if(p===0)continue
    c.globalAlpha=(1-p)**3*.85
    c.strokeStyle='#8fffd0';c.lineWidth=(1-p)*2.1
    c.beginPath();c.arc(0,0,phoneWidth*.15+(1-(1-p)**2)*u*(.68-i*.1),0,tau);c.stroke()
   }
   for(let i=0;i<132;i++){
    const a=2.4*i,r=u*(.1+.61*seed(i))*(1-Math.exp(-4.3*hit))
    const speed=u*.14*fall
    c.globalAlpha=seed(i+23)*(1-ease(.07,.89,hit))
    c.lineWidth=1.3;c.strokeStyle='#93ffd8';c.beginPath()
    c.moveTo(r*cos(a),r*sin(a));c.lineTo((r+speed)*cos(a),(r+speed)*sin(a));c.stroke()
   }
   c.restore()
  }
 }
}
