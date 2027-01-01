window.mountGuide=()=>{
 const root=prefix+'premium/'+(en?'en.html':'index.html')
 const toc=$('.toc')
 $('.quick').insertAdjacentHTML('beforeend',`<a href="${root}">NEIX Premium →</a>`)
 function insert(id,label,paragraphs,example,before='test'){
  const section=document.createElement('section')
  section.id=id
  section.innerHTML=`<h2>${label}</h2>${paragraphs.map(p=>`<p>${p}</p>`).join('')}`+(example?block(example[0],'code-'+id):'')
  if(example)section.querySelector('pre').textContent=example[1]
  document.getElementById(before).before(section)
 }
 insert('start',t('Быстрый старт','Quick start'),[
  t('Для обычной подписки достаточно HTTPS-ссылки. Проверьте ответ в NEIX, добавьте кнопку импорта и запасной QR. Сравните результат с другим клиентом.','A basic subscription only needs an HTTPS link. Test the response in NEIX, add an import button and a fallback QR, then compare it with another client.'),
  t('Для оформления и рассылок откройте Premium. Подтвердите TXT-запись домена подписки и назначьте его проекту. Домен кабинета одного сервиса относится к этому же проекту.','For themes and campaigns open Premium. Verify the subscription host using a DNS TXT record and assign it to a project. Use the same project for the portal of that service.'),
  `<a href="${root}#panel">${t('Посмотреть демо панели','Try the dashboard')} →</a>`
 ],null,'remnawave')
 insert('crypt5','Crypt5',[
  t('Crypt5 упаковывает адрес подписки в ссылку для NEIX. В Premium откройте инструмент Crypt5 или создайте ссылку в своём серверном коде. Передайте результат как есть, без повторного кодирования.','Crypt5 wraps a subscription URL in a NEIX link. Use the Premium Crypt5 tool or the SDK on your own backend. Pass the result directly without encoding it again.'),
  t('Ссылка по-прежнему даёт доступ к подписке. Не записывайте её в журналы и не публикуйте QR. Для отзыва перевыпустите исходную подписку у себя.','The link still grants access. Keep it out of logs and public QR codes. Reissue the source subscription to revoke access.')
 ],['Node.js · ESM',`import { crypt5 } from 'neix-sdk'
const link = crypt5('https://sub.example.org/your-path/DEMO_SUB_ID')`],'premium')
 insert('profiles',t('Настройка приложения','Connection profiles'),[
  t('В «Конфигурации» выберите домен и создайте профиль подключения. Ограничьте его платформой, типом сети или версией. Для общих параметров используйте выключенный шаблон без условий.','In Configuration select the subscription domain and add a connection profile. Narrow it by platform, network or version. Shared options can use a disabled template without filters.'),
  t('Проверьте тайм-аут пинга, переключение сервера и DNS в симуляторе. Сначала опубликуйте профиль для пилотной группы. Клиент проверяет разрешения отдельно для каждого параметра.','Check the ping timeout, server switching and DNS in the simulator. Start with a pilot group. Each option has its own permission check.'),
  t('В Studio настройте тему и логотип. Опубликованная тема выбранного провайдера применяется в открытом клиенте без ручного обновления подписки.','Set up your theme and logo in Studio. The active provider theme updates in an open client without a manual refresh.')
 ])
 insert('apps',t('Правила приложений','App routing'),[
  t('Выберите «Конфигурация → Маршрутизация → Приложения». Нужен TUN на Android, Android TV или Windows с актуальной службой NEIX. Для Android указывайте имя пакета, для Windows — имя файла .exe без пути.','Open Configuration → Routing → Applications. Use TUN on Android, Android TV or Windows with an up-to-date NEIX service. Use Android package IDs or Windows .exe names without paths.'),
  t('Смешанный режим позволяет закрепить отдельные правила. Рекомендательный оставляет все правила доступными для изменения. Фиксированный закрепляет весь список. Пользователь сам включает набор и может добавить другие приложения.','Mixed mode pins selected rules. Suggested mode allows editing every rule. Fixed mode locks the list. Users activate a preset themselves and can add more apps.'),
  t('Прямой маршрут требует подтверждения. Он не отменяет явную защиту через VPN. При общем прямом выходе оставьте хотя бы одно приложение в туннеле. Для повторного применения клиент проверит набор при возврате к подписке.','Direct routes require confirmation and cannot override explicit VPN protection. With a direct default keep at least one app in the tunnel. Returning to a subscription revalidates the preset.'),
  `<a href="${root}?tab=apps#panel">${t('Симулятор в демопанели','Try the simulator')} →</a>`
 ],[t('Один элемент appPresets','One appPresets entry'),JSON.stringify({id:'plus-android',name:'Plus',platform:'android',plans:['plus'],mode:'mixed',defaultRoute:'inherit',rules:[{app:'com.google.android.youtube',route:'proxy',locked:true},{app:'org.telegram.messenger',route:'proxy'},{app:'org.example.bank',route:'direct'}]},null,2)])
 insert('auto',t('Группы по тарифу','Server groups by plan'),[
  t('Для разных тарифов одного домена создайте отдельные группы. Используйте исходные названия узлов из подписки без дублей. Порядок задаётся провайдером или определяется по задержке.','Create separate groups for plans on the same host. Use unique, original subscription node names. Choose provider order or latency.'),
  t('Код тарифа задаётся в HTTP-ответе подписки. Возвращайте одно значение с точным регистром. Группа не добавляет доступ к серверам, которых нет в подписке. Без кода доступны общие группы.','Return one case-sensitive plan code in the subscription response. Groups cannot grant access to absent servers. Without a code only general groups apply.')
 ],[t('Ответ подписки','Subscription response'),'X-Neix-Plan: plus'])
 insert('campaigns',t('Рассылки и автоматизация','Campaigns and automation'),[
  t('В разделе «Рассылки по устройствам» укажите домен, платформу, версию клиента и срок окончания. Проверьте размер аудитории и предпросмотр. Для этих рассылок подключать Connect не обязательно.','In Device campaigns choose the domain, platform, client version and expiry range. Check the preview and audience count. Device campaigns can work without Connect.'),
  `<a href="${root}?tab=campaigns#panel">${t('Пример рассылки','Campaign demo')} →</a>`,
  t('Настройте расписание, тихие часы и условия следующего шага. После изменения фильтров повторите проверку. Push зависит от разрешений ОС и доступной службы. Приём запроса не подтверждает показ.','Set the schedule, quiet hours and follow-up conditions. Preview again after adjusting filters. Push delivery depends on OS permissions and the available transport. Acceptance does not prove display.'),
  t('Для персональных событий кабинета используйте Connect. Храните идентификатор события для повторной отправки того же содержимого, проверяйте подпись вебхука и не создавайте повторное событие при синхронизации прочтения.','Use Connect for account events. Reuse an event ID only with identical contents, verify webhook signatures and avoid echoing read receipts.')
 ])
 insert('sdk','SDK · REST API',[
  t('Скачайте архив SDK в Premium и сверьте SHA-256. Установите его на сервере. Используйте отдельный ключ с правом profiles. Для профилей с адресацией по HWID дополнительно требуется devices.','Download the SDK from Premium and verify SHA-256. Install on the backend. Use a separate key with the profiles scope. HWID targeting also requires devices.'),
  t('SDK 0.22.0 поддерживает наборы приложений. При прямых GET и POST передавайте X-Neix-App-Routing со значением 2. Сначала получите текущую версию. При 409 перечитайте настройки и проверьте изменения. Пропущенное поле appPresets сохраняет список, пустой массив очищает.','SDK 0.22.0 supports app presets. For direct GET and POST set X-Neix-App-Routing to 2. Read the current version first. On 409 reload and review changes. Omitting appPresets preserves the list. An empty array clears it.'),
  `<a href="https://premium.neix.cc/docs">${t('Полный справочник SDK в кабинете','Full SDK reference in Premium')} ↗</a>`
 ],['Node.js · ESM',`import { NeixPremium } from 'neix-sdk'
const api = new NeixPremium({
  apiKey: process.env.NEIX_PREMIUM_KEY,
  providerId: process.env.NEIX_PREMIUM_PROVIDER_ID
})
const state = await api.connectionProfiles(process.env.NEIX_DOMAIN_ID)
if (state.requiresDevices || state.rights.appPresets !== 'apply') {
  throw Error('Check the key and profile permissions')
}`])
 insert('rest',t('Чтение через REST','Read via REST'),[
  t('Пример выполняется на сервере провайдера. Подставьте ID проверенного домена и переменные окружения. Не передавайте ключ через URL.','Run this on the provider backend. Configure environment variables with the verified domain ID. Never put the key in a URL.')
 ],['HTTP · GET',`GET /api/sdk/v1/premium/domains/{domainId}/profiles HTTP/1.1
Host: premium.neix.cc
Authorization: Bearer {apiKey}
X-Neix-Provider: {providerId}
X-Neix-Workspace: provider
X-Neix-App-Routing: 2`])
 insert('plugin','Rezeis / Reiwa',[
  t('Обновите совместимую пару хостов, worker и бота. Сохраните резервные копии. В Rezeis откройте «Расширения → Официальные расширения → NEIX Premium».','Update compatible hosts, worker and bot. Back up your service. In Rezeis open Extensions → Official extensions → NEIX Premium.'),
  t('Загрузите официальный .rzx. Сверьте обе подписи, хеш и разрешения. Подключите Premium, выберите проект и проверенный кабинет. Доступ к функциям зависит от оплаченного тарифа и прав парного ключа.','Upload the official .rzx. Verify both signatures, checksum and permissions. Connect Premium and select the project and verified portal. Features depend on your paid plan and paired key scopes.'),
  t('Перед заменой проверьте активные сессии и расписания. Отключение завершает сеансы и отменяет запланированные отправки. Сохраните данные, загрузите обновление и подтвердите возобновление подключения. Проверьте синхронизацию.','Review sessions and scheduled campaigns before an upgrade. Disabling ends sessions and cancels scheduled sends. Keep data, upload the update, confirm resumption and check synchronization.'),
  '<a href="https://github.com/dizzzable/rezeis/releases/latest">'+t('Выпуски Rezeis','Rezeis releases')+' ↗</a>'
 ])
 insert('trouble',t('Диагностика','Troubleshooting'),[
  t('Нет набора приложений? Сверьте платформу, режим TUN, код тарифа и разрешения в инспекторе. Проверьте, остались ли приложения внутри VPN после объединения с личными правилами.','No app preset? Check platform, TUN mode, plan code and grants in the inspector. Verify at least one application remains inside VPN after merging with personal rules.'),
  t('Кабинет просит войти? Проверьте адрес, принадлежность доменов одному проекту и подтверждение главного устройства. Для обычного входа используйте доступные способы провайдера.','Prompted to sign in? Verify the portal, that both hosts belong to one project, and the primary device approval. Regular login uses the provider’s own authentication.'),
  t('После обновления плагина запустите «Проверить настройки». Сверьте состояние worker и два последних цикла. При ошибке сначала проверьте доступность API и срок ключа.','After updating the plugin run Check settings. Inspect the worker and two recent cycles. Check API reachability and key expiry before changing permissions.')
 ])
 const all=[...document.querySelectorAll('article section[id]')]
 toc.replaceChildren()
 const search=document.createElement('input')
 search.type='search';search.placeholder=t('Найти в документации','Search docs')
 search.setAttribute('aria-label',search.placeholder)
 search.className='guide-search'
 const results=document.createElement('output');results.className='guide-count'
 toc.before(search,results)
 const titles=all.map(section=>{
  const a=document.createElement('a')
  a.href='#'+section.id;a.textContent=section.querySelector('h2').textContent
  toc.append(a)
  return {section,a}
 })
 const norm=s=>s.toLowerCase().replaceAll('ё','е')
 function filter(){
  const q=norm(search.value.trim())
  let count=0
  for(const {a,section} of titles){
   const ok=!q||norm(section.id+' '+section.textContent).includes(q)
   a.hidden=section.hidden=!ok
   if(ok)count++
  }
  results.textContent=q?(count?t('Разделов · ','Sections · ')+count:t('Ничего не найдено','No results')):''
 }
 search.oninput=filter
 search.onkeydown=e=>{
  if(e.key==='Escape'){search.value='';filter()}
  if(e.key==='Enter'){const a=toc.querySelector('a:not([hidden])');if(a)a.click()}
 }
 function reveal(){
  const section=document.getElementById(location.hash.slice(1))
  if(!section)return
  if(section.hidden){search.value='';filter()}
  document.fonts.ready.then(()=>section.scrollIntoView({behavior:'instant'}))
 }
 addEventListener('hashchange',reveal);reveal()
 const current=new IntersectionObserver(rows=>{
  for(const r of rows)if(r.isIntersecting)for(const {a,section} of titles){
   if(section===r.target)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
  }
 },{rootMargin:'-8% 0px -65% 0px'})
 for(const {section} of titles)current.observe(section)
 window.neixDemo.language($('.lang'))
 window.neixDemo.floating([['#guide','↑'],[root,'Premium'],[prefix+'download/'+(en?'en.html':'index.html'),t('Скачать','Download')]])
}
