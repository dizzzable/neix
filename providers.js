'use strict'
const en=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='en'
const t=(ru,eng)=>en?eng:ru
const home=(en?'en.html':'index.html')+'#top'
document.documentElement.lang=t('ru','en')
document.title='NEIX · '+t('Документация для провайдеров','Provider documentation')
const text=t('Скопировать','Copy')
const sections=[
 ['remnawave','Remnawave'],['3x-ui','3x-ui'],['button',t('Кнопка импорта','Import button')],
 ['headers',t('Заголовки','Headers')],['premium','Premium · Connect'],['test',t('Проверка','Testing')]
]
const portal='https://premium.neix.cc/'
const link=(address,label)=>`<a href="${address}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const steps=list=>`<ol>${list.map(item=>`<li>${item}</li>`).join('')}</ol>`
const section=(i,body)=>`<section id="${sections[i][0]}"><h2>${sections[i][1]}</h2>${body}</section>`
const block=(title,id)=>`<div class="snippet"><div><span>${title}</span><button data-source="${id}" aria-live="polite">${text}</button></div><pre tabindex="0" id="${id}"></pre></div>`
const start=t('Подключите NEIX','Integrate NEIX')
const provider=t('Провайдерам','For providers')
document.querySelector('#guide').innerHTML=`
<div class="top"><div class="wrap"><a href="${home}"><img class="brand" alt="NEIX" src="assets/brand.svg"></a>
<a class="lang" href="?lang=${en?'ru':'en'}">${en?'RU':'EN'}</a>
${link(portal,t('Вход в Premium','Premium login'))}</div></div>
<main class="wrap">
<aside><a class="back" href="${home}">← ${t('На главную','Home')}</a>
<div class="kicker">${provider}</div>
<div class="toc">${sections.map(([key,title])=>`<a href="#${key}">${title}</a>`).join('')}</div>
</aside>
<article>
<h1>${start}</h1>
<p class="lead">${t('Выберите панель, настройте выдачу подписки и добавьте кнопку импорта в кабинет или бот. Обычные подписки работают без Premium и SDK.','Choose your panel, configure the subscription response and add an import button to your portal or bot. Basic subscriptions work without Premium or the SDK.')}</p>
<div class="quick"><a href="#remnawave">Remnawave ↓</a><a href="#3x-ui">3x-ui ↓</a></div>

