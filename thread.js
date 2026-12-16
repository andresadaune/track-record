// Sample the same number of chrome discs along each path so adjacent forms
// can share one buffer throughout a chapter change.
function makeThread(panels,notes){
 const N=960,{sin,cos,PI}=Math,tau=2*PI
 const camera=document.createElement('canvas')
 let draw,selected=0,from=0,start=-1,previous='',frame=0
 const art=panels.map(el=>{
  const c=document.createElement('canvas')
  c.setAttribute('aria-hidden','true')
  el.querySelector('svg').replaceWith(c)
  return c
 })
 const castCanvas=$('.cast canvas')
 const view=document.querySelector('.visual'),screen=view.querySelector('canvas')
 const shape=(fn,density=1)=>{
  const pts=[]
  for(let i=0;i<N*density;i++){
   const k=i/(N*density),p=fn(k);let q=fn(k+.0001)
   if(Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2])>.055)q=fn(k-.0001)
   pts.push(...p.slice(0,3),q[0]-p[0],q[1]-p[1],q[2]-p[2],p[3])
  }
  return pts
 }
 function line(t,points,r){
  const u=t*(points.length-1),i=Math.min(points.length-2,Math.floor(u)),a=points[i],b=points[i+1]
  return [...a.map((v,j)=>v+(b[j]-v)*(u-i)),r]
 }
 const knot=shape(t=>{
  const a=t*tau,r=2.1+.94*cos(3*a)
  return [r*cos(2*a),r*sin(2*a),1.28*sin(3*a),.77]
 })
 // Curiosity, adaptation, navigation, drive, feedback and accumulated experience.
 const symbols=[
  shape(t=>t<.76?[-.82+2.03*cos(t*tau/.76),-.48+2.03*sin(t*tau/.76),.35*sin(t*tau/.76),.355]:line((t-.76)/.24,[[.68,.9,0],[1.24,1.35,0],[3.3,2.4,.28]],.385)),
  shape(t=>{
   // Tail unfurls into the spine. The raised eye sits in front of the casque.
   if(t<.31){
    const u=t/.31,a=10.6*(u-1)-.37,d=.1+1.58*u
    return [-2.64+d*cos(a),.54+d*sin(a),.02,.08+.18*u]
   }
   if(t<.56){
    const u=(t-.31)/.25
    return [-1.1+3.68*u,-.08-.86*sin(u*PI*.86),0,.215+.66*sin(PI*u)**.82]
   }
   if(t<.69)return line((t-.56)/.13,[[1.92,-.72,.1],[2.38,-2.05,.12],[2.76,-1.68,.16],[3.85,-.85,.08],[3.62,-.54,.12],[2.31,-.54,.18],[1.92,-.72,.1]],.32)
   if(t<.76){const a=(t-.69)*tau/.07;return [2.83+.37*cos(a),-1.19+.37*sin(a),.79,.141]}
   if(t<.78)return [2.83,-1.19,.96+(t-.76)*9,.165]
   if(t<.92){
    const u=(t-.78)/.07,i=Math.floor(u),x=i?1.67:-.44,d=i?1:-1
    return line(u-i,[[x,-.48,.67],[x+d*.62,.58,.7],[x+d*.22,1.27,.62],[x+d*.79,1.26,.51],[x+d*.89,1.48,.5]],.18)
   }
   return line((t-.92)/.08,[[-1.28,1.48,.28],[3.95,1.38,.25]],.125)
  }),
  shape(t=>line(t,[[-4,2,0],[-4,-2,0],[-.2,-2,.6],[-.2,.7,1],[-2,.7,1],[-2,-.55,0],[-2,2,-1],[1.5,2,-1],[1.5,-2,0],[4,-2,0],[4,2,0]],.28)),
  shape(t=>line(t,[[-4,1.9,0],[-1.65,-1.16,.5],[.5,1.9,0],[-.53,.39,.2],[1.32,-2.14,.65],[4,1.9,0]],.34)),
  shape(t=>{
   const sign=t<.5?1:-1,u=2*t%1,v=.24+u*3.14
   if(u<.8)return [sign*2.7*cos(v),sign*2.05*sin(v),.49*cos(v),.284]
   return line((u-.8)*5,[[-2.92*sign,.03*sign,-.48],[-2.56*sign,.85*sign,-.48],[-1.34*sign,.34*sign,-.48]],.3)
  }),
  shape(t=>{const u=t*6,i=Math.floor(u),b=tau*u;return [(1.48+i*.265)*cos(b),(i-2.5)*.81+.52*sin(b),1.57*sin(b),.195]})
 ]
 // Bent tubular chair with a curved back, seat rails and splayed feet.
 function chair(t){
  const u=t*12,i=Math.floor(u),v=u-i,side=i%2?1:-1
  if(i<2)return [side*(.95-.19*v),1.44-3.04*v,-.65-.22*v,.118]
  if(i<4)return [side*(.94-.18*v),1.44-1.36*v,.91-.14*v,.118]
  if(i<6)return [side*.78,.08-.09*sin(v*PI),.8-1.56*v,.13]
  if(i===6)return [.8*cos(v*PI),.08,.8+.09*sin(v*PI),.14]
  if(i>=8)return [(v-.5)*1.6,.08+.04*sin(v*PI),.46-(i-8)*.37,.14]
  return [.79*cos(v*PI),-1.39-.08*sin(v*PI),-.88-.22*sin(v*PI),.265]
 }
 function seat(t,size){
  const [x,y,z,r]=chair(t)
  return [size*(.84*x+.53*z),size*(.94*y+.31*z-.18*x),size*(.82*z-.52*x-.31*y),size*r]
 }
 const single=shape(t=>{
  const [x,y,z,r]=furniture(t)
  return [1.96*(.84*x+.53*z),1.96*(.94*y+.31*z-.18*x),1.96*(.82*z-.52*x-.31*y),r*1.96]
 })
 // A steel transmission tower with cross-bracing and a second truss in depth.
 const truss=[[-1.9,3.55],[-.6,.15],[-.7,-2.05],[0,-3.5],[.7,-2.05],[.6,.15],[1.9,3.55],[-1.35,2.14],[.87,.98],[-.6,.15],[.7,-2.05],[-.7,-2.05],[.6,.15],[-.87,.98],[1.35,2.14],[-1.9,3.55]]
 const tower=shape(t=>{
  const i=Math.floor(t*4),v=4*t-i
  if(i<2)return line(v,truss.map(([x,y])=>[x+(i-.5)*.51,y+(i-.5)*.23,i-.5]),.135)
  const y=i===2?-2.04:-.32,w=i===2?2.45:3.12
  return line(v,[[-w,y+.63,0],[-w,y,0],[-.6,y-.68,0],[.6,y-.68,0],[w,y,0],[w,y+.63,0],[w,y,0],[-w,y,0]],.155)
 })
 const clockShape=(t,rotation=0)=>{
  const a=t*tau/.625
  if(t<.625)return [3.17*cos(a),3.17*sin(a),.1,.4]
  if(t<.875)return line((t-.625)*4,[[sin(rotation)*2.36,-cos(rotation)*2.36,.16],[0,0,.16],[1.9*sin(2.07+rotation/12),-1.9*cos(2.07+rotation/12),.16]],.235)
  const u=Math.floor((t-.875)*96)*PI/6
  const r=2.42+.32*((t-.875)*96%1)
  return [r*cos(u),r*sin(u),.2,.109]
 }
 const clock=shape(clockShape),finalClock=shape(t=>clockShape(t,tau*2))
 // Assign short runs of discs to nearby runs in the next object. Each target
 // run is used exactly once, with its winding chosen to minimise travel.
 function matchRuns(source,target){
  const run=20,n=N/run,step=run*7
  function cost(i,j,reverse){
   let sum=0
   for(let h=0;h<run;h+=3){
    const a=i*step+h*7,b=j*step+(reverse?run-1-h:h)*7
    sum+=(source[a]-target[b])**2+(source[a+1]-target[b+1])**2+.23*(source[a+2]-target[b+2])**2
   }
   return sum
  }
  const scores=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
   const a=cost(i,j,false),b=cost(i,j,true)
   return {d:Math.min(a,b),reverse:b<a}
  }))
  const ids=Array.from({length:n},(_,i)=>i)
  for(let pass=0;pass<12;pass++){
   let changed=false
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const a=ids[i],b=ids[j]
    if(scores[i][a].d+scores[j][b].d>scores[i][b].d+scores[j][a].d){
     ids[i]=b;ids[j]=a;changed=true
    }
   }
   if(!changed)break
  }
  const output=[]
  ids.forEach((j,i)=>{
   const flip=scores[i][j].reverse
   for(let h=0;h<run;h++){
    const b=j*step+(flip?run-1-h:h)*7
    const a=i*step+h*7
    const sign=source[a+3]*target[b+3]+source[a+4]*target[b+4]+source[a+5]*target[b+5]<0?-1:1
    output.push(target[b],target[b+1],target[b+2],sign*target[b+3],sign*target[b+4],sign*target[b+5],target[b+6])
   }
  })
  return output
 }
 const chairToTower=matchRuns(single,tower),towerToClock=matchRuns(tower,clock)
 function paint(dest,a,b,k,angle,light=-1){
  const width=dest.clientWidth,height=dest.clientHeight
  const stamp=dest._pose
  if(stamp&&stamp.a===a&&stamp.b===b&&stamp.k===k&&stamp.angle===angle&&stamp.light===light&&stamp.width===width&&stamp.height===height)return
  dest._pose={a,b,k,angle,light,width,height}
  if(!width||!height)return
  const coverArt=dest.classList.contains('orbit')
  const ratio=coverArt?Math.min(window.lean?1.3:1.75,Math.max(1,Math.sqrt(6400000/(width*height))),4096/width):
   Math.min(window.lean?1.35:2,dest===screen&&mobile.matches?1.5:2,Math.max(devicePixelRatio||1,mobile.matches?1:1.25),1400/width),w=Math.round(width*ratio),h=Math.round(height*ratio)
  if(dest.width!==w||dest.height!==h){dest.width=w;dest.height=h}
  if(draw===undefined){try{draw=metal(camera,true)}catch{draw=null}}
  const hiring=dest===castCanvas||art.includes(dest)
  const g=dest.getContext('2d'),S=dest===rig&&mobile.matches?Math.min(width/6.05,height/8.35):dest.classList.contains("orbit")?Math.max(width*.153,height*.147):Math.min(width/9.6,height/(hiring?6.55:dest===screen?7.84:dest===rig||dest===field||dest.classList.contains("obj")?8.35:5.7))
  const weight=dest===screen||dest===dining||coverArt?1:dest===rig?1.24:1.32
  const data=dest._verts?.length===a.length?dest._verts:(dest._verts=new Float32Array(a.length)),C=cos(angle),D=sin(angle)
  const f=j=>a[j]+(b[j]-a[j])*k
  for(let i=0;i<a.length;i+=7){
   const x=f(i),z=f(i+2),dx=f(i+3),dz=f(i+5)
   data[i]=x*C-z*D;data[i+1]=f(i+1);data[i+2]=z*C+x*D;data[i+3]=dx*C-dz*D;data[i+4]=f(i+4)+.000001;data[i+5]=dx*D+dz*C;data[i+6]=f(i+6)*weight
  }
  g.clearRect(0,0,w,h)
  if(draw){
   if(camera.width!==w||camera.height!==h){camera.width=w;camera.height=h}
   const eye=a===symbols[1]&&k<.32||b===symbols[1]&&k>.68
   draw(data,width,height,S,hiring?(eye?-4:-3):light)
   g.drawImage(camera,0,0)
  }else{
   const eyeActive=a===symbols[1]&&k<.32||b===symbols[1]&&k>.68
   const points=Array.from({length:data.length/7},(_,i)=>[...data.slice(i*7,i*7+7),Math.floor(i/192)]).sort((a,b)=>a[2]-b[2])
   g.save();g.translate(w/2,h/2);g.scale(S*ratio,S*ratio)
   for(const [x,y,z,dx,dy,dz,r,activeLayer] of points){
    const pupil=eyeActive&&x>2.78&&x<2.88&&y< -1.16&&y> -1.22&&z>.9
    const fill=g.createLinearGradient(x-r,y-r,x+r,y+r)
    ;(pupil||light>=0&&activeLayer===light?['#563800','#ffde28','#fff4ba','#db9f00','#ffe341','#ae7900']:['#07090e','#fff','#53616e','#14161a','#eafaff','#222']).forEach((v,j)=>fill.addColorStop(j/5,v))
    g.fillStyle=fill;g.beginPath();g.ellipse(x,y,r*Math.max(Math.hypot(dx,dy)*6/r,.26,Math.abs(dz)/Math.hypot(dx,dy,dz)),r,Math.atan2(dy,dx),0,tau);g.fill()
   }
   g.restore()
  }
 }
 const rig=$('.machine canvas'),leaders=$('.machine svg'),roles=all('.scope li'),field=$('.scene canvas')
 const lines=roles.map((_,i)=>{
  const g=document.createElementNS(leaders.namespaceURI,'g')
  g.innerHTML='<path/><circle r=".57"/><text>0'+(i+1)+'</text>'
  leaders.append(g);return g
 })
 function coil(spacing,angle,spread=0){
  return shape(t=>{
   const i=Math.floor(t*5),a=t*tau*5+angle+i*.31
   const c=2.24+.19*cos(i*1.6)+spread*.36
   return [c*cos(a)+spread*2.15*sin(i*3.7),spacing*(i-2)+.55*sin(a)+.11*sin(a*3+angle)+spread*cos(i*2),c*sin(a),.31]
  })
 }
 const dispersed=coil(1.6,.6,1),core=coil(.46,2)
 const rim=shape(t=>{
  if(t<.625){const a=t*tau/.625;return [3.02*cos(a),3.02*sin(a),0,.57]}
  if(t<.875){
   const f=(t-.625)*40,a=Math.floor(f)*tau/10,d=.55+2.18*(f%1)
   return [d*cos(a+.15*d),d*sin(a+.15*d),.18,.104]
  }
  const a=(t-.875)*tau*8
  return [.65*cos(a),.65*sin(a),.15,.28]
 })
 // One continuous rail from the floor into the curved back of each cantilever chair.
 function furniture(t){
  if(t<.69)return line(t/.69,[[-.76,-1.5,-.83],[-.76,0,-.7],[-.76,.04,.7],[-.76,1.39,.94],[-.76,1.39,-.84],[.76,1.39,-.84],[.76,1.39,.94],[.76,.04,.7],[.76,0,-.7],[.76,-1.5,-.83]],.083)
  const u=(t-.69)/.31
  if(u<.42)return [-.76*cos(u*PI/.42),-1.44,-.83-.14*sin(u*PI/.42),.235]
  const l=(u-.42)/.58*4
  return [(l%1-.5)*1.5,0,.57-Math.floor(l)*.33,.182]
 }
 const table=shape(t=>{
  if(t<.72){
   const u=t/.12,i=Math.min(5,Math.floor(u)),b=(i+1)*tau/6+.35,[x,y,z,r]=furniture(u-i)
   if(i===2)return [20+x,20+y,z,r]
   const X=x*.72,Z=z*.72-3.1,depth=Z*cos(b)-X*sin(b)
   return [X*cos(b)+Z*sin(b),y*.71+depth*.45,depth*.84-y*.36,r*.82]
  }
  if(t<.89){
   const a=(t-.72)/.17*tau*12,d=2.31*Math.sqrt((t-.72)/.17)
   return [d*cos(a),-.46+.45*d*sin(a),d*.84*sin(a),.145]
  }
  if(t<.93)return [0,-.46+(t-.89)*39,0,.17]
  if(t<.96){const a=(t-.93)*tau/.03;return [1.12*cos(a),1.06+.45*sin(a),.93*sin(a),.13]}
  const i=t<.98?-1:1,u=(t-.96)% .02/.02,b=u*tau*3
  const rad=u<.2?.18:u<.55?.024:.214*Math.min(1,(u-.55)*4)
  return [i*.77+rad*cos(b),-.57-u*.96+.065*sin(b),.2+rad*sin(b),.035]
 },4)
 // Pre-sample the six local position and tangent channels once. Avoid rebuilding
 // hundreds of curves or resizing a render target during a touch gesture.
 const localChair=shape(furniture),movingChair=new Float32Array(localChair.length)
 let lastTurn=-1
 function swivel(turn){
  if(turn===lastTurn)return
  lastTurn=turn
  const phase=PI+.35+(PI+.21)*turn,C=cos(phase),D=sin(phase),u=.72+1.24*turn
  for(let i=0;i<localChair.length;i+=7){
   for(let j=i;j<=i+3;j+=3){
    const x=localChair[j],y=localChair[j+1],z=localChair[j+2],d=z*C-x*D
    movingChair[j]=u*(x*C+z*D)
    movingChair[j+1]=u*(y*(.986-.046*turn)+d*(.45-.09*turn))
    movingChair[j+2]=u*(d*(.84+.13*turn)-y*(.5-.19*turn))
   }
   movingChair[i+6]=localChair[i+6]*(.82+turn*1.14)
  }
 }
 const leaderModels=[
  shape(t=>{const a=t*tau*2,s=t<.5?-1:1;return [s*1.45+2.18*cos(a),1.76*sin(a),s*sin(a)*1.46,.48]}),
  shape(t=>{const a=t*tau*5;return [3.15*cos(a),.21*(Math.floor(t*5)-2)+1.4*sin(a),1.9*sin(a),.31]}),
  shape(t=>{const a=t*3,i=Math.floor(a);return line(a-i,[[-3.4+2.1*i,-2.14,0],[-1.42+2.1*i,0,1.3],[-3.4+2.1*i,2.14,0]],.48)})
 ]
 const openModels=[
  shape(t=>{const a=t*tau*2,s=t<.5?-1:1;return [s*2.52+1.63*cos(a),1.8*sin(a),s*sin(a)*1.3,.46]}),
  shape(t=>{const a=t*tau*5;return [3.15*cos(a),(Math.floor(t*5)-2)*1.13+1.15*sin(a),1.9*sin(a),.31]}),
  shape(t=>{const a=t*3,i=Math.floor(a);return line(a-i,[[-3.9+2.7*i,-2.14,0],[-1.92+2.7*i,0,1.3],[-3.9+2.7*i,2.14,0]],.48)})
 ]
 // The table and its detached chair use a shared, layout-independent clock.
 function pull(rect,H){
  const start=mobile.matches?.32:Math.min(.11,(rect.height/H)*.16)
  if(mobile.matches)return ease((H*start-rect.top)/(H*.46))
  const distance=notes[0].getBoundingClientRect().top-rect.top
  return ease((H*start-rect.top)/Math.max(.35*H,distance+H*(start-.39)))
 }
 const classroom=shape(t=>{
  const u=t*10,i=Math.floor(u),f=u-i
  const [x,y,z,r]=seat(f,.79)
  return [(i%5-2)*1.86+x,(i<5?-1:1)*1.56+y,z,r]
 })
 const pair=shape(t=>{
  const u=t*10,i=Math.floor(u),f=u-i
  const [x,y,z,r]=seat(f,1.68)
  return [(i%2?1:-1)*1.98+x,y,z,r]
 })
 const emptySeats=classroom.slice()
 for(let n=0;n<N;n++){
  const i=Math.floor(n*10/N),j=n*7
  if(i===2||i===7)for(let l=0;l<7;l++)emptySeats[j+l]=pair[j+l]
  else{emptySeats[j]*=1.48;emptySeats[j+1]*=1.6;emptySeats[j+6]=.0001}
 }
 const two=shape(t=>{
  const [x,y,z,r]=seat(t*2%1,1.68)
  return [(t<.5?-1:1)*1.98+x,y,z,r]
 })
 const twoToTower=matchRuns(two,tower)
 // A key for ownership. The clock bezel contracts into the bow.
 const key=shape(t=>{
  const a=t*tau/.625
  const [x,y,z,r]=t<.625?[-2.06+1.47*cos(a),1.47*sin(a),.1,.39]:
   line((t-.625)/.375,[[-.59,0,0],[3.6,0,0],[3.6,1.22,0],[2.98,1.22,0],[2.98,.4,0],[2.14,.4,0],[2.14,1.06,0],[1.61,1.06,0],[1.61,.39,0],[-.59,.39,0]],.23)
  return [.79*x+.61*y,.61*x-.79*y,z+.065*x,r]
 })
 const clockToKey=matchRuns(finalClock,key)
 const standards=all('.principle'),dining=$('.tableau'),wheel=$('.wheel'),apex=$('.apex')
 function beats(H,still){
  const flow=$('.leaderFlow'),box=flow.getBoundingClientRect()
  if(box.width&&box.bottom>0&&box.top<H){
   const models=[leaderModels[0],openModels[1],openModels[2]]
   const k=standards.slice(1).reduce((v,c)=>v+ease((box.top+box.height*1.8-c.closest('dt').getBoundingClientRect().top)/(box.height*.64)),0)
   const j=Math.min(1,Math.floor(k))
   paint(flow,models[j],models[j+1],still?Math.round(k-j):k-j,still?0:.15*sin(k*PI))
  }
  standards.forEach((canvas,i)=>{
   const r=canvas.getBoundingClientRect()
   if(r.top>=H||r.bottom<=0)return
   const k=still?1:ease((H*.97-r.top-i*H*.045)/(H*.38))
   paint(canvas,i?leaderModels[i]:openModels[i],i?openModels[i]:leaderModels[i],k,.24*(1-k))
  })
  const rect=dining.getBoundingClientRect()
  if(rect.bottom>0&&rect.top<H){
   const k=still?1:ease((H-rect.top)/(rect.height*.68))
   const leave=still?0:pull(rect,H)
   dining.style.opacity=(1-leave)*(.24+.76*k)
   paint(dining,table,table,0,0)
   
  }
 }
 function business(H,still){
  const m=mobile.matches,area=$('.scope').getBoundingClientRect()
  const stack=rig.parentElement
  const article=stackSection.getBoundingClientRect()
  if(article.bottom>=0){
  if(!m&&!still){
   const size=stack.offsetHeight
   const centre=Math.max(size*.5+36,Math.min(article.height-size*.5-24,H*.555-article.top))
   stack.style.top='0px'
   stack.style.translate='0 '+centre+'px'
  }else if(stack.style.top){stack.style.removeProperty('top');stack.style.removeProperty('translate')}
  const r=rig.getBoundingClientRect()
  if(r.top<H&&r.bottom>0){
   const progress=still?.44:clamp((H-area.top)/(H+area.height))
   const stage=m?clamp((H*.86-area.top)/(.48*H)):clamp((progress-.28)*3.35)
   const light=still?-1:Math.min(4,Math.floor(stage*5))
   const merge=still?0:ease(m?(.54*H-area.bottom)/(.44*H):(H*.63-area.bottom)/(H*.37))
   const gap=(m?r.height/5/Math.min(r.width/6.05,r.height/8.35):1.47)*(1-.79*merge),model=coil(gap,progress*3)
   paint(rig,symbols[5],model,still?1:m?ease((H-r.top)/(r.height*.54)):ease((H*.93-article.top)/(H*.43)),0,light)
   roles.forEach((v,i)=>{
    v.classList.toggle('lit',light===i&&merge<.7)
    if(m)return
    const g=lines[i],edge=i%2?4:96,dy=50+(i-2)*17
    // Attach the leader to the outermost disc of its own ring.
    const count=N/5
    let j=i*count*7
    for(let n=1;n<count;n++){
     const point=7*(i*count+n)
     if((model[point]-model[j])*(i%2?-1:1)>0)j=point
    }
    const x=50+model[j]*100/9.6,y=50+model[j+1]*100/9.6
    g.setAttribute('fill',light===i?'#ffde28':'#f7f5ee')
    g.children[0].setAttribute('stroke',g.getAttribute('fill'))
    g.children[0].setAttribute('d','M'+x+' '+y+' H'+(i%2?22:78)+' L'+(i%2?16:84)+' '+dy+' H'+edge)
    g.children[1].setAttribute('cx',x);g.children[1].setAttribute('cy',y)
    g.children[2].setAttribute('x',edge-(i%2?0:4));g.children[2].setAttribute('y',dy-1.6)
   })
   leaders.style.opacity=1-merge
  }
  }
  const b=sequence.getBoundingClientRect()
  if(b.bottom>0&&b.top<H){
   const limited=still||H<=550&&innerWidth>H
   const p=limited?1:clamp((60-b.top)/Math.max(1,b.height-scene.offsetHeight))
   anomaly(field,p,limited?1:clamp((60-b.top+H*.54)/(H*.54)),limited)
  }
 }
 const stackSection=$('#quantpi'),peopleSection=$('#people'),hiringSection=$('#hiring')
 function render(H,still){
  const people=peopleSection.getBoundingClientRect()
  if(stackSection.getBoundingClientRect().top<=H&&sequence.getBoundingClientRect().bottom>=0)business(H,still)
  if(people.top>H)return
  if(dining.getBoundingClientRect().bottom>=0)beats(H,still)
  const hiring=hiringSection.getBoundingClientRect()
  if(hiring.bottom>=0&&hiring.top<=H){

  if(mobile.matches){
   const c=castCanvas,r=c.getBoundingClientRect()
   if(r.bottom>0&&r.top<H){
    const centers=traits.map(el=>el.getBoundingClientRect().top)
    let k=0
    for(let i=1;i<6;i++){
     const span=Math.min(H*.25,(centers[i]-centers[i-1])*.72)
     k+=ease((r.bottom+span*1.52-centers[i])/(span*.88))
    }
    const i=Math.min(5,Math.floor(k)),next=Math.min(i+1,5)
    const begin=still?1:ease((H-r.top)/Math.max(1,r.height))
    if(begin<1)paint(c,openModels[2],symbols[0],begin,.18*sin(begin*PI))
    else paint(c,symbols[i],symbols[next],still?Math.round(k-i):k-i,.11*sin(k*PI))
   }
  }
  if(!mobile.matches)drawTrait(performance.now(),still)
  }
  const parent=view.getBoundingClientRect()
  const diningRect=dining.getBoundingClientRect()
  if(diningRect.top>H||apex.getBoundingClientRect().bottom<0)return
  const space=screen.clientHeight
  const r={top:parent.top+screen.offsetTop,height:space,bottom:parent.top+screen.offsetTop+space}
  const top=track.getBoundingClientRect().top
  const reveal=still?1:ease((H*.91-top)/(H*.51))
  track.style.setProperty('--caption',still?1:ease((reveal-.17)/.62))
  wheel.style.opacity=0
  screen.style.opacity=1
  screen.style.transform='none'
  wire.style.opacity=0
  if(r.bottom<0||dining.getBoundingClientRect().top>H)return
  const rows=notes.map(n=>n.getBoundingClientRect())
  const mid=mobile.matches?r.bottom+(H-r.bottom)*.31:H*.53
  const transition=i=>ease(.5+(mid-rows[i].top)/Math.min(H*(mobile.matches?.19:.31),rows[i].height*.62))
  const p=transition(1),q=transition(2)
  const ownership=transition(3)
  const step=ownership>.5?3:q>.5?2:p>.5?1:0
  if(!notes[step].classList.contains('reading'))view.querySelector('.debateMeter span').textContent='0'+(step+1)
  notes.forEach((v,i)=>v.classList.toggle('reading',i===step))
  if(view.style.getPropertyValue('--reading')!==String(step))view.style.setProperty('--reading',step)
  const rect=diningRect
  const origin=Math.min(rect.width/9.6,rect.height/8.35)
  const opening=still?1:pull(rect,H)
  if(opening<1){
   const x=rect.left+rect.width*.5-origin*1.063-parent.left-parent.width*.5
   const y=rect.top+rect.height*.5+origin*1.31-r.top-space*.5
   const scale=origin/Math.max(1,Math.min(screen.clientWidth/9.6,space/7.84))
   const path=-sin(PI*opening)*H*.028
   screen.style.transform='translate('+x*(1-opening)+'px,'+(y*(1-opening)+path)+'px) scale('+(scale+(1-scale)*opening)+')'
   screen.style.opacity=dining.style.opacity*(1-opening)+opening
   swivel(opening)
   if(opening<.7)paint(screen,movingChair,movingChair,opening,0);else paint(screen,movingChair,classroom,ease((opening-.7)/.3),0)
   return
  }


  
  const empty=still?0:ease((H*(mobile.matches?.39:.18)-rows[0].top)/(H*.25))
  const power=ease((H*.62-rows[1].top)/(.56*H))
  if(p>.93&&q<.25&&!still){
   wire.style.opacity=Math.sin(power*PI)**.35
   wire.style.top=(screen.offsetTop+space*(.06+.81*power))+'px'
   wire.style.left=(parent.width*.5+sin(PI*power*3)*power*space*.24)+'px'
  }
  const time=still?1:ease((H*.64-rows[2].top)/(H*.48))
  $(".days").style.setProperty("--week",time)
  const edited=still?0:.12*sin(PI*(p+q))
  // Interpolate corresponding paths directly, preserving the same pose at both ends.
  function change(a,b,k){
   paint(screen,a,b,ease(k),edited+.085*sin(k*PI))
  }
  if(still){const a=[single,tower,clock,key][step];paint(screen,a,a,0,0)}


  else if(ownership>0)change(finalClock,clockToKey,ownership)
  else if(q>=1){const hands=time===1?finalClock:time>0?shape(t=>clockShape(t,time*tau*2)):clock;paint(screen,hands,hands,0,0)}
  else if(q>0)change(tower,towerToClock,q)
  else if(p>0)change(two,twoToTower,p)
  else if(empty===1)paint(screen,two,two,0,0)
  else if(empty>0)paint(screen,classroom,emptySeats,empty,0)
  else paint(screen,classroom,classroom,0,0)
 }
 let sourcePose=null,sourceAngle=0
 // While a trait morphs, redraw only its visible canvas.
 function drawTrait(now,still){
  const panel=art[selected],box=panel.getBoundingClientRect()
  if(!box.height||box.bottom<=0||box.top>=innerHeight)return
  const k=still||start<0?1:ease((now-start)/580)
  const unfold=still||start>=0?1:ease((innerHeight-box.top)/(box.height*.85))
  const key=[box.width,box.height,selected,k,unfold].join('/')
  if(previous!==key){
   paint(panel,unfold<1?openModels[2]:(sourcePose||symbols[from]),symbols[selected],unfold<1?unfold:k,sourceAngle*(1-k)+.085*sin(k*PI))
   previous=key
  }
  if(k<1&&!frame)frame=requestAnimationFrame(t=>{
   frame=0
   if(!mobile.matches)drawTrait(t,paused)
  })
 }
 render.choose=(old,index,still)=>{
  if(index===old&&!mobile.matches)return
  // Continue from the visible geometry if a second selection interrupts the first.
  const pose=art[old]._pose
  sourcePose=null;sourceAngle=0
  if(!still&&!mobile.matches&&pose&&pose.k<1){
   sourcePose=pose.a.map((v,i)=>v+(pose.b[i]-v)*pose.k)
   sourceAngle=pose.angle
  }
  from=old;selected=index;start=still||mobile.matches?-1:performance.now();previous=''
 }
 const sculpture=shape(t=>{
  const a=t*tau,r=2.1+.94*cos(3*a)
  return [r*cos(2*a),r*sin(2*a),1.28*sin(3*a),.71]
 },.38)
 const gallery=[knot,symbols[5],core,symbols[0],single,rim,clock]
 render.preview=(c,i,j,k,angle)=>paint(c,gallery[i],gallery[j],k,angle)
 render.parts=[symbols[5],core,single,rim]
 render.cover=c=>paint(c,sculpture,sculpture,0,-.23)
 return render
}
