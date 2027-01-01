;(()=>{
 const {t,language,floating}=window.neixDemo
 const en=document.documentElement.lang==='en'
 const page=document.body.dataset.page
 const file=en?'en.html':'index.html'
 const target=slug=>'../'+(slug?slug+'/':'')+file
 const head=document.querySelector('.sub-bar')
 const nav=[['',t('Клиент','Client')],['premium','Premium'],['docs',t('Документация','Docs')],['changelog',t('Обновления','Updates')],['download',t('Скачать','Download')]]
 head.innerHTML=`<a href="${target('')}"><img class="brand" alt="NEIX" src="../assets/brand.svg"></a>
 <nav id="subnav">${nav.map(([key,label])=>`<a href="${target(key)}" ${key===page?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
 <a class="lang" href="${en?'index.html':'en.html'}">${t('EN','RU')}</a>
 <a class="pill-cta" href="https://premium.neix.cc/" target="_blank" rel="noopener noreferrer">${t('Вход в Premium','Premium login')} ↗</a>
 <button aria-controls="subnav" aria-expanded="false" class="sub-menu" aria-label="${t('Меню','Menu')}">☰</button>`
 const menu=head.querySelector('button')
 const toggle=visible=>{menu.setAttribute('aria-expanded',visible);head.classList.toggle('expanded',visible)}
 menu.onclick=()=>toggle(!head.classList.contains('expanded'))
 window.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
 document.querySelector('.sub-foot').innerHTML=`<a href="${target('')}"><img class="brand" alt="NEIX" src="../assets/brand.svg"></a>${nav.slice(1).map(([key,label])=>`<a href="${target(key)}">${label}</a>`).join('')}<a href="https://github.com/dizzzable/neix">GitHub ↗</a>`
 language(head.querySelector('.lang'))
 if(page==='premium')return
 const data=window.NEIX_RELEASE
 if(!data)return
 const main=document.querySelector('main')
 const repo='https://github.com/dizzzable/neix/releases'
 const icon=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/></svg>`
 if(page==='download'){
  const systems=[
   ['Windows','Windows 10 / 11 · x64',[['x64-setup.exe',t('Установщик','Setup')],['x64-setup-offline.exe',t('Офлайн','Offline')]],t('Откройте EXE. Для системы без WebView2 и с нестабильным интернетом выберите офлайн-установщик.','Run the EXE. For systems without WebView2 and limited connectivity, choose the offline installer.')],
   ['Android','Android 7+ · Phone / TV',[['android_universal.apk','Universal APK']],t('Один APK для телефона, планшета и телевизора. Откройте файл и подтвердите установку в Android.','One APK for phones, tablets and TVs. Open the file and confirm installation in Android.')],
   ['macOS','macOS 13+ · DMG',[['aarch64.dmg','Apple Silicon'],['x64.dmg','Intel']],t('В меню Apple → «Об этом Mac» проверьте процессор. Откройте подходящий DMG и перенесите NEIX в «Программы».','Check your chip under Apple → About This Mac. Open the matching DMG and drag NEIX into Applications.')],
   ['Linux','Linux · x64',[['amd64.AppImage','AppImage'],['amd64.deb','DEB'],['rpm','RPM']],t('Для Debian и Ubuntu выберите DEB, для Fedora — RPM. Для AppImage разрешите запуск в свойствах файла.','Use DEB for Debian or Ubuntu, RPM for Fedora. For AppImage enable execution in file properties.')]
  ]
  const ua=navigator.userAgent
  const os=/Android/i.test(ua)?1:/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?-1:/Win/.test(ua)?0:/Mac/.test(ua)?2:/Linux/.test(ua)?3:-1
  main.innerHTML=`<div class="page-title"><div class="kicker">NEIX　/　v${data.version}</div><h1>${t('Скачать NEIX','Download NEIX')}</h1><p>${t('Бесплатный клиент. Для подключения добавьте подписку своего провайдера.','Free client. Add a subscription from your provider to connect.')}</p></div>
  <div class="platform-list">${systems.map(([name,small,files,guide],i)=>`<section id="${name.toLowerCase()}" class="platform-card ${i===os?'preferred':''}"><div class="lab-label">${small}${i===os?`<span>${t('Ваше устройство','Your device')}</span>`:''}</div><h2>${name}</h2><p>${guide}</p><div class="actions">${files.map(([suffix,label])=>`<a class="pill-cta" href="${data.assets[suffix]}">${label} ${icon}</a>`).join('')}${i===1?`<button class="show-qr">QR</button>`:''}</div></section>`).join('')}</div>
  <p class="after-links"><a href="${repo}/download/v${data.version}/SHA256SUMS">SHA256SUMS ↗</a>　<a href="${target('changelog')}">${t('Что нового','What’s new')} →</a></p>
  <dialog><button aria-label="${t('Закрыть','Close')}">×</button><h3>NEIX · Android</h3><img alt="QR Android APK" src="../assets/apk.svg?v=${data.version}"><a href="${data.assets['android_universal.apk']}">Universal APK</a></dialog>`
  const qr=main.querySelector('dialog')
  main.querySelector('.show-qr').onclick=()=>qr.showModal()
  qr.querySelector('button').onclick=()=>qr.close()
 }else{
  main.innerHTML=`<div class="page-title"><div class="kicker">NEIX　/　${t('Релизы','Releases')}</div><h1>${t('Что нового','What’s new')}</h1><p>${t('Последние стабильные выпуски. Полный список изменений доступен на GitHub.','Recent stable releases. See GitHub for full release notes.')}</p></div><div class="log-list"></div><p class="after-links"><a href="${repo}">${t('Все версии','All releases')} ↗</a></p>`
  const summaries={'v0.9.6':'Android background updates · Provider app rules · Account sign-in · Performance','v0.9.5':'Privacy center · Android recovery · NEIX DPI · Subscription profiles','v0.9.4':'Smart server selection · Diagnostics · Automatic themes','v0.9.3':'Connection checks · Routing · Interface','v0.9.2':'Fixes and NEIX Connect pilot','v0.9.1':'Portal and notifications'}
  data.notes.forEach(({tag,date,summary},i)=>{
   const article=document.createElement('article')
   article.id=tag
   article.style.animationDelay=i*.065+'s'
   article.innerHTML=`<div><time></time><h2></h2></div><p></p><a href="${repo}/tag/${tag}">${t('Подробнее','Details')} ↗</a>`
   article.querySelector('time').textContent=(i?'':t('Текущая · ','Latest · '))+date
   article.querySelector('h2').textContent=tag
   article.querySelector('p').textContent=en?summaries[tag]||'Release notes on GitHub':summary||'Описание на GitHub'
   main.querySelector('.log-list').append(article)
  })
 }
 floating([['#top','↑'],[target('docs'),t('Помощь','Help')],[target('download'),t('Скачать','Download')]])
})()