${section(0,steps([
 t('Откройте Subscription Response Rules (SRR) и сохраните копию настроек. Сначала проверьте, как обрабатывается запрос NEIX. Если формат уже подходит, переходите к <a href="#button">кнопке импорта</a>.','Back up your Subscription Response Rules (SRR). Check how NEIX requests are handled. If the current format works, skip to the <a href="#button">import button</a>.'),
 t('Выберите один вариант ниже. Base64 подходит для списка серверов, JSON сохраняет готовую конфигурацию Xray с маршрутами и балансировщиками.','Choose one option below. Base64 is for server lists. JSON preserves full Xray configurations with routes and balancers.'),
 t('Вставьте один объект в массив <code>rules</code> или обновите существующее правило NEIX. Обязательные проверки доступа и HWID оставьте выше. Общее правило и fallback должны идти ниже. Сохраните нужное шифрование и свой шаблон.','Insert one object in the <code>rules</code> array or update the existing NEIX rule. Keep access and device checks above it and general matches below it. Preserve required encryption and custom templates.')
])+`<div class="formats"><button aria-pressed="true">XRAY_BASE64</button><button aria-pressed="false">XRAY_JSON</button></div>
${block(t('Объект правила SRR','SRR rule object'),'rule')}
<p>${t('Срабатывает первое совпадение. В тестере SRR проверьте оба запроса и один другой клиент, чтобы убедиться, что его ответ не изменился. Версию в условие добавлять не нужно.','The first matching rule wins. In the SRR tester, try both requests below, then check another client to ensure its response is unchanged. Keep version numbers out of the rule.')}</p>
${block(t('Тестовый запрос Android','Android test request'),'ua')}
<p>${t('Повторите с','Repeat with')} <code>NEIX/${window.NEIX_RELEASE.version}/Windows</code>. ${link('https://docs.rw/learn-en/routing-rules/',t('Справочник SRR','SRR reference'))}</p>`)}
${section(1,steps([
 t('В настройках подписки проверьте, что включён сервер подписок (<code>subEnable</code>). Определите его публичный HTTPS-домен, порт и путь <code>subPath</code>. Настраивайте адрес выдачи подписки отдельно от входа администратора.','In subscription settings, check that the subscription server is enabled (<code>subEnable</code>). Identify its public HTTPS hostname, port and <code>subPath</code>. Use the subscription endpoint separately from your admin login.'),
 t('Включите нужные входящие подключения и тестового клиента. В карточке клиента проверьте Sub ID. Для нескольких серверов одного абонента используйте одинаковый Sub ID. У разных абонентов идентификаторы должны различаться.','Enable the relevant inbounds and a test client. Check the client’s Sub ID. Reuse it across that subscriber’s servers. Keep each subscriber’s ID distinct.'),
 t('Скопируйте персональную ссылку обычной подписки из панели. Начните со списка ссылок Base64 (<code>subEncrypt</code>). Путь зависит от установки. Если используется обратный прокси, сохраните путь и заголовки ответа.','Copy the standard per-client subscription URL from your panel. Start with the Base64 list (<code>subEncrypt</code>). Paths vary by installation. A reverse proxy must preserve the path and response headers.'),
 t('Откройте ссылку через «+» в NEIX. Если в браузере видна HTML-страница, это нормально. Сам клиент должен получить список, без параметров <code>?html=1</code> или <code>?view=html</code>. Для JSON используйте отдельную JSON-ссылку панели и проверьте все серверы.','Use + in NEIX to import the URL. A browser may show an HTML page. The client should receive a list, without <code>?html=1</code> or <code>?view=html</code>. For JSON use the separate panel-generated JSON URL and verify all nodes.')
])+block(t('Пример структуры URL','Example URL structure'),'path')+`<p>${t('Замените домен, путь и идентификатор значениями из своей панели. В старых версиях названия полей могут отличаться.','Replace the domain, path and identifier with your panel values. Field names may differ on older versions.')} ${link('https://github.com/MHSanaei/3x-ui/blob/main/docs/content/docs/en/config/subscription.mdx',t('Подписки 3x-ui','3x-ui subscriptions'))}</p>`)}
${section(2,`<p>${t('Передайте персональный HTTPS-адрес целиком. Кодируйте его один раз, включая путь и параметры. После нажатия NEIX покажет окно подтверждения.','Pass the full personal HTTPS URL. Encode it once, including its path and query. NEIX asks the user to confirm the import.')}</p>
<div class="generator">
<h3>${t('Соберите кнопку','Build a button')}</h3>
<p>${t('Используйте тестовую ссылку. Адрес обрабатывается в этом окне, без запроса к серверу. QR и готовый HTML содержат ссылку целиком.','Use a test link. Processing stays in this tab without a server request. The QR and generated HTML contain the complete link.')}</p>
<label>HTTPS URL<input id="suburl" type="url" autocomplete="off" spellcheck="false" maxlength="2048" placeholder="https://sub.example.org/feed/DEMO"/></label>
<div class="quick"><button id="generate">${t('Создать кнопку','Generate button')}</button><button id="erase">${t('Очистить','Clear')}</button></div>
<p role="status" id="feedback"></p>
<div id="generated" hidden>
${block(t('Ссылка','Deep link'),'encoded')}
${block('HTML','html-code')}
<div class="generated-qr"></div>
<a class="download-qr" download="neix-import.svg">${t('Скачать QR-код','Download QR code')}</a>
</div></div>
${block(t('Ссылка на тестовых данных','Sample deep link'),'deeplink')}
<p>${t('Добавьте в кабинет контейнер <code>&lt;div id="apps"&gt;&lt;/div&gt;</code>. Переменная <code>subscriptionUrl</code> должна содержать ссылку этого пользователя, полученную от сервера.','Add <code>&lt;div id="apps"&gt;&lt;/div&gt;</code> to the account page. Set <code>subscriptionUrl</code> to the subscriber’s URL supplied by your backend.')}</p>
${block(t('Код для кабинета · JavaScript','Portal code · JavaScript'),'example')}
<p>${t('Передайте функции ссылку из авторизованного кабинета абонента. Используйте обычную HTTPS-ссылку или QR-код как запасной вариант для ботов и браузеров, которые не открывают сторонние схемы.','Pass the function a URL from the authenticated subscriber portal. Offer the regular HTTPS URL or a QR code as a fallback for bots and browsers that block custom schemes.')}</p>
<p class="notice">${t('Ссылка подписки даёт доступ к сервису. Не размещайте реальные адреса клиентов на публичной странице и не передавайте их в аналитику.','Subscription links grant access. Keep real client URLs off public pages and out of analytics.')}</p>`)}
${section(3,`<p>${t('Необязательные HTTP-заголовки ответа помогают показать название, кабинет, поддержку и расход трафика. Настройте их на стороне вашей панели или сервера подписки.','Optional HTTP response headers supply the name, account URL, support link and usage. Configure them in your panel or subscription server.')}</p>
${block(t('Пример ответа','Response example'),'metadata')}
<p>${t('Замените демонстрационные значения. Интервал указан в часах, трафик в байтах, срок в секундах Unix. Расход и срок подставляйте индивидуально. Если панель уже выдаёт эти поля, не дублируйте их.','Replace sample values. The interval is in hours, usage in bytes and expiration in Unix seconds. Set usage and expiry per subscriber. Avoid duplicate fields if the panel already supplies them.')}</p>`)}
${section(4,steps([
 t('Войдите в NEIX Premium. Создайте проект сервиса и подтвердите домен, с которого приложение получает подписки. Для нескольких доменов одного сервиса используйте один проект.','Sign in to NEIX Premium. Create a service project and verify the host serving subscriptions. Group multiple hosts for the same service under one project.'),
 t('Задайте кнопку личного кабинета в проекте Premium или передайте адрес в <code>profile-web-page-url</code>. Пользователь войдёт способами, доступными в вашем сервисе.','Set the account button in your Premium project or send the URL in <code>profile-web-page-url</code>. Users sign in with the methods supported by your service.'),
 t('В разделе «Конфигурация → Автоподбор» создайте группу из исходных имён серверов. Выберите порядок провайдера или подбор по задержке. Клиент покажет только узлы из подписки с однозначным совпадением имени.','In Configuration → Auto selection, create a group using original server names. Choose provider order or latency. Only servers with a unique matching name in the subscription can appear.'),
 t('Для группы тарифа укажите код, например <code>plus</code>, и верните один заголовок <code>X-Neix-Plan: plus</code> в ответе сервера подписки. Регистр важен. Без заголовка видны общие группы. Код публичный. Права на серверы проверяйте у себя.','For a plan group, set a code such as <code>plus</code> and send a single <code>X-Neix-Plan: plus</code> header in the subscription response. Codes are case-sensitive and public. Without a header only common groups appear. Enforce server access on your backend.'),
 t('Для автовхода и привязки устройства подтвердите также домен кабинета и подключите NEIX Connect на сервере провайдера через SDK или REST. Одна ссылка подписки эту интеграцию не активирует. Храните ключи на сервере.','For automatic sign-in and device linking, also verify the portal host and implement NEIX Connect on the provider backend via SDK or REST. A subscription URL alone does not activate Connect. Keep keys on the server.')
])+`<div class="quick">${link(portal,t('Вход в Premium','Premium login'))}${link(portal+'docs#neix-connect',t('Руководство Connect','Connect guide'))}</div>`)}
${section(5,`<p>${t('Проверяйте на отдельном тестовом аккаунте. Отмечайте пройденные шаги вручную.','Use a separate test account and tick each step as you verify it.')}</p>
<div class="checks">${[
 t('NEIX добавляет подписку и показывает ожидаемые серверы.','NEIX imports the subscription with the expected nodes.'),
 t('После изменения имени тестового сервера и обновления подписки видно новое имя.','Renaming a test node and refreshing the subscription shows its new name.'),
 t('Кнопка кабинета открывает правильный сайт. Срок и трафик совпадают с панелью.','The account link opens the correct site. Usage and expiry match the panel.'),
 t('Подключение работает, поведение остальных клиентов сохранилось.','The connection works and other clients still behave as before.')
].map(x=>`<label><input type="checkbox">${x}</label>`).join('')}</div>
<output class="progress"></output>
<details><summary>${t('Приходит HTML или пустой список','HTML or empty list')}</summary><p>${t('Проверьте URL, активность тестового клиента и формат. В Remnawave проверьте первое совпадение SRR и сбросьте пользовательский User-Agent. В 3x-ui сравните Sub ID, путь и список активных входящих подключений.','Check URL, account status and format. In Remnawave inspect the first matching SRR and clear any custom User-Agent. In 3x-ui verify Sub ID, path and active inbounds.')}</p></details>
<details><summary>${t('Ошибка 404 или 429','HTTP 404 or 429')}</summary><p>${t('Для 404 сверьте хост, путь, идентификатор и правила доступа. Для 429 дождитесь времени из Retry-After и проверьте частоту обновления.','For 404 check the host, path, identifier and access rules. For 429 wait as directed by Retry-After and check refresh frequency.')}</p></details>`)}
<a class="back" href="${home}">← ${t('Вернуться к NEIX','Back to NEIX')}</a>
</article></main>`

const $=sel=>document.querySelector(sel)
const rule={"name":"NEIX","enabled":true,"operator":"AND","conditions":[{"headerName":"user-agent","operator":"STARTS_WITH","value":"NEIX/","caseSensitive":true}],"responseType":"XRAY_JSON","responseModifications":{"additionalExtendedClientsRegex":["^NEIX/"]}}
const formats=document.querySelectorAll('.formats button')
function select(current){
 for(const b of formats)b.setAttribute('aria-pressed',b===current)
 const responseType=current.textContent
 const responseModifications={...rule.responseModifications}
 if(responseType==='XRAY_BASE64')responseModifications.ignoreServeJsonAtBaseSubscription=true
 $('#rule').textContent=JSON.stringify({...rule,responseType,responseModifications},null,2)
}
formats.forEach(b=>b.onclick=()=>select(b))
select(formats[0])
$('#ua').textContent='User-Agent: NEIX/'+window.NEIX_RELEASE.version+'/Android\nAccept: */*'
$('#path').textContent='https://sub.example.org/your-path/DEMO_SUB_ID'
$('#deeplink').textContent='neix://add/'+encodeURIComponent($('#path').textContent)
$('#example').textContent=`function neixButton(subscriptionUrl) {
  const url = new URL(subscriptionUrl)
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('Expected an HTTPS subscription URL')
  }
  const link = document.createElement('a')
  link.textContent = '${t('Добавить в NEIX','Add to NEIX')}'
  link.href = 'neix://add/' + encodeURIComponent(url.href)
  return link
}

