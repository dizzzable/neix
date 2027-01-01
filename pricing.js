;(()=>{
const round=x=>Math.round((x+Number.EPSILON)*100)/100
function estimate(plan,devices,rounding){
 const {pricingMode:mode,minDevices,pricePerDevice:rate,includedDevices,tiers,rateTiers}=plan
 const count=Math.max(0,Math.max(devices,minDevices)-(mode==='discount'?0:includedDevices))
 let monthly
 if(mode==='discount'){
  const discount=Math.max(0,...tiers.filter(t=>count>=t.fromDevices).map(t=>t.percent))
  monthly=round(round(count*rate)*(1-discount/100))
 }else{
  let units=0,from=1,price=rate
  for(const band of rateTiers){
   if(band.fromDevices>count)break
   if(mode==='progressive'){
    units+=(band.fromDevices-from)*Math.round(price*10000)
    from=band.fromDevices
   }
   price=band.pricePerDevice
  }
  units+=(count-from+1)*Math.round(price*10000)
  monthly=Math.floor((units+50)/100)/100
 }
 return rounding==='rub'?Math.round(monthly):round(monthly)
}
if(typeof module!=='undefined'&&module.exports){module.exports={estimate};return}
const {t}=window.neixDemo
const node=document.getElementById('pricing')
const select=node.querySelector('select'),count=node.querySelector('[type=number]'),range=node.querySelector('[type=range]')
const hint=node.querySelector('small'),output=node.querySelector('output')
const detail=node.querySelector('.price-detail'),inputs=node.querySelector('.price-inputs')
const title=node.querySelector('.price-type'),retry=node.querySelector('.price-retry')
const local=['file:'].includes(location.protocol)||['localhost','127.0.0.1','[::1]'].includes(location.hostname)
const intro=node.querySelector('p'),description=intro.textContent
let catalog={currency:'RUB',rounding:'kopeck',minInvoiceAmount:0,plans:[]}
const rate=node.querySelector('#sample-rate')
function paint(){
 const plan=catalog.plans[select.selectedIndex]
 if(!plan&&!local)return
 detail.textContent=''
 const devices=count.valueAsNumber
 if(!count.checkValidity()||(!plan&&!rate.checkValidity())){
  output.textContent='—';hint.textContent=t('Проверьте значения полей.','Check the input values.');return
 }
 const amount=plan?estimate(plan,devices,catalog.rounding):round(devices*rate.valueAsNumber)
 const money=n=>new Intl.NumberFormat(t('ru-RU','en-US'),{style:'currency',currency:catalog.currency,maximumFractionDigits:2}).format(n)
 output.textContent=money(amount)
 if(plan){
  const per=n=>new Intl.NumberFormat(t('ru-RU','en-US'),{style:'currency',currency:catalog.currency,maximumFractionDigits:4}).format(n)
  const billable=Math.max(0,Math.max(devices,plan.minDevices)-plan.includedDevices)
  const base=t('За устройство','Per device')+' · '+per(plan.pricePerDevice)
  const parts=[base]
  if(plan.includedDevices)parts.push(t('Включено','Included')+' · '+plan.includedDevices)
  if(plan.minDevices)parts.push(t('Минимум','Minimum')+' · '+plan.minDevices)
  if(plan.maxDevices)parts.push(t('Максимум','Maximum')+' · '+plan.maxDevices)
  if(plan.pricingMode==='progressive')parts.push(t('Каждая ступень считается отдельно','Each band has its own rate'))
  if(plan.pricingMode==='volume')parts.push(t('Ставка применяется ко всему объёму','One rate applies to all billable devices'))
  for(const band of plan.pricingMode==='discount'?plan.tiers:plan.rateTiers){
   parts.push(t('От ','From ')+band.fromDevices+' · '+(plan.pricingMode==='discount'?'−'+band.percent+'%':per(band.pricePerDevice)))
  }
  parts.push(t('К оплате устройств','Billable devices')+' · '+billable)
  for(const part of parts){const line=document.createElement('div');line.textContent=part;detail.append(line)}
 }
 hint.textContent=!plan?t('Условная ставка для примера. Точный тариф доступен в кабинете.','Example rate. Sign in for your actual price.'):
  amount<catalog.minInvoiceAmount?t('Ниже минимальной суммы счёта ','Below the minimum invoice of ')+money(catalog.minInvoiceAmount):
  t('Оценка за месяц без индивидуальных условий.','Monthly estimate before individual terms.')
}
range.oninput=()=>{count.value=range.value;paint()}
count.oninput=()=>{if(count.checkValidity()){if(+count.value>+range.max)range.max=count.value;range.value=count.value}paint()}
rate.oninput=paint
select.onchange=()=>{
 const plan=catalog.plans[select.selectedIndex]
 const max=Math.min(1000000,plan?.maxDevices||1000000)
 count.max=String(max)
 count.value=String(Math.min(max,Number(count.value)||1))
 range.max=String(Math.min(max,Math.max(10000,+count.value)))
 range.value=count.value
 paint()
}
function unavailable(empty){
 inputs.hidden=true
 retry.hidden=false
 intro.textContent=t('Откройте кабинет провайдера, чтобы проверить доступные условия для вашего сервиса.','Open the provider dashboard to check terms for your service.')
 hint.textContent=empty?t('Публичные тарифы пока не опубликованы.','No plans have been published yet.'):t('Не удалось загрузить тарифы. Повторите попытку.','Could not load plans. Please try again.')
}
async function load(){
 if(local){
  title.textContent=t('Пример расчёта','Example calculation')
  inputs.hidden=false
  node.querySelector('.price-sample').hidden=false
  paint()
  return
 }
 retry.hidden=true
 hint.textContent=t('Загружаем тарифы…','Loading plans…')
 try{
  const res=await fetch('https://api.neix.cc/sdk/public-pricing',{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(4500)})
  if(!res.ok)throw Error()
  const data=await res.json()
  if(!Array.isArray(data.plans))throw Error()
  if(!data.plans.length)return unavailable(true)
  if(!['RUB','USD','KZT','EUR'].includes(data.currency)||!['rub','kopeck'].includes(data.rounding)||!Number.isFinite(data.minInvoiceAmount))throw Error()
  for(const p of data.plans)if(!['volume','progressive','discount'].includes(p.pricingMode)||typeof p.name!=='string'||!Number.isFinite(estimate(p,100,data.rounding)))throw Error()
  catalog=data
  select.replaceChildren(...data.plans.map(p=>new Option(p.name)))
  node.querySelector('.price-plan').hidden=false
  node.querySelector('.price-sample').hidden=true
  inputs.hidden=false
  intro.textContent=description
  node.querySelector('.price-type').textContent=t('Доступные тарифы','Available plans')
  select.onchange()
 }catch{unavailable(false)}
}
retry.onclick=load
const observer=new IntersectionObserver(rows=>{if(rows.some(e=>e.isIntersecting)){observer.disconnect();load()}},{rootMargin:'400px'})
observer.observe(node)
})()
