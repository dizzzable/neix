function makeScene(canvas){
 const c=canvas.getContext('2d')
 const tau=Math.PI*2
 let seed=217
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const dust=Array.from({length:235},()=>[random(),random(),random(),random()*tau])
 function bloom(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'#001d1700')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 return ({w,h,dpr,time,x,y,shift})=>{
  const mobile=w<=800,t=time*.53
  c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#040908';c.fillRect(0,0,w,h)
  c.globalCompositeOperation='lighter'
  bloom(w*(mobile?.51:.76)+x*80,h*(mobile?.74:.46)+y*60,Math.max(h*.58,w*.4),'#0a533ca6')
  bloom(w*.93,h*.07,w*.49,'#0129218c')
  bloom(w*.15,h*.95,h*.44,'#00251b7f')
  const curve=(u,v,k)=>{
   const a=mobile?.66:.65
   const rise=mobile?.14:.43
   const line=a+(mobile?.14:.2)*Math.cos(5.9*u+1.93+.28*Math.sin(t*.8+k))+(mobile?.095:.09)*Math.sin(9.4*u+.7*Math.cos(t*.8)-.8)
   const fold=Math.sin(u*6.8-t*.55+k*.48+.9)
   return (line-rise*(u-.48)+v*(.07+.15*fold)+(k===1?.13*Math.sin(u*7.7+t*.43):0)+(k===2?.14*Math.cos(u*6.2+t*.5-1.6):0)+.028*Math.cos(t+u*5)+shift*.18)*h+(u-.4)*x*60+y*50
  }
  for(const k of [2,1,0]){
   const n=mobile?32:58
   const g=c.createLinearGradient(0,0,w,0)
   g.addColorStop(0,'#1cab88');g.addColorStop(.24,'#1f8967');g.addColorStop(.54,'#77ffd1');g.addColorStop(.85,'#47e3b2');g.addColorStop(1,'#a4ffe9')
   c.strokeStyle=g
   for(let j=0;j<=n;j++){
    const v=j/n
    c.beginPath()
    for(let i=0;i<=105;i++){
     let u=i/105
     c.lineTo(u*w,curve(u,v,k))
    }
    c.lineWidth=j===0?2:(j%5===0?1.15:.68)
    c.globalAlpha=(k?.36:.74)*(.07+Math.pow(1-v,3)*.65)
    c.stroke()
    if(j===0){
     for(let [width,a] of [[11,.09],[40,.028],[85,.016]]){
      c.globalAlpha=a*(k?.5:1);c.lineWidth=width;c.stroke()
     }
    }
   }
   for(let i=0;i<6;i++){
    const u=(i*.373+.05*time+k*.23)%1
    c.globalAlpha=.6
    const px=u*w,py=curve(u,.03+i*.05,k)
    bloom(px,py,12,'#7affa6bb')
    c.fillStyle='white';c.beginPath();c.arc(px,py,1.3,0,tau);c.fill()
   }
  }
  for(const [u,v,r,p] of dust){
   c.fillStyle='#aeffdf'
   c.globalAlpha=(.45+.35*Math.sin(p+t*2))*r
   c.beginPath();c.arc(w*u+12*Math.sin(p+t)+x*36*r,(h*v+Math.cos(t+p)*13)+y*32*r,.25+1.23*r,0,tau);c.fill()
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
  const shade=c.createLinearGradient(0,0,mobile?0:w*.65,mobile?h*.7:0)
  shade.addColorStop(0,'#050a09b9');shade.addColorStop(.65,'#04090891');shade.addColorStop(1,'#050a0900')
  c.fillStyle=shade;c.fillRect(0,0,w,h)
 }
}