document.getElementById('apps').append(neixButton(subscriptionUrl))`
$('#metadata').textContent=`profile-title: Example VPN
profile-update-interval: 12
profile-web-page-url: https://account.example.org/
support-url: https://example.org/help
subscription-userinfo: upload=1048576; download=2097152; total=1073741824; expire=1893456000`
for(const button of document.querySelectorAll('[data-source]')){
 let timer
 button.onclick=async()=>{
  const node=document.getElementById(button.dataset.source)
  let copied=false
  try{
   await navigator.clipboard.writeText(node.textContent)
   copied=true
  }catch{
   const range=document.createRange()
   range.selectNodeContents(node)
   const selection=window.getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   try{copied=document.execCommand('copy')}catch{}
  }
  button.textContent=copied?t('Готово','Copied'):t('Выделено','Selected')
  clearTimeout(timer)
  timer=setTimeout(()=>button.textContent=text,1800)
 }
}
const checks=[...document.querySelectorAll('.checks input')]
function update(){
 $('.progress').textContent=t('Проверено','Checked')+' '+checks.filter(b=>b.checked).length+' / '+checks.length
}
$('.checks').onchange=update
update()
const language=$('.lang')
function position(){
 language.href=t('providers-en.html','providers.html')+location.hash
 for(const a of document.querySelectorAll('.toc a')){
  if(a.hash===location.hash)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
}
addEventListener('hashchange',position)
position()
const requested=sections.find(([key])=>'#'+key===location.hash)
if(requested)document.fonts.ready.then(()=>document.getElementById(requested[0]).scrollIntoView({behavior:'instant'}))

const sub=$('#suburl'),generated=$('#generated'),feedback=$('#feedback')
function clearOutput(){
 generated.hidden=true
 $('#encoded').textContent=$('#html-code').textContent=feedback.textContent=''
 $('.generated-qr').replaceChildren()
 $('.download-qr').removeAttribute('href')
}
function clearAll(){sub.value='';clearOutput()}
sub.oninput=clearOutput
$('#erase').onclick=()=>{clearAll();sub.focus()}
window.addEventListener('pagehide',clearAll)
function generate(){
 clearOutput()
 try{
  const value=sub.value.trim()
  const u=new URL(value)
  if(u.protocol!=='https:'||u.username||u.password||!value.startsWith('https://')||/\s/.test(value))throw Error()
  const href='neix://add/'+encodeURIComponent(u.href)
  const link=document.createElement('a')
  link.textContent=t('Добавить в NEIX','Add to NEIX')
  link.setAttribute('href',href)
  $('#encoded').textContent=href
  $('#html-code').textContent=link.outerHTML
  generated.hidden=false
  try{
   const data='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(window.neixQR(href,{border:4}))
   const pic=new Image()
   pic.alt='NEIX QR';pic.src=data
   $('.generated-qr').append(pic)
   $('.download-qr').href=data
  }catch{feedback.textContent=t('Ссылка слишком длинная для QR. Скопируйте HTML.','The URL is too long for QR. Copy the HTML.')}
 }catch{feedback.textContent=t('Введите полный адрес HTTPS без логина и пароля.','Enter an HTTPS URL without embedded credentials.')}
}
$('#generate').onclick=generate
sub.onkeydown=e=>{if(e.key==='Enter')generate()}
