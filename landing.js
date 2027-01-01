'use strict';
window.NEIX_RELEASE={"version":"0.9.6","assets":{"x64-setup.exe":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_x64-setup.exe","x64-setup-offline.exe":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_x64-setup-offline.exe","android_universal.apk":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_android_universal.apk","aarch64.dmg":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_aarch64.dmg","x64.dmg":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_x64.dmg","amd64.AppImage":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_amd64.AppImage","amd64.deb":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX_0.9.6_amd64.deb","rpm":"https://github.com/dizzzable/neix/releases/download/v0.9.6/NEIX-0.9.6-1.x86_64.rpm"},"notes":[{"tag":"v0.9.6","summary":"Обновления и восстановление VPN на Android · Приложения и конфиденциальность · Личный кабинет · Стабильность и интерфейс","date":"2027-01-01"},{"tag":"v0.9.5","summary":"Конфиденциальность и восстановление VPN на Android · NEIX DPI и работа сети · Подписки и Premium · Интерфейс","date":"2026-12-30"},{"tag":"v0.9.4","summary":"Автовыбор сервера и восстановление VPN · Диагностика · Premium и NEIX Connect · Интерфейс","date":"2026-12-28"},{"tag":"v0.9.3","summary":"NEIX Connect и Premium · Проверка серверов · VPN, маршруты и интерфейс · Обновления","date":"2026-12-28"},{"tag":"v0.9.2","summary":"Исправления · NEIX Connect · для участников пилота","date":"2026-12-26"},{"tag":"v0.9.1","summary":"Личный кабинет и Connect · Уведомления · Исправления","date":"2026-12-26"}]}

;
function makeScene(canvas){
 const c=canvas.getContext('2d',{alpha:false})
 const segments=72
 const spine=new Float32Array(segments+1),span=new Float32Array(segments+1)
 const tau=Math.PI*2
 let seed=217
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const dust=Array.from({length:235},()=>[random(),random(),random(),random()*tau])
 function bloom(x,y,r,color,ctx=c){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'#001d1700')
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 // Only the soft ambient light needs this layer. Keep the strands at canvas resolution.
 const light=document.createElement('canvas'),glow=light.getContext('2d',{alpha:false})
 return ({w,h,dpr,time,x,y,shift})=>{
  const mobile=w<=800,t=time*.53
  const lw=Math.ceil(w/6),lh=Math.ceil(h/6)
  if(light.width!==lw||light.height!==lh){light.width=lw;light.height=lh}
  glow.setTransform(lw/w,0,0,lh/h,0,0)
  glow.globalCompositeOperation='source-over';glow.fillStyle='#040908';glow.fillRect(0,0,w,h)
  glow.globalCompositeOperation='lighter'
  bloom(w*(mobile?.51:.76)+x*80,h*(mobile?.74:.46)+y*60,Math.max(h*.58,w*.4),'#0a533ca6',glow)
  bloom(w*.93,h*.07,w*.49,'#0129218c',glow)
  bloom(w*.15,h*.95,h*.44,'#00251b7f',glow)
  c.setTransform(dpr,0,0,dpr,0,0);c.drawImage(light,0,0,w,h)
  c.globalCompositeOperation='lighter'
  const curve=(u,v,k)=>{
   const a=mobile?.66:.65
   const rise=mobile?.14:.43
   const line=a+(mobile?.14:.2)*Math.cos(5.9*u+1.93+.28*Math.sin(t*.8+k))+(mobile?.095:.09)*Math.sin(9.4*u+.7*Math.cos(t*.8)-.8)
   const fold=Math.sin(u*6.8-t*.55+k*.48+.9)
   return (line-rise*(u-.48)+v*(.07+.15*fold)+(k===1?.13*Math.sin(u*7.7+t*.43):0)+(k===2?.14*Math.cos(u*6.2+t*.5-1.6):0)+.028*Math.cos(t+u*5)+shift*.18)*h+(u-.4)*x*60+y*50
  }
  const g=c.createLinearGradient(0,0,w,0)
  g.addColorStop(0,'#1cab88');g.addColorStop(.24,'#1f8967');g.addColorStop(.54,'#77ffd1');g.addColorStop(.85,'#47e3b2');g.addColorStop(1,'#a4ffe9')
  for(const k of [2,1,0]){
   const n=mobile?16:29
   // All strands share the same centreline and vary linearly across each fold.
   for(let i=0;i<=segments;i++){
    const u=i/segments
    spine[i]=curve(u,0,k)
    span[i]=h*(.07+.15*Math.sin(u*6.8-t*.55+k*.48+.9))
   }
   c.strokeStyle=g
   for(let j=0;j<=n;j++){
    const v=j/n
    c.beginPath()
    for(let i=0;i<=segments;i++){
     c.lineTo(i*w/segments,spine[i]+v*span[i])
    }
    c.lineWidth=j===0?2:(j%5===0?1.55:1)
    c.globalAlpha=(k?.36:.74)*(.07+Math.pow(1-v,3)*.65)*(j===0?1:1.4)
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

;
const earth=[[],[],[],[],[],[],[],[],[],[],[],[251,273],[175,208,239,280],[166,210,230,231,237,280],[158,204,210,280,290,294],[154,156,159,202,206,298,490,491],[150,159,161,199,201,293,361,362,404,406,407,410,484,494],[148,164,166,195,200,288,352,368,403,407,483,497],[150,191,203,287,339,354,356,367,485,498],[133,138,153,166,167,185,198,286,340,357,488,498,499,506],[120,123,134,142,145,150,154,163,164,186,190,285,341,354,360,361,498,507],[119,124,146,148,149,150,164,165,167,182,190,285,344,353,357,363],[107,113,120,121,163,180,196,286,345,351,501,508],[104,113,125,126,148,157,161,181,194,284,348,350,437,442,499,510,512,515],[102,108,113,119,124,128,138,146,153,159,176,177,197,284,428,441,493,522],[112,123,125,132,138,146,151,152,155,162,168,176,214,285,422,434,480,523,564,577],[112,131,141,146,148,153,155,178,216,284,419,429,475,521,564,577,580,587],[118,123,151,153,159,176,218,285,418,426,473,516],[99,112,151,158,219,283,416,423,473,519,520,521],[99,114,130,134,140,147,149,158,162,167,169,175,176,183,221,283,415,422,463,531,539,547,569,575],[98,121,124,126,128,133,138,139,140,147,149,156,160,167,168,176,178,184,222,280,413,420,443,449,453,454,463,549,569,571],[97,107,109,127,128,133,139,148,150,153,160,177,178,186,222,280,413,419,442,449,453,454,457,462,464,549,568,584],[97,106,108,134,142,148,150,153,160,188,221,280,411,419,441,448,451,454,455,549,555,556,560,561,568,587],[0,4,40,44,100,104,110,134,149,155,160,193,225,281,364,372,412,422,438,449,450,638],[35,50,53,54,110,137,148,157,161,198,223,275,278,281,362,375,419,422,439,449,452,604],[31,67,87,90,91,95,98,99,112,140,145,147,149,157,168,179,180,200,223,279,356,374,439,449,451,604,623,624],[30,73,79,106,113,139,143,149,151,159,168,174,183,201,223,227,229,277,353,380,427,434,439,449,451,606,607,613,617,618,622,636],[1,351,385,428,437,442,449,453,620,623],[3,348,389,398,400,412,416,418,440,443,451,453],[6,346,392,398,403,408,450,453],[9,345,393,398,401,405,449,452],[9,10,15,344,380,382,392,399,402,403,447,451],[17,343,381,387,389,393],[1,3,4,6,15,341,359,365,382,391],[1,7,9,391,392,639],[10,13,26,28,30,31,33,164,166,175,181,187,188,204,227,248,280,294,338,358,362,383,386,637],[34,160,166,172,173,177,191,205,228,247,281,290,336,356,360,637],[15,16,17,20,28,29,31,159,168,169,192,205,229,246,334,354,358,638],[27,156,171,174,194,201,230,244,331,352,358,639],[26,155,171,172,177,179,181,191,198,202,232,244,329,351,358,610,612,633],[25,154,181,193,232,244,329,351,358,602,603,609,611,629],[26,153,182,196,234,244,329,351,358,598,604,607,610,627],[26,57,60,152,182,196,239,243,329,352,359,596,608,620,621,624],[23,25,28,30,31,48,50,56,67,152,182,196,204,206,329,353,361,362,371,595,606,614,615,617],[32,47,50,52,72,152,181,197,203,207,330,352,362,585,589,595,605,610],[32,34,35,47,74,154,181,199,202,208,330,336,340,351,362,572,589,590,603,609],[40,46,77,155,182,209,310,314,332,334,340,350,363,571,602,608],[39,44,46,49,82,155,183,210,310,316,338,339,341,350,359,360,363,569,599,610],[38,42,45,48,83,160,184,211,309,316,335,339,341,349,358,361,362,567,598,610],[36,39,84,164,184,211,309,316,334,339,342,349,357,566,597,610],[34,38,85,165,183,212,310,316,334,338,340,346,357,564,597,608],[30,34,86,168,182,214,311,317,335,337,340,342,343,345,358,562,596,608],[28,31,88,174,179,217,305,309,311,318,335,338,351,352,355,561,596,608],[88,174,179,218,304,310,314,319,335,339,342,344,347,564,567,568,573,574,597,605],[83,86,89,174,179,219,303,309,315,320,333,570,573,574,597,605],[84,85,90,174,180,221,303,309,312,321,328,571,572,575,597,604],[85,86,91,175,180,221,303,308,312,323,328,575,598,602],[92,176,180,221,303,307,311,323,327,571,572,575,598,601],[93,177,179,221,312,322,326,570,572,575,598,600],[93,215,218,221,311,322,323,570,573,575],[92,214,217,220,310,314,322,570,573,576],[94,97,98,201,206,208,217,221,320,570,573,576],[96,99,100,199,203,205,208,210,216,225,317,569,572,577],[97,100,102,197,200,206,215,225,312,569,572,574],[98,101,102,196,197,205,215,226,312,568,572,574],[99,195,196,205,217,219,220,223,224,226,314,567,572,574],[99,205,221,222,224,226,316,566,572,575],[99,209,211,213,317,375,376,383,387,408,414,566,572,573,574,575],[100,207,208,213,318,374,379,382,387,406,414,565],[100,212,318,342,344,373,378,385,386,404,411,564,572,573],[99,201,203,208,318,342,347,371,379,382,387,403,411,563,572,574],[99,199,202,206,317,335,336,343,347,371,389,404,410,561,572,576,577,579],[99,195,203,204,305,311,317,333,338,344,348,371,390,405,411,560,571,579],[99,194,304,326,339,345,350,370,392,405,412,554,556,559,569,577],[99,194,304,325,335,337,339,346,353,369,394,405,413,553,569,575],[99,195,304,325,335,337,341,348,354,370,378,383,394,406,413,414,416,551,569,571],[99,193,304,324,342,349,354,371,376,386,393,407,416,551,570,571],[99,191,304,321,335,337,345,352,354,364,366,369,371,408,414,415,416,550,569,572],[99,188,304,321,335,337,347,350,351,353,355,363,368,409,414,534,537,549,569,572],[100,188,304,320,335,337,348,350,356,361,367,408,415,532,536,539,542,547,569,572],[100,187,303,320,335,336,348,350,356,361,367,408,415,530,536,537,543,547,569,572],[101,187,303,320,348,349,357,362,367,407,416,529,542,548,568,571],[102,184,185,186,304,319,342,347,358,363,367,407,415,531,542,549,567,571],[102,185,304,318,343,347,358,361,368,409,416,532,533,537,545,550,566,571],[103,185,308,317,325,329,330,340,346,347,359,361,369,411,414,537,545,550,562,570],[103,185,309,311,321,339,372,374,377,381,384,535,544,550,562,570],[104,185,310,311,318,339,384,533,545,550,559,560,561,570],[105,185,309,339,362,366,378,380,384,532,545,550,555,569],[106,183,308,339,378,379,384,533,545,547,554,565],[108,182,307,338,383,534,552,559,560,563],[110,180,305,340,383,534,551,554,555,559],[111,179,304,342,343,344,358,359,382,535,550,555,556,557],[112,177,303,347,356,361,382,536,551,554],[112,176,303,348,355,364,381,537,552,554],[113,116,118,175,303,350,355,370,372,378,381,537,552,553],[113,116,119,175,303,353,355,536],[114,116,119,161,167,176,303,407,408,536],[115,117,120,152,155,156,157,161,172,176,302,406,410,537],[116,118,120,151,173,176,301,406,410,537],[117,119,121,149,173,177,300,406,411,536],[116,120,123,147,173,177,297,379,380,381,383,407,412,535],[116,120,124,147,173,177,296,380,383,408,414,534],[118,122,125,147,174,178,180,181,295,380,384,409,416,418,421,534],[120,122,125,147,174,178,182,183,294,381,385,409,422,533],[120,122,126,147,175,177,294,381,385,409,410,412,419,420,423,532],[120,123,127,147,176,177,181,182,293,382,386,412,418,420,429,430,439,532,535,537],[121,124,128,146,181,182,293,383,386,412,416,421,439,531,534,537],[123,125,130,146,292,383,388,423,440,529,534,536],[124,125,131,146,291,383,389,425,442,528,533,536],[131,146,171,178,291,384,389,426,443,526,534,536],[132,146,170,172,174,182,290,385,389,426,443,481,483,522,534,535],[132,147,178,183,290,386,389,426,444,478,483,520],[133,147,160,166,180,185,290,386,390,425,445,448,449,475,484,511,515,517],[132,148,159,165,182,187,290,386,390,424,449,474,484,510,515,516],[43,44,132,148,159,165,182,187,291,386,392,423,449,473,485,509,515,517],[43,45,133,149,159,165,190,196,291,386,393,423,449,471,486,508,513,517],[135,150,157,164,191,198,291,387,393,422,450,470,487,508,513,516],[136,152,153,163,181,184,188,195,197,198,200,203,291,388,394,421,450,469,488,509,514,515,534,537],[139,163,182,183,291,389,394,419,450,468,488,510,534,537],[141,163,291,389,395,418,450,467,488,510,534,538],[144,163,291,390,396,415,450,466,488,492,493,511,534,538],[146,150,152,162,291,390,396,413,451,464,488,491,493,513,533,537],[154,171,290,391,396,412,451,463,494,513,533,536],[155,172,289,392,396,410,452,462,494,514,533,536],[156,172,289,394,396,407,452,463,494,514,535,537],[159,172,290,395,397,405,453,463,494,514,535,540],[162,172,290,395,397,401,453,463,495,498,499,514,534,536,539,540],[165,172,290,400,453,463,495,498,500,514,535,536],[166,171,192,193,291,397,454,462,495,498,502,514,541,543],[167,171,190,193,195,196,291,397,408,411,454,462,495,497,503,514,537,539,542,543],[167,171,186,198,293,398,403,411,455,462,495,497,503,513,532,533,537,539,541,542],[167,172,186,203,205,209,210,212,294,411,455,462,495,497,506,511,531,533,538,540,542,543],[168,173,185,192,193,211,295,410,455,461,495,496,507,510,531,532,538,540],[170,174,177,181,185,212,296,410,456,460,462,464,495,497,506,509,530,531,538,539,543,544],[171,178,180,212,296,410,456,459,462,464,494,498,541,545],[172,173,174,177,181,215,297,409,457,458,462,465,495,498,538,545],[176,178,181,216,297,409,462,465,496,499,537,539,540,545],[182,216,299,408,462,465,497,500,537,538,540,545],[182,218,300,408,462,465,498,501,527,529,541,543],[182,219,221,224,301,322,328,407,498,503,526,530,542,543],[182,226,303,319,329,406,489,493,498,503,525,532],[182,227,304,309,316,317,330,406,490,494,499,504,523,531],[182,229,331,332,336,405,491,495,499,504,522,530],[182,229,337,404,492,496,499,504,522,529],[182,230,337,403,493,498,500,504,520,529],[180,230,337,402,493,498,501,505,518,530],[180,230,337,401,495,501,502,505,517,530],[179,231,337,399,496,502,504,505,514,531,541,543,547,549],[178,231,337,398,496,503,514,531,534,542,546,549],[177,230,336,397,496,504,514,529,533,534,539,540,547,548],[177,233,336,396,497,504,514,529,533,534,547,548],[177,237,336,395,498,504,514,529,532,534,537,539,553,558],[176,240,336,394,499,506,515,528,532,538,553,559],[176,241,336,393,499,506,516,527,532,536,555,559,563,567],[178,244,337,392,500,508,516,527,531,537,556,559,562,571],[178,250,338,391,501,509,517,527,531,534,535,538,545,546,547,552,555,560,561,573,589,590],[177,252,339,391,501,509,523,527,532,534,535,538,544,546,556,577,590,592],[176,253,340,391,502,508,533,534,536,538,559,578,591,592],[175,254,341,390,504,508,532,534,536,539,563,579,589,591],[176,257,341,389,505,508,532,534,537,539,565,580,586,587,588,590],[176,258,342,389,506,508,509,511,559,560,566,582,584,589,595,596],[176,258,342,389,508,513,558,559,566,583,596,597],[178,258,343,390,509,520,566,582],[178,258,343,390,511,522,565,582,602,603],[179,258,343,390,516,525,565,575,580,583,603,604],[180,258,343,390,523,524,528,531,533,538,542,546,570,575,580,584,606,607],[180,257,343,390,540,543,573,574,581,585,606,607],[181,256,343,391,532,534,540,542,582,587,604,606],[181,255,344,392,586,588,607,608],[182,254,344,392,573,574],[182,254,344,392,555,557,572,574],[183,253,344,392,555,560,561,563,572,574],[183,252,343,392,407,408,552,563,572,575],[184,251,342,392,407,409,551,563,572,575],[184,251,342,392,405,409,551,562,572,575],[185,251,342,392,405,409,543,547,550,561,572,577],[185,251,341,392,404,410,542,561,572,578,616,617],[187,251,341,392,403,410,541,562,572,578,616,617],[188,251,341,391,400,409,541,564,571,579],[0,638],[192,250,341,389,398,408,538,567,571,580],[193,250,341,386,398,408,537,580,635,638],[195,250,341,385,398,408,537,580,636,637],[195,250,342,384,398,407,536,580],[195,249,343,383,399,407,535,582],[195,249,343,382,399,407,532,584],[195,248,343,382,398,406,530,585,612,614],[195,248,344,382,398,406,526,585,613,615],[195,247,345,383,397,406,524,586,614,616],[195,246,345,383,397,405,522,587,616,617],[195,245,345,383,397,405,522,588],[195,241,345,383,397,405,522,588],[195,239,346,383,398,405,522,589],[194,236,346,382,398,404,522,590],[194,235,346,380,398,403,522,591],[194,234,346,378,523,592],[194,234,347,378,522,592],[194,234,347,378,522,592],[194,234,347,378,523,592],[194,234,348,378,523,593],[193,233,349,378,523,593],[193,233,349,377,524,593],[193,232,350,376,524,593],[193,231,351,375,524,592],[193,230,351,374,525,592],[193,229,352,373,525,592],[193,228,352,372,526,550,554,592],[193,227,352,371,526,544,545,546,557,591],[193,227,352,370,526,542,559,590],[192,226,352,368,525,541,560,564,565,589],[192,225,353,360,363,364,524,534,537,538,560,563,565,589],[192,217,219,224,354,356,526,531,561,562,564,588,627,628],[191,218,566,588,627,629],[191,218,567,587,628,630],[190,219,568,587,629,631],[190,219,569,587,630,632],[189,218,569,587,630,633],[189,218,570,583,631,637],[189,216,573,576,578,582,630,637],[190,210,629,637],[189,210,629,635],[189,209,631,634],[189,209,577,579,582,583,626,628,631,634],[188,204,577,584,626,630,631,633],[188,205,578,584,625,630],[188,189,190,207,578,583,624,629],[188,189,190,205,579,583,623,628],[190,204,580,581,621,627],[190,204,619,626],[187,204,618,625],[187,201,617,624],[187,200,616,623],[186,200,618,622],[187,202],[187,203],[186,203],[186,201],[186,200,442,445],[186,200],[186,198],[186,197],[186,198,212,217],[186,198,211,213,214,216],[188,198],[188,194,195,199],[189,200],[190,202],[193,204],[196,200],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[214,218],[210,212,214,215],[206,209],[205,209,560,561],[203,209,413,421,501,506,518,524,559,562],[201,206,410,422,476,477,499,508,515,528,537,548,549,563],[200,205,406,425,467,468,470,490,491,580],[200,204,401,429,432,438,464,580],[200,204,397,443,461,585],[194,195,199,207,379,383,392,444,459,596],[193,196,198,208,377,388,390,444,457,602],[192,197,198,209,333,335,336,337,343,346,348,358,372,442,451,605],[192,198,199,210,329,339,341,360,361,441,450,608],[189,198,200,211,307,310,316,319,323,442,448,622],[139,140,187,198,200,211,300,441,447,624],[139,148,187,197,200,211,298,624],[136,144,161,163,198,212,295,623],[95,96,102,104,136,146,152,168,177,179,180,182,190,212,291,622],[103,107,111,112,116,119,137,211,291,618],[77,120,121,123,141,209,292,615],[68,128,130,140,141,206,288,614],[60,203,284,612],[60,196,274,611],[56,187,268,611],[39,48,50,186,264,611],[39,188,235,239,259,612],[29,34,41,182,232,242,256,617],[30,36,44,182,231,243,256,613],[33,35,56,184,229,243,267,607],[59,186,211,214,224,242,268,606],[58,194,204,213,224,236,261,605],[43,201,250,606],[46,210,229,241,245,608],[48,214,222,612],[48,216,218,617],[47,621],[7,8,12,20,52,627,632,633],[1,4,5,9,10,22,29,353],[34,43,46,64],[],[],[],[],[],[],[],[]]
;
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
 const grid=Array.from({length:20},(_,j)=>Array.from({length:181},(_,i)=>
  unit(j<11?[i*2,j*15-75]:[(j-11)*20,i*2-180])))
 const stars=Array.from({length:539},(_,i)=>[Math.sin((i+1)*12.23)*.5+.5,Math.sin((i+1)*1.792)*.5+.5])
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
  c.fillStyle='#cbddff7a';c.beginPath()
  for(let i=0;i<stars.length;i++){
   const k=(i+1)*.845+time*.56
   const sx=w*stars[i][0]+x*12,sy=h*stars[i][1]+Math.cos(k)*4,radius=.65+.44*Math.sin(k)
   c.moveTo(sx+radius,sy);c.arc(sx,sy,radius,0,Math.PI*2)
  }
  c.fill()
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
  for(const line of grid){
   c.beginPath()
   for(const node of line){
    const [sx,sy,z]=project(node)
    if(z<0)c.moveTo(sx,sy);else c.lineTo(sx,sy)
   }
   c.stroke()
  }
  const fade=c.createLinearGradient(-r*.5,-r,r*.25,r)
  fade.addColorStop(0,'#e1faff');fade.addColorStop(.37,'#89b4ff');fade.addColorStop(1,'#253976')
  c.fillStyle=fade;c.beginPath()
  let batch=0
  for(let i=0;i<points.length;i++){
   const [sx,sy,z]=project(points[i])
   if(z<.03)continue
   const size=Math.max(.56,r/285)*(.53+z*.63)
   c.moveTo(sx+size,sy);c.arc(sx,sy,size,0,6.284)
   if(++batch===128){c.fill();c.beginPath();batch=0}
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

;
// The art layer runs only between first paint and the phone handoff.
function createLaunch(hero,device){
 const file=name=>'assets/app/'+t('ru','en')+'-'+name+'.'+(document.body.dataset.format||'jpg')
 const nearby=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const img=entry.target
   nearby.unobserve(img)
   if(!img.hasAttribute('src'))img.src=img.dataset.image
  }
 },{rootMargin:'120px'})
 function display(scope,key){
  const screen=$(scope+' .screen')
  screen.className='screen capture'
  const img=new Image()
  img.decoding='async'
  if(scope==='.device'){
   img.fetchPriority='high'
   img.src=file(key)
  }else{
   img.dataset.image=file(key)
   nearby.observe(img)
  }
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
 tour.alt=captions[0]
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
 document.body.append(demo)
 window.neixDemo.journey(demo,'assets/mark.svg')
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
 let fx
 let start,playing=false,layout,wasHit,rate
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
  invalidate()
 }
 function play(speed=1){
  rate=speed
  fx??=weave(ctx)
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
  invalidate()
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
  const now=(time-start)*rate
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
  $('#art').style.opacity=smooth(2.65,4.54,now)
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.clearRect(0,0,w,h)
  fx(w,vh,unit,now,mid+focus*size,width*size,release)
  return true
 }
 // Keep the full sequence available on Replay without blocking the first download for five seconds.
 if(!paused&&!location.hash&&!scrollY&&!visited&&!navigator.connection?.saveData)play(2)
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
  const n=w>760?26:18
  const curl=ease(0,1.66,t)
  for(let k=0;k<2;k++){
   const sign=1-k*2
   const dye=c.createLinearGradient(-w*.5,0,w*.5,0)
   ;(k?['#076a83','#2fd6be','#9affd1','#b9ffdf','#24bb89']:['#1da380','#9affe2','#9fffc9','#5debc9','#117c75']).forEach((col,i)=>dye.addColorStop(i/4,col))
   for(let j=0;j<n;j++){
    const f=j/(n-1)-.5
    const bright=j%8===1
    let hx=0,hy=0
    const stride=2
    const head=stride*Math.floor(240/stride*((.27+t*.54+seed(j)*.68)%1))
    c.beginPath()
    for(let i=0;i<=240;i+=stride){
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

;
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

;
'use strict'
const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const theme=document.body.className
const en=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='en'
const t=(ru,eng)=>en?eng:ru
document.documentElement.lang=t('ru','en')
document.title=theme==='silk'?t('NEIX — твой клиент на каждый день','NEIX — your everyday VPN client'):t('NEIX — бесплатный VPN-клиент','NEIX — free VPN client')
const repo='https://github.com/dizzzable/neix'
const version=window.NEIX_RELEASE?.version||''
const packages=[
 ['Windows','10 / 11 · x64',[['.exe','x64-setup.exe'],[t('Офлайн','Offline'),'x64-setup-offline.exe']]],
 ['Android','7+ · Phone / TV',[['.apk','android_universal.apk']]],
 ['macOS','13+ · .dmg',[['Apple Silicon','aarch64.dmg'],['Intel','x64.dmg']]],
 ['Linux','x64',[['AppImage','amd64.AppImage'],['.deb','amd64.deb'],['.rpm','rpm']]]
]
const url=f=>window.NEIX_RELEASE?.assets?.[f]||repo+'/releases/latest'
const ua=navigator.userAgent
const os=/android/i.test(ua)?1:/iphone|ipad|ipod/i.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?-1:/Win/.test(ua)?0:/Mac/.test(ua)?2:/Linux/.test(ua)?3:-1
const paths={
 down:'M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4',
 right:'M3 12h17M13 5l7 7-7 7',arrow:'M12 3v18m-7-7 7 7 7-7',
 power:'M12 2v10 M6.4 5.4A9 9 0 1 0 17.6 5.4',plus:'M4 12h16M12 4v16',
 globe:'M21.5 12a9.5 9.5 0 1 1-19 0a9.5 9.5 0 1 1 19 0M3 12h18M12 2.5q-8 9.5 0 19q8-9.5 0-19',
 route:'M4 21V8m0 0 5 5m-5-5-3 5M4 19q16 0 16-14m-5 4 5-5 2 6',
 spark:'M12 2q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z',
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z',
 server:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1',
 sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z',check:'m4 12 5 5L20 6',
 menu:'M3 8h18M3 16h18',close:'M5 5l14 14m0-14L5 19',
 Windows:'M3 5l8-1v7H3zM13 3.8 21 3v8h-8zM3 13h8v7l-8-1zM13 13h8v8l-8-.8z',
 Android:'M2 18c0-12 20-12 20 0ZM6 5l3 5m9-5-3 5M7 14h.3m9 0h.3',
 macOS:'M19 9a5 5 0 0 0 1 8c-3 7-5 3-8 3s-5 4-8-4 3-11 8-8q4-3 7 1ZM12 6q0-4 4-4-1 4-4 4Z',
 Linux:'M5 16V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12M3 17h18v4H3zM9 7l2 2-2 2m4 0h2'
}
function icon(name){return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="${name==='Windows'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`}
const brand='<img src="assets/brand.svg" alt="NEIX" class="brand">'
const dl=t('Скачать','Download'),features=t('Возможности','Features'),look=t('Оформление','Themes'),platforms=t('Платформы','Platforms')
const showcase=document.body.hasAttribute('data-launch')
const portal='https://premium.neix.cc/'
const enter=t('Вход в Premium','Premium login')
const provider=t('Провайдерам','Providers')
const help=t('Документация','Documentation')
const manual='docs/'+(en?'en.html':'index.html')
const premiumPage='premium/'+(en?'en.html':'index.html')
const login=`<a class="provider-login" target="_blank" rel="noopener noreferrer" href="${portal}">${enter} ↗</a>`
const nav=`<a href="#features">${features}</a><a href="#style">${look}</a><a href="#download">${platforms}</a>${showcase?`<a href="${premiumPage}">${provider}</a><a href="${manual}" class="manual-nav">${help}</a>`:''}`
const primary=`<div class="actions"><a class="cta" href="${[0,1].includes(os)?url(packages[os][2][0][1]):'#download'}">${icon(os>=0?packages[os][0]:'down')} ${dl}${os>=0?t(' для ',' for ')+packages[os][0]:''}</a><a class="second" href="${os>=0?'#download':'#features'}">${os>=0?t('Все платформы','All platforms'):features} ${icon('right')}</a></div>`
const cities=[t('Амстердам','Amsterdam'),t('Токио','Tokyo'),t('Нью-Йорк','New York')]
const story=[
 [t('Добавьте подписку','Add your subscription'),t('Вставьте ссылку от провайдера или отсканируйте QR-код. Серверы появятся в приложении.','Paste your provider’s link or scan a QR code to load your servers.')],
 [t('Выберите сервер','Choose a server'),t('Выберите сервер сами или доверьте это NEIX. Клиент учтёт задержку и стабильность сети.','Pick a server or let NEIX compare latency and stability.')],
 [t('Задайте маршруты','Choose what to tunnel'),t('Пустите мессенджер через VPN, а игру оставьте на прямом соединении.','Send your messenger through the VPN and keep your game on a direct connection.')],
 [t('Откройте кабинет','Open your account'),t('У провайдеров с NEIX Connect можно привязать устройство, получать уведомления и продлевать подписку в кабинете.','With a NEIX Connect provider, link your device, receive alerts and renew in your provider’s account.')]
]
const local=t('Демо подключения','Connection demo')
function power(){return `<button type="button" class="power" aria-label="${local}" aria-pressed="true">${icon('power')}</button>`}
function server(i){return `<div class="server"><b class="flag f${i}"></b>${cities[i]}<small>▂▅▇　${[38,87,64][i]} ms</small></div>`}
function phone(live){
 if(showcase)return `<div class="phone ${live?'live':'story-phone'}"><div class="screen"></div></div>`
return `<div class="phone ${live?'live':'story-phone'}"><div class="screen">
<div class="status">9:41 <span>▴ ▴ ◒ ▰</span></div>
<div class="appbar">${brand}${icon('plus')}</div>
${live?`<div class="glass connection"><span class="vpn">●　${t('Защищено','Connected')} · TUN</span>
${power()}<strong class="timer">00:42:17</strong><small>${t('ВРЕМЯ СЕССИИ','SESSION TIME')}</small>
${server(0)}<div class="meter"><div>↓ 31,8 <small>Mbps</small></div><div>↑ 4,2 <small>Mbps</small></div></div></div>
<div class="glass sub"><b>${t('Моя подписка','Subscription')}</b> <span>12 h　⟳</span><p>${t('Осталось 18 дней','18 days left')}　　　　 59,8 GB</p><div class="bar"></div></div>`:
story.map(([title],i)=>`<div class="pane ${i?'':'visible'}"><h3>${[t('Подписки','Subscriptions'),t('Серверы','Servers'),t('Маршруты','Routes'),'NEIX Connect'][i]}</h3>
${[
`<div class="glass scan">${icon('plus')}${t('Добавить подписку','Add subscription')}</div><div class="glass rows"><b>${t('Из буфера обмена','Paste link')}</b><b>${t('Сканировать QR-код','Scan QR code')}</b></div>`,
`<div class="glass rows"><b>${t('Автовыбор','Auto select')}${icon('check')}</b>${[0,1,2].map(server).join('')}</div>`,
`<div class="glass rows"><b>${t('Всё через VPN','All via VPN')}</b><b>${t('Раздельное','Split tunneling')}${icon('check')}</b></div><div class="glass rows"><b>Telegram <em>VPN</em></b><b>${t('Игры','Games')} <em>${t('Напрямую','Direct')}</em></b></div>`,
`<div class="glass rows"><b>${t('Моя подписка','My subscription')}</b><div class="bar"></div><p>${t('До продления 3 дня','Renewal in 3 days')}</p><div class="cab">${t('Личный кабинет','My account')}</div></div><div class="glass rows"><b>${t('Устройство привязано','Device linked')}${icon('check')}</b></div>`
][i]}</div>`).join('')}
<div class="dock">${['home','server','route','sliders'].map(icon).join('')}</div>
</div></div>`}
const palette=['#7cf0c5','#aebaff','#ff79ae','#ffb845','#e8e4de','#76d4ff']
const options=(name,labels)=>`<div class="choices" data-prop="${name}">${labels.map((v,i)=>`<button aria-pressed="${!i}">${v}</button>`).join('')}</div>`
const hero={
silk:`<div class="scene device">${phone(true)}</div><div class="intro">
<div class="release"><i></i> ${t('Бесплатный VPN-клиент','Free VPN client')}</div>
<h1>${t('Твой клиент<br><em>на каждый день.</em>','Your everyday<br><em>VPN client.</em>')}</h1>
<p>${t('Подключай подписки, управляй маршрутами и пользуйся интернетом так, как удобно тебе.','Add your subscriptions, manage your routes and browse the way you like.')}</p>${primary}</div>`,
chrome:`<div class="sculpt"><div class="shadow"></div><canvas id="metal" aria-hidden="true"></canvas></div>
<div class="intro"><h1>${t('Ваш VPN. <em>Ваши правила.</em>','Your VPN. <em>Your rules.</em>')}</h1>
<p>${t('Один бесплатный клиент для всех ваших VPN-подписок.','One free client for all your VPN subscriptions.')}</p>${primary}</div>`,
orbit:`<div class="intro"><div class="release"><i></i> NEIX　/　VPN CLIENT</div>
<h1>${t('Выберите<br>свой маршрут<span>.</span>','Choose<br>your route<span>.</span>')}</h1>
<p>${t('Подключите подписку и решайте, какие приложения работают через VPN. Бесплатно на четырёх платформах.','Add your subscription and decide which apps use the VPN. Free on four platforms.')}</p>${primary}</div>
<div class="route-control"><span>${t('ДЕМО МАРШРУТА','ROUTE DEMO')}</span><div>${cities.map((city,i)=>`<button aria-pressed="${!i}">${city}</button>`).join('')}</div></div>`
}
const style=`<section class="studio section" id="style">
<div class="copy"><div class="kicker">${look}</div><h2>${t('Как вам<br>нравится.','Make it<br>yours.')}</h2>
<p>${t('Смените акцент, форму кнопки и стиль. Нажмите на кнопку питания, чтобы увидеть анимацию.','Pick a color, shape and style. Press the power button to preview the animation.')}</p>
<div class="palette">${palette.map((c,i)=>`<button aria-label="${t(['Мята','Лаванда','Малина','Янтарь','Жемчуг','Небо'][i],['Mint','Lavender','Berry','Amber','Pearl','Sky'][i])}" aria-pressed="${!i}" style="--swatch:${c}"></button>`).join('')}</div>
${options('style',[t('Стекло','Glass'),'Material'])}${options('shape',[t('Круг','Circle'),t('Квадрат','Square'),t('Лист','Leaf')])}
${options('light',[t('Тёмная','Dark'),t('Светлая','Light')])}</div>
<div class="stage"><div class="rings"></div>${phone(true)}</div></section>`
const split=`<section class="section split" id="split">
<div class="copy"><div class="kicker">${t('Демонстрация','Interactive demo')}　/　Split tunneling</div><h2>${t('Два пути<br>в сеть','Two ways<br>online')}</h2>
<p>${t('Переключайте приложения в демо. Выбранные пойдут через VPN, остальные подключатся напрямую.','Toggle apps in this demo. Selected apps use the VPN. The rest connect directly.')}</p></div>
<div class="diagram">${[t('Браузер','Browser'),t('Мессенджер','Chat'),t('Игры','Games')].map((v,i)=>`<button aria-pressed="${i!==2}">${icon(['globe','spark','plus'][i])} ${v}<i></i><b></b><small>${i===2?t('Напрямую','Direct'):'VPN'}</small></button>`).join('')}</div>
</section>`
const extra=theme==='orbit'?split:`<section class="desktop" id="desktop"><div class="kicker">NEIX　/　Desktop</div>
<h2>${theme==='chrome'?t('Стекло или Material?','Glass or Material?'):t('На большом экране','On the big screen')}</h2>
${theme==='chrome'?`<p>${t('Сдвиньте границу, чтобы сравнить два стиля.','Drag to compare the two styles.')}</p>`:options('desktop',[t('Стекло','Glass'),'Material'])}
<div class="monitor"><img loading="lazy" decoding="async" width="1280" height="800" ${showcase?"data-image":"src"}="${showcase?'assets/app/'+t('ru','en')+'-desktop-material.jpg':'assets/desktop-material.png'}" alt="NEIX · Material"><img loading="lazy" decoding="async" width="1280" height="800" ${showcase?"data-image":"src"}="${showcase?'assets/app/'+t('ru','en')+'-desktop-glass.jpg':'assets/desktop-home.png'}" alt="NEIX · Glass">
${theme==='chrome'?`<div class="divider">↔</div><input type="range" min="0" max="100" value="50" aria-label="${t('Сравнить стили','Compare styles')}">`:''}</div></section>`
const providers=`<section class="provider-section" id="providers">
<div class="copy"><div class="kicker">NEIX Premium</div>
<h2>${t('Провайдерам','For providers')}</h2>
<p>${t('Добавьте NEIX в список клиентов на странице подписки. Для обычного импорта Premium не требуется.','Add NEIX to the list of apps on your subscription page. Basic imports are free.')}</p>
<div class="actions"><a class="cta" href="${premiumPage}">NEIX Premium ${icon('right')}</a>${login}</div></div>
<div class="paths">
<a href="${manual}#remnawave"><strong>Remnawave</strong><span>${t('Правило ответа SRR и формат подписки','Response rule and subscription format')}</span>${icon('right')}</a>
<a href="${manual}#3x-ui"><strong>3x-ui</strong><span>${t('Сервер подписок, путь и Sub ID','Subscription server, path and Sub ID')}</span>${icon('right')}</a>
<a href="${manual}#premium"><strong>Premium · Connect</strong><span>${t('Домен, оформление и вход в кабинет','Domain, branding and account sign-in')}</span>${icon('right')}</a>
</div></section>`
const tour=`<section id="features" class="tour section">
<div class="stage">${phone(false)}</div>
<div class="copy"><div class="kicker">${features}</div><h2>${t('Внутри NEIX','Inside NEIX')}</h2>
<div class="steps">${story.map(([title,desc],i)=>`<button aria-expanded="${!i}"><strong>0${i+1}</strong>${title}${icon('plus')}<span>${desc}</span></button>`).join('')}</div></div></section>`
$('#app').innerHTML=`<header><div class="shell"><a href="#top">${brand}</a><nav>${nav}</nav><div class="tools">${showcase?login:''}<a class="lang" href="${showcase?(en?'index.html':'en.html')+'#top':('?lang='+(en?'ru':'en'))}">${icon('globe')} ${t('EN','RU')}</a><a href="#download" class="get">${dl} ${icon('down')}</a><button class="menu" aria-label="${t('Меню','Menu')}" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main><section class="hero" id="top"><canvas id="art" aria-hidden="true"></canvas><div class="shell">${hero[theme]}
<div class="edge"><a href="${theme==='chrome'?'#style':theme==='orbit'?'#split':'#features'}">${icon('arrow')} ${t('Листайте вниз','Scroll down')}</a><button class="motion"></button></div></div></section>
<div class="shell">${showcase?tour+style+split+extra:theme==='chrome'?style+extra+tour:theme==='orbit'?extra+tour+style:tour+style+extra}
<section id="download"><div class="kicker">NEIX　/　v${version}</div>
<h2>${t('Скачать NEIX','Download NEIX')}</h2>
<p>${t('Для подключения нужна подписка вашего провайдера.','You’ll need a subscription from your provider.')}</p>
<div class="downloads">${packages.map(([sys,info,files],i)=>`<div class="os ${i===os?'current':''}">${icon(sys)}<h3>${sys}</h3><span>${info}</span><div>${files.map(([label,f])=>`<a href="${url(f)}">${label} ${icon('down')}</a>`).join('')}${i===1?'<button class="qr">QR</button>':''}</div></div>`).join('')}</div>
<details><summary>${t('Как начать пользоваться NEIX?','How do I get started?')}</summary><p>${t('Установите приложение, нажмите «+» и добавьте ссылку или QR-код от вашего VPN-провайдера. Выберите сервер и нажмите кнопку подключения.','Install NEIX, tap + and add a link or QR code from your VPN provider. Select a server and press the power button.')}</p></details>
<details><summary>${t('Как получить обновление?','How do I update?')}</summary><p>${t('NEIX проверяет подписанные обновления. Установщики также доступны на','NEIX checks for signed updates. Installers are also available on')} <a href="${repo}/releases/latest">GitHub Releases ↗</a></p></details>
</section>${showcase?providers:''}</div></main>
<footer class="shell"><a href="#top">${brand}</a>${showcase?`<a href="${manual}">${help}</a>${login}`:''}<a href="${repo}/blob/main/docs/privacy.md">${t('Приватность','Privacy')}</a><a href="${showcase?'changelog/'+(en?'en.html':'index.html'):repo+'/releases'}">${t('История версий','Releases')}</a><a href="${repo}">GitHub ↗</a></footer>
<dialog><button aria-label="${t('Закрыть','Close')}">${icon('close')}</button><h3>NEIX · Android</h3><img src="assets/apk.svg?v=${version}" alt="QR Android APK"><a href="${url(packages[1][2][0][1])}">${dl} .apk</a></dialog>`

all('.pane').forEach(el=>el.setAttribute('aria-hidden','true'))
const menu=$('.menu'),header=$('header')
function toggleMenu(show){
 header.classList.toggle('open',show)
 menu.setAttribute('aria-expanded',show)
 menu.innerHTML=icon(show?'close':'menu')
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'))
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
$('.qr').onclick=()=>$('dialog').showModal()
$('dialog button').onclick=()=>$('dialog').close()
function group(sel,fn){
 const buttons=all(sel)
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(el=>el.setAttribute('aria-pressed',el===b))
  fn(i)
 })
}
if(!showcase)all('.diagram button').forEach(el=>el.onclick=()=>{
 const vpn=el.getAttribute('aria-pressed')!=='true'
 el.setAttribute('aria-pressed',vpn)
 el.querySelector('small').textContent=vpn?'VPN':t('Напрямую','Direct')

})
if($('.monitor input'))$('.monitor input').oninput=e=>$('.monitor').style.setProperty('--pos',e.target.value+'%')
let route=0
group('.palette button',i=>{
 $('.studio').style.setProperty('--tone',palette[i])
})
all('.choices').forEach(el=>{
 const key=el.dataset.prop
 group(`[data-prop="${key}"] button`,i=>{
  if(key==='desktop')$('.desktop').dataset.mode=i
  else $('.studio').dataset[key]=i
 })
})
group('.route-control button',i=>{route=i;invalidate()})
all('.power').forEach(b=>b.onclick=()=>{
 const screen=b.closest('.screen')
 const off=screen.classList.toggle('off')
 b.setAttribute('aria-pressed',!off)
 screen.querySelector('.vpn').textContent=off?t('Отключено','Offline'):t('●　Защищено · TUN','●　Connected · TUN')
 screen.querySelector('.timer').textContent=off?'00:00:00':'00:00:01'
 screen.querySelector('.meter').style.visibility=off?'hidden':'visible'
})
function step(n){
 all('.steps button').forEach((el,i)=>el.setAttribute('aria-expanded',i===n))
 all('.pane').forEach((el,i)=>el.classList.toggle('visible',i===n))
}
all('.steps button').forEach((el,i)=>el.onclick=()=>{
 const opened=el.getAttribute('aria-expanded')==='true'
 step(opened?-1:i)
 if(opened)all('.pane')[i]?.classList.add('visible')
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches
const motion=$('.motion')
function setMotion(value){
 paused=value
 document.documentElement.classList.toggle('paused',paused)
 const label=paused?t('Включить анимацию','Play animation'):t('Остановить анимацию','Pause animation')
 motion.setAttribute('aria-label',label)
 motion.title=label
 motion.innerHTML=icon(paused?'play':'pause')
 invalidate()
}
let redraw=true,pending=0,active=false
function schedule(){
 if(!pending&&active&&!document.hidden)pending=requestAnimationFrame(frame)
}
function invalidate(){
 redraw=true
 schedule()
}
function visibility(){
 if(active&&!document.hidden){last=0;invalidate()}
 else{cancelAnimationFrame(pending);pending=0}
}
setMotion(paused)
motion.onclick=()=>setMotion(!paused)
reduce.addEventListener('change',()=>setMotion(reduce.matches))
const heroEl=$('.hero'),art=$('#art'),device=$('.device')
let w,h,dpr,px=0,py=0,x=0,y=0,time=0,last=0,lastPaint=0,interactionUntil=0
const draw=makeScene(art)
const launch=document.body.hasAttribute('data-launch')?createLaunch(heroEl,device):null
function resize(){
 w=heroEl.clientWidth;h=heroEl.clientHeight
 // Limit pixel work on high-density phones and 4K displays. Text and the device stay native.
 dpr=showcase?Math.min(devicePixelRatio,1.35,Math.sqrt(760000/(w*h))):Math.min(devicePixelRatio,w<700?2:1.5)
 const width=Math.round(w*dpr),height=Math.round(h*dpr)
 if(art.width===width&&art.height===height)return
 art.width=width;art.height=height
 invalidate()
}
resize()
new ResizeObserver(resize).observe(heroEl)
new IntersectionObserver(([entry])=>{active=entry.isIntersecting;visibility()}).observe(heroEl)
document.addEventListener('visibilitychange',visibility)
heroEl.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 interactionUntil=performance.now()+500
 px=e.clientX/w-.5;py=e.clientY/h-.5
})
heroEl.onpointerleave=()=>{px=py=0}
let prevScroll=-1
function frame(now){
 pending=0
 if(!active||document.hidden)return
 if(!paused)schedule()
 if(!redraw&&(paused||now-last<1000/65))return
 const dt=last?Math.min(launch?.playing ? .25 : .06,(now-last)/1000):0
 last=now
 if(!paused)time+=dt
 const follow=1-Math.exp(-5*dt)
 x+=(px-x)*follow;y+=(py-y)*follow
 const shift=paused?0:Math.max(0,Math.min(scrollY/h,1))
 // Keep the phone responsive at display cadence, independent of the ambient waves.
 function backdrop(state){
  const interval=launch?.playing||now<interactionUntil?32:48
  if(showcase&&!redraw&&now-lastPaint<interval)return
  lastPaint=now
  draw(state)
 }
 if(launch?.playing && launch.frame({w,h,dpr,time,paused,shift,x,y,resize:redraw},backdrop)){
  redraw=false
  return
 }
 if(device)device.style.transform=`perspective(1400px) translate3d(0,${Math.sin(time*1.35)*8+shift*84}px,0) rotateZ(${9-shift*13+x*5}deg) rotateY(${-17+x*24+shift*20}deg) rotateX(${6-y*14}deg)`
 backdrop({w,h,dpr,time,x,y,shift,route,paused,dt,resize:redraw})
 redraw=false
}
const reveals=new IntersectionObserver(items=>items.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');reveals.unobserve(e.target)}
}),{threshold:.1})
all('.section,#download,.desktop').forEach(s=>reveals.observe(s))
const monitor=$('.monitor'),tourSection=$('.tour')
let scrollPending=false
function scrollFrame(){
 scrollPending=false
 if(paused)return
 const b=tourSection.getBoundingClientRect()
 if(monitor){
  const box=monitor.getBoundingClientRect()
  if(box.bottom>0&&box.top<innerHeight*1.3){
   const fraction=Math.max(0,Math.min(1,(box.top-innerHeight*.28)/innerHeight))
   monitor.style.transform=`perspective(1250px) rotateX(${fraction*27}deg) scale(${1-fraction*.13})`
  }
 }
 const p=(innerHeight*.2-b.top)/b.height
 if(p>0&&p<1&&innerWidth>800&&!tourSection.dataset.interacted){
  const n=Math.max(0,Math.min(3,Math.floor(p*4)))
  if(n!==prevScroll){prevScroll=n;step(n)}
 }
}
window.addEventListener('scroll',()=>{
 if(active)interactionUntil=performance.now()+300
 if(!paused&&!scrollPending){scrollPending=true;requestAnimationFrame(scrollFrame)}
},{passive:true})

;
'use strict'
// Extra sections for the public launch concept only.
;(()=>{
 const el=(parent,where,s)=>parent.insertAdjacentHTML(where,s)
 const desktopImages=new IntersectionObserver(rows=>{
  for(const entry of rows)if(entry.isIntersecting){
   entry.target.src=entry.target.dataset.image.replace(/\.jpg$/,'.'+(document.body.dataset.format||'jpg'))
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
 let target=0,active=false,loop=0,prev=0,clock=0,dirty=true,transitionUntil=0
 const planet=$('.planet canvas')
 let paint
 function orbit(now){
  loop=0
  if(!active||document.hidden)return
  // The slow idle rotation needs fewer repaints than a change of destination.
  const interval=now<transitionUntil?32:48
  if(dirty||(!paused&&now-prev>=interval)){
   paint??=drawOrbit(planet,true)
   const size=planet.clientWidth,ratio=Math.min(1.6,devicePixelRatio)
   if(planet.width!==Math.round(size*ratio))planet.width=planet.height=Math.round(size*ratio)
   const dt=Math.min(.09,(now-prev)/1000)
   if(!paused)clock+=dt
   paint({w:size,h:size,dpr:ratio,time:clock,x:0,y:0,shift:0,route:target,dt,paused})
   dirty=false;prev=now
  }
  if(!paused)loop=requestAnimationFrame(orbit)
 }
 function refresh(){dirty=true;if(active&&!document.hidden&&!loop)loop=requestAnimationFrame(orbit)}
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)refresh()}).observe(planet)
 new ResizeObserver(refresh).observe(planet)
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',refresh)
 function choose(i){
  if(target!==i)transitionUntil=performance.now()+1400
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
  [t('Личные маршруты','Personal routes'),true],
  [t('Наборы приложений провайдера','Provider app presets'),false],
  [t('Автоподбор по тарифам','Plan-specific server selection'),false],
  [t('Профили подключения','Connection profiles'),false],
  [t('Ссылка на кабинет в подписке','Portal link in subscription'),true],
  [t('Оформление провайдера','Provider branding'),false],
  [t('Рассылки по устройствам','Device campaigns'),false],
  [t('Расписание и цепочки сообщений','Schedules and sequences'),false],
  [t('Перенос подписок между доменами','Subscription domain migration'),false],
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
 const previewFont=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  card.classList.add('nearby')
  previewFont.disconnect()
 },{rootMargin:'500px'})
 previewFont.observe(card)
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
 const english={'v0.9.6':'Android updates, per-app routing, account access and stability','v0.9.5':'Privacy, VPN recovery on Android, network and subscription improvements','v0.9.4':'Server selection, VPN recovery, diagnostics, Premium and Connect','v0.9.3':'Server checks, VPN routing and interface improvements','v0.9.2':'Fixes and NEIX Connect pilot','v0.9.1':'Account portal, notifications and fixes'}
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

;
;(()=>{
 const {items,pick,animate,routes,language,floating}=window.neixDemo
 const page=name=>name+'/'+(en?'en.html':'index.html')
 const after=(id,html)=>$(id).insertAdjacentHTML('afterend',html)
 const pill=(cls,choices)=>`<div class="pills ${cls}">${items(choices)}</div>`
 const jump=$('.jump')
 jump.innerHTML=[['features',t('Демо','Demo')],['auto',t('Автовыбор','Auto')],['split',t('Приложения','Apps')],['privacy',t('Защита','Privacy')],['world',t('Глобус','Globe')],['dpi','DPI'],['desktop',t('Устройства','Devices')],['providers','Premium']].map(([key,title])=>`<a href="#${key}">${title}</a>`).join('')
 $('.try-neix span').remove()
 $('.try-neix').insertAdjacentHTML('beforeend',`<a class="provider-cta second" href="${page('premium')}">${t('Я провайдер','For providers')} ${icon('right')}</a>`)
 after('#features',`<section class="chapter" id="auto"><div><div class="kicker">${t('Автовыбор · Демо','Auto select · Demo')}</div><h2>${t('Пинг решает<br>не всё.','Beyond<br>the ping.')}</h2><p>${t('NEIX учитывает задержку, её разброс и неудачные проверки. Посмотрите, что произойдёт при обрыве связи.','NEIX considers latency, its variation and failed probes. Try losing a connection.')}</p>
 <div class="pills"><button class="interrupt">${t('Имитировать обрыв','Simulate outage')}</button><button class="again">${t('Восстановить','Restore')}</button></div></div>
 <div class="lab-box"><div class="lab-label">${t('За последние 2 минуты','Last 2 minutes')}<span>${t('Пример','Simulation')}</span></div><div class="probes"></div><output class="lab-note" aria-live="polite"></output><details><summary>${t('Диагностика подключения','Connection diagnostics')}</summary><p>${t('Подготовка · 120 мс. Маршруты · 80 мс. Соединение · 430 мс. В истории подключений есть фильтр «Только обрывы».','Setup · 120 ms. Routing · 80 ms. Connection · 430 ms. Filter connection history by interruptions.')}</p><button class="udp">${t('Показать пример UDP-проверки','Show a sample UDP check')}</button><output></output></details></div></section>`)
 let timeout
 function showNetwork(fail=false,recovering=false){
  const best=fail?2:1
  $('.probes').innerHTML=[t('Франкфурт','Frankfurt'),t('Амстердам','Amsterdam'),t('Хельсинки','Helsinki')].map((city,i)=>{
   const down=i===1&&fail,chosen=i===best&&!recovering
   const values=down?[20,17,22,12,24,16,30,30,30,30]:[[19,4,24,12,7,28,5,21,3,17],[16,18,16,18,17,16,17,18,16,17],[10,14,9,13,16,12,14,10,14,12]][i]
   return `<div class="probe" data-picked="${chosen}"><div><b>${city}</b><small>${down?t('Нет связи','Offline'):chosen?t('Выбран','Selected'):i?t('Резерв','Standby'):t('Нестабильно','Unstable')}</small></div><svg aria-hidden="true" viewBox="0 0 90 32"><polyline points="${values.map((v,n)=>[n*10,v].join(',')).join(' ')}" fill="none" stroke="${i===0||down?'#e4ad85':'currentColor'}" stroke-width="2"/></svg><div>${down?'—':[42,56,78][i]+' ms'}<small>${down?100:i?0:12}% ${t('сбоев','failed')}</small></div></div>`
  }).join('')
  $('#auto .lab-note').textContent=recovering?t('Соединение прервано. Проверяем резерв…','Connection lost. Checking backup…'):fail?t('Подключение восстановлено через Хельсинки.','Reconnected via Helsinki.'):t('Амстердам отвечает стабильнее Франкфурта.','Amsterdam is more reliable than Frankfurt.')
  $('#auto .interrupt').disabled=fail
  $('#auto .again').disabled=!fail
 }
 showNetwork()
 $('.interrupt').onclick=()=>{showNetwork(true,true);timeout=setTimeout(()=>showNetwork(true),paused?0:1150)}
 $('#auto .again').onclick=()=>{clearTimeout(timeout);showNetwork()}
 $('.udp').onclick=()=>{$('.udp+output').textContent=t('7 из 8 DNS-ответов пришли вовремя. Это проверка пути до DNS-сервера.','7 of 8 DNS replies arrived in time. This checks the path to the DNS server.')}
 const split=$('#split')
 split.querySelector('p').textContent=t('Выберите подписку и попробуйте совместить свой список с правилами провайдера. NEIX запоминает выбор отдельно для каждой подписки.','Choose a subscription and combine your personal list with provider rules. NEIX remembers your choice separately for each subscription.')
 split.querySelector('.copy').insertAdjacentHTML('beforeend',`<p class="lab-note">${t('Наборы доступны в TUN на Android, Android TV и Windows. Личные правила можно использовать без Premium.','Presets require TUN on Android, Android TV or Windows. Personal rules work without Premium.')}</p><a class="lab-link" href="${manual}#apps">${t('Как устроены режимы','How presets work')} →</a>`)
 const diagram=split.querySelector('.diagram')
 diagram.className='lab-box lab-routes'

 routes(diagram)
 const dpi=$('.trace')
 dpi.insertAdjacentHTML('beforeend',`<div class="strategy"><div class="lab-label">${t('Стратегия сети','Network strategy')}</div>${pill('nets',['Wi-Fi','LTE'])}<button class="probe-dpi">${t('Подобрать стратегию','Find strategy')}</button><small role="status"></small></div>`)
 let net=0
 const tried=[false,false]
 const strategy=()=>{
  $('.strategy small').textContent=tried[net]?t('Для этой сети сохранён вариант ','Saved for this network · ')+(net?'B':'A')+t('. Ручной выбор важнее.','. Manual choice takes priority.'):t('Демо · Сеть ещё не проверена','Demo · No test for this network')
 }
 pick($('.nets'),i=>{net=i;strategy()})
 $('.probe-dpi').onclick=()=>{tried[net]=true;strategy();animate($('.strategy small'))}
 strategy()
 $('.dpi .presets').addEventListener('click',()=>{$('.strategy').hidden=dpi.classList.contains('tunnel')})
 const desk=$('#desktop')
 desk.insertAdjacentHTML('afterbegin',pill('device-tabs',['Windows','Android','Android TV']))
 desk.insertAdjacentHTML('beforeend',`<div class="platform-example" hidden></div>`)
 const demo=$('.platform-example')
 pick($('.device-tabs'),i=>{
  desk.querySelector('.monitor').hidden=!!i;desk.querySelector('.choices').hidden=!!i
  demo.hidden=!i;demo.replaceChildren()
  if(!i)return
  if(i===1){
   demo.innerHTML=`<img class="lab-screen" alt="NEIX Android" src="assets/app/${t('ru','en')}-on.${document.body.dataset.format||'jpg'}"><div><div class="kicker">Android · APK</div><h3>${t('Загрузка в фоне','Background download')}</h3><p>${t('Обновление может продолжиться при выключенном экране. Если сервер поддерживает докачку, прогресс сохранится. Установку подтверждаете вы.','An update can download with the screen off. Resume works on supported servers. You confirm installation.')}</p><progress value="38" max="100"></progress><output>38%</output><button class="lab-link">${t('Продолжить в демо','Resume demo')}</button></div>`
   demo.querySelector('button').onclick=e=>{e.currentTarget.disabled=true;const bar=demo.querySelector('progress');const timer=setInterval(()=>{if(!bar.isConnected){clearInterval(timer);return}bar.value+=paused?62:4;demo.querySelector('output').textContent=bar.value+'%';if(bar.value===100){clearInterval(timer);demo.querySelector('output').textContent=t('Готово к установке · Демо','Ready to install · Demo')}},115)}
  }else{
   demo.innerHTML=`<div class="tv-shell"><img class="brand" alt="NEIX" src="assets/brand.svg"><div><b>${t('Управление с пульта','Remote control')}</b><p>${t('Демо · Стрелки и Enter','Demo · Arrows and Enter')}</p>${pill('tv-cities',cities)}</div><button class="tv-power" aria-label="VPN" aria-pressed="true">${icon('power')}</button><output></output></div>`
   const power=$('.tv-power'),list=$('.tv-cities');let chosen=0
   function tune(){demo.querySelector('output').textContent=power.getAttribute('aria-pressed')==='true'?cities[chosen]+' · VPN':t('Отключено','Offline')}
   pick(list,n=>{chosen=n;tune()})
   power.onclick=()=>{power.setAttribute('aria-pressed',String(power.getAttribute('aria-pressed')!=='true'));tune()}
   list.onkeydown=e=>{const dir={ArrowUp:-1,ArrowDown:1,ArrowLeft:-1,ArrowRight:1}[e.key];if(dir){e.preventDefault();const n=([...list.children].indexOf(e.target)+dir+3)%3;list.children[n].focus()}}
   tune()
  }
  animate(demo)
 })
 const privacy=$('#privacy')
 privacy.insertAdjacentHTML('beforeend',`<div class="privacy-lab lab-box"><div><div class="kicker">Android · ${t('Демо','Demo')}</div><h3>${t('Центр конфиденциальности','Privacy center')}</h3><p>${t('Посмотрите, какие данные и приложения остаются вне туннеля. Параметры на устройстве не меняются.','Explore what stays outside the tunnel. This will not change device settings.')}</p><output class="lab-note" aria-live="polite"></output></div><div>${[t('DNS через VPN','DNS via VPN'),t('Банк вне VPN · VPN Atlas','Bank outside VPN · VPN Atlas'),t('Блокировать без VPN','Block without VPN'),t('Делиться диагностикой качества','Share quality diagnostics')].map((v,i)=>`<label class="lab-toggle">${v}<input type="checkbox" ${i<2?'checked':''}></label>`).join('')}</div></div>`)
 function protect(){
  const [dns,atlas,block,share]=all('.privacy-lab input').map(x=>x.checked)
  $('.privacy-lab output').textContent=[dns?t('DNS в туннеле.','DNS inside VPN.'):t('Системный DNS.','System DNS.'),!atlas?t('Банк через VPN.','Bank via VPN.'):block?t('У банка может не быть сети.','Bank may be offline.'):t('Банк видит обычный IP.','Bank sees your regular IP.'),share?t('Диагностика включена.','Sharing diagnostics.'):t('Диагностика выключена.','Diagnostics off.')].join(' ')
 }
 $('.privacy-lab').onchange=protect;protect()
 $('#download').insertAdjacentHTML('beforeend',`<a class="lab-link" href="${page('download')}">${t('Инструкции по установке','Installation guide')} →</a>`)
 $('#updates .second').href=page('changelog')
 $('#plans .actions').insertAdjacentHTML('afterbegin',`<a class="lab-link" href="${page('premium')}#panel">${t('Попробовать панель','Explore dashboard')} →</a>`)
 floating([['#top','↑'],['#features',t('Демо','Demo')],[page('premium'),'Premium'],['#download',dl]])
 language($('.lang'))
 const enter=new IntersectionObserver(rows=>{for(const r of rows)if(r.isIntersecting){r.target.classList.add('appear');enter.unobserve(r.target)}})
 all('.lab-box,.entries a,.tv-shell').forEach(n=>enter.observe(n))
 if(location.hash)document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
})()
