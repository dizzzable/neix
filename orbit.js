function drawOrbit(canvas,embedded=false){
 const c=canvas.getContext('2d')
 const rad=Math.PI/180
 const targets=[[4.9,52.4],[139.7,35.7],[-74,40.7]]
 const nodes=[...targets,[55,25],[28,-26],[103,1],[-46,-24],[13,52],[-99,19],[38,56],[100,14],[3,7],[120,30]]
 const points=[]
 const unit=([lon,lat])=>[Math.cos(lat*rad)*Math.sin(lon*rad),Math.sin(lat*rad),Math.cos(lat*rad)*Math.cos(lon*rad)]
 earth.forEach((row,j)=>{
  let lat=90-j*180/320
  const gap=2/Math.cos(lat*rad)
  for(let k=0;k<row.length;k+=2)
   for(let i=Math.ceil(row[k]/gap)*gap;i<row[k+1];i+=gap)points.push(unit([i*360/640-180,lat]))
 })
 let lon=0
 function haze(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'#233cfa00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function dot(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
 }
 return ({w,h,dpr,time,x,y,shift,route,dt,paused})=>{
  const mobile=w<=800
  const r=embedded?Math.min(w,h)*.402:mobile?Math.min(w*.433,(h-590)*.48):Math.min(w*.244,h*.343)
  const ox=embedded?w*.5:w*(mobile?.5:.741)+x*15,oy=embedded?h*.5:(mobile?h-150-r:h*.47)+y*16-shift*66
  c.setTransform(dpr,0,0,dpr,0,0);if(embedded)c.clearRect(0,0,w,h);else{c.fillStyle='#040613';c.fillRect(0,0,w,h)}
  haze(ox,oy,r*1.9,'#2541c8b3')
  for(let i=1;i<540;i++){
   const k=i*.845+time*.56
   dot(w*(Math.sin(i*12.23)*.5+.5)+x*12,h*(Math.sin(i*1.792)*.5+.5)+Math.cos(k)*4,.65+.44*Math.sin(k),'#cbddff7a')
  }
  c.translate(ox,oy)
  const atmosphere=c.createRadialGradient(0,0,r*.98,0,0,r*1.23)
  for(const [at,col] of [[0,'#bedaee'],[.085,'#749fff'],[.18,'#3562fe89'],[.34,'#304cee54'],[1,'#2133bd00']])atmosphere.addColorStop(at,col)
  dot(0,0,r*1.24,atmosphere)
  const sea=c.createRadialGradient(r*.22,r*.33,r*.12,0,0,r)
  for(const [at,col] of [[0,'#05071a'],[.66,'#10194a'],[.91,'#223b91'],[.985,'#568dff'],[1,'#c7e9ff']])sea.addColorStop(at,col)
  dot(0,0,r,sea)
  const target=targets[route][0]-16
  lon+=(target-lon)*(paused?1:1-Math.exp(-dt*4))
  const a=rad*(lon+Math.sin(time*.36)*15+21*x),b=rad*(24+y*19)
  const sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b)
  function project([u,v,s]){
   const z=s*ca+u*sa
   return [(u*ca-s*sa)*r,(z*sb-v*cb)*r,z*cb+v*sb]
  }
  c.save();c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.clip()
  c.strokeStyle='#c9d6ff21';c.lineWidth=.72
  for(let j=0;j<20;j++){
   c.beginPath()
   for(let i=0;i<=180;i++){
    const [sx,sy,z]=project(unit(j<11?[i*2,j*15-75]:[(j-11)*20,i*2-180]))
    if(z<0)c.moveTo(sx,sy);else c.lineTo(sx,sy)
   }
   c.stroke()
  }
  const fade=c.createLinearGradient(-r*.5,-r,r*.25,r)
  fade.addColorStop(0,'#e1faff');fade.addColorStop(.37,'#89b4ff');fade.addColorStop(1,'#253976')
  c.fillStyle=fade;c.beginPath()
  for(let i=0;i<points.length;i++){
   const [sx,sy,z]=project(points[i])
   if(z<.03)continue
   const size=Math.max(.56,r/285)*(.53+z*.63)
   c.moveTo(sx+size,sy);c.arc(sx,sy,size,0,6.284)
  }
  c.fill();c.restore()
  const dest=project(unit(targets[route]))
  for(const [j,node] of nodes.entries()){
   const [sx,sy,z]=project(unit(node))
   if(z<.015||j===route||dest[2]<0)continue
   const [ex,ey]=dest
   const dist=Math.hypot(sx-ex,sy-ey)
   const cx=(sx+ex)*.5+(sx>ex?1:-1)*dist*.33,cy=(sy+ey)*.5-dist*.68
   const gold=j%3===0
   c.lineWidth=gold?1.5:1;c.strokeStyle=gold?'#ffb580cb':'#b8daff99'
   c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(cx,cy,ex,ey);c.stroke()
   const q=(time*.37+j*.623)%1,f=1-q
   const ax=sx*f*f+2*f*q*cx+q*q*ex,ay=sy*f*f+2*q*f*cy+q*q*ey
   haze(ax,ay,14,gold?'#ff9348':'#64caff')
   dot(ax,ay,1.9,'#fff');dot(sx,sy,2.4,'#e7f8ff')
  }
  if(dest[2]>0){
   const [sx,sy]=dest
   haze(sx,sy,35,'#ff9342')
   dot(sx,sy,6,'#ff8548');dot(sx,sy,3,'white')
   c.strokeStyle='#ffd2aa';c.beginPath();c.arc(sx,sy,10+Math.sin(time*3)*3,0,6.29);c.stroke()
   c.font='600 14px Onest, sans-serif';c.textAlign='center'
   const l=c.measureText(cities[route]).width+28
   const mx=Math.max(-ox+l/2+8,Math.min(w-ox-l/2-8,sx))
   c.fillStyle='#fbefe6';c.beginPath();c.roundRect(mx-l/2,sy-55,l,32,8);c.fill()
   c.fillStyle='#101429';c.fillText(cities[route],mx,sy-34)
  }
 }
}
