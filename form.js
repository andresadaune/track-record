function sculpture(canvas,fallback=false){
 const gpu=fallback?null:metal(canvas),g=gpu?null:canvas.getContext('2d',{alpha:true}),tau=Math.PI*2,{sin,cos,hypot}=Math
 let focus=0,aligned=0,promotion=0,built=1,yaw=0,tilt=0,grip=null,dx=0,v=0,w,h,dpr
 const paint=['#040609','#1c252e','#708497','#eefaff','#fff','#acbac7','#343c48','#06070a','#030307','#6b7b90','#faffff','#9baab3','#1c2734','#050508']
 function resize(){
  const pixelScale=Math.min(Math.max(devicePixelRatio||1,gpu&&!mobile.matches&&!window.lean?1.4:1),window.lean?1.3:2)
  const width=canvas.offsetWidth,height=canvas.offsetHeight
  if(width===w&&height===h&&dpr===pixelScale)return
  w=width;h=height;dpr=pixelScale
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  g?.setTransform(dpr,0,0,dpr,0,0)
 }
 function center(t,stage,a){
  const u=t+a*.3,k=2.1+.94*cos(3*u)
  let x=k*cos(2*u),y=k*sin(2*u),z=1.28*sin(3*u)
  const blend=(f,X,Y,Z)=>{x+=(X-x)*f;y+=(Y-y)*f;z+=(Z-z)*f}
  // One continuous set of discs, partitioned into paths for each chapter.
  function path(j){
   if(j===0)return [x,y,z]
   const count=[1,10,10,4,5,2][j],i=Math.floor(t*count/tau),b=u*count-i*tau,r=i*tau/count
   if(j===1){
    const l=aligned, radius=.86+1.10*l, turn=r*(1-l)+l*.52
    return [(1-l)*2.28*cos(r)+l*(i-4.5)*.51+radius*cos(b)*sin(turn),(1-l)*2.28*sin(r)+radius*sin(b),radius*cos(b)*cos(turn)]
   }
   if(j===2){
    // Three founding loops spread out, and seven links join in sequence.
    const rank=[0,3,4,1,5,6,7,2,8,9][i]
    const entry=rank<3?1:Math.min(1,Math.max(0,built*9-(rank-3))/2)
    const start=rank<3?rank*tau/3:r
    const theta=start+(r-start)*built+.075*sin(a)
    const R=1.66+.86*built+(1-entry)*.28
    const size=(1.27-.53*built)*entry+.001
    const promoted=(i===0||i===3)?promotion:0
    const radial=R+size*cos(b)*(1+promoted*.41),side=size*sin(b)*(1-promoted*.24)
    return [radial*cos(theta)-side*sin(theta)+promoted*.76*cos(theta),radial*sin(theta)+side*cos(theta)+promoted*.76*sin(theta),side*(i%2?.52:-.52)+promoted*.7]
   }
   if(j===3){
    const k=focus, radius=i===3?1.65+.81*k:.86*(1-k), orbit=i*tau/3+.23*a
    return [(i===3?0:2.46*cos(orbit)*(1-k))+radius*cos(b),(i===3?0:2.46*sin(orbit)*(1-k))+radius*1.14*sin(b),radius*.64*sin(b)*(i===3?1:-1)-(i===3?0:k*2)]
   }
   if(j===4)return [1.53*(1+cos(b))*cos(r)-.74*sin(b)*sin(r),1.53*(1+cos(b))*sin(r)+.74*sin(b)*cos(r),.85*sin(b+r)]
   return [(i?1:-1)*4.8+1.74*cos(b),1.9*sin(b),.45*cos(2*b)]
  }
  const j=Math.min(4,Math.floor(stage)),f=stage-j
  const p=path(j),q=path(j+1)
  ;[x,y,z]=p
  blend(f,...q)
  const A=.28+tilt+.23*sin(a),B=yaw+.36*sin(a*.8),C=-.31+.22*cos(a*.65)
  const Y=y*cos(A)-z*sin(A),Z=y*sin(A)+z*cos(A),X=x*cos(B)-Z*sin(B)
  return [X*cos(C)-Y*sin(C),X*sin(C)+Y*cos(C),Z*cos(B)+x*sin(B)]
 }
 function draw(stage,t,team=1,enter=0,finish=0,elapsed=32){
  built=team;focus=roleFocus;aligned=dealFocus;promotion=directorFocus
  const part=Math.max(0,-stage);stage=Math.max(stage,0)
  if(!w||!h)return
  g?.clearRect(0,0,w,h)
  if(!grip&&!paused&&v){
   const decay=.93**(elapsed/32)
   yaw+=v*(1-decay)/.07;v*=decay
  }
  const objects=[],n=finish>.08?600:stage>=.8&&stage<=2.2?640:stage>2.2&&stage<3.65?384:(gpu?192:180),S=Math.min(w/8.6,h/8.68),a=t*.00058
  if(!gpu){const shade=g.createRadialGradient(0,0,1,0,0,S*2.7)
  shade.addColorStop(0,'#1b140b47');shade.addColorStop(1,'#29161800')
  g.save();g.translate(w/2,h*.94);g.scale(1,.058);g.fillStyle=shade;g.fillRect(-w,-h,w*2,h*2);g.restore()
  }
  // Keep the disc identities stable as the iris closes and as the four memories fold together.
  function sample(u){
   const dst=center(u,stage,a)
   if(!enter&&!finish)return dst
   const mix=enter||finish
   let src=[3.35*cos(u),3.35*sin(u),.28*sin(6*u)]
   if(finish){
    const group=Math.min(3,Math.floor(4*u/tau)),v=4*u-group*tau
    const path=renderThread.parts[group],pos=v/tau*(path.length/7),idx=Math.floor(pos)*7
    const small=[0,1,2].map(j=>path[idx+j]+path[idx+j+3]*((pos%1)*10000/(path.length/7)))
    src=small.map((q,j)=>q*.46+(j===0?(group%2?1.95:-1.95):j===1?(group>1?1.8:-1.8):0))
   }
   return dst.map((d,j)=>d+(src[j]-d)*mix+.55*sin(Math.PI*mix)*sin(u*7+j*2))
  }

  for(let i=0;i<n;i++){
   const u=i*tau/n,[baseX,y,z]=sample(u),[xx,yy,zz]=sample(u+.001)
   const x=baseX+part*5.7*Math.sign(baseX||1)
   const nx=xx-baseX,ny=yy-y,nz=zz-z,d=hypot(nx,ny,nz),r=S*(1-.64*enter-.42*Math.max(0,1-Math.abs(stage-1))-.80*finish)*(1-.27*Math.min(1,stage)-.305*Math.max(0,1-Math.abs(stage-2))-.23*Math.max(0,1-Math.abs(stage-4)))*(.83+.09*cos(6*u-a*1.7))*(1+z*.035)
   const amount=Math.max(0,1-Math.abs(stage-2))
   const rank=[0,3,4,1,5,6,7,2,8,9][Math.floor(u*10/tau)]
   const factor=(1-.26*Math.max(0,1-Math.abs(stage-3))*(u<tau*.75?1:0))*(rank<3?1+(rank<2?.32:0)*amount*promotion:1-amount*(1-Math.min(1,Math.max(.0001,built*9-(rank-3))/2)))*(1-Math.max(0,1-Math.abs(stage-3))*focus*(u<tau*.75?.9999:-.27))
   const gold=amount>.84&&promotion>.32&&rank<2 || stage<.86&&i<4&&((canvas.id==="closing"&&release<.12)||(canvas.closest("#object")&&entrance>.49)) || stage>2.6&&stage<3.6&&focus>.28&&i>=n*.75&&i<n*.75+Math.floor(4+focus*8)
   if(i===2&&stage<.86)canvas.anchor=[.5+x*S/w,.5+y*S/h]
   if(gpu){objects.push(x,y,z,nx,ny,nz,(gold?-1:1)*r*factor/S);continue}
   if(factor<.002)continue
   objects.push({x,y,z,u,gold,ang:Math.atan2(ny,nx),r:r*factor,q:Math.abs(nz/(d||1)),i})
  }
  if(gpu)return gpu(objects,w,h,S)
  objects.sort((a,b)=>a.z-b.z)
  for(const {x,y,z,u,gold,ang,r,q,i} of objects){
   const b=Math.max(.052,q)*r,shine=sin(u*8-a*.91+ang)*.5
   g.save();g.translate(w*.5+x*S,h*.5+y*S);g.rotate(ang)
   const axis=Math.sin(ang*2)*b*.67,gr=g.createLinearGradient(-axis,-r,axis,r)
   const tones=gold?['#442c07','#825517','#ce9622','#fff9c1','#fff','#f9d354','#c49831','#744109','#3f2403','#db9426','#fff9b7','#fed468','#885019','#351e02']:paint
   for(let j=0;j<tones.length;j++)gr.addColorStop((j+shine*sin(j*Math.PI/13))/13,tones[j])
   g.beginPath();g.ellipse(0,0,b,r,0,0,tau)
   g.lineWidth=Math.max(.9,S*.041);g.strokeStyle='#060915';g.stroke()
   g.fillStyle=gr;g.fill()
   const glint=g.createLinearGradient(0,-r,0,r)
   glint.addColorStop(0,'#ffffff');glint.addColorStop(.21,'#92a2b3');glint.addColorStop(.4,'#0c101c');glint.addColorStop(.68,'#ffffff');glint.addColorStop(.9,'#171c26');glint.addColorStop(1,'#e4f6ff')
   g.strokeStyle=glint;g.lineWidth=Math.max(.6,S*.015);g.stroke()
   if(z<0){g.globalAlpha=Math.min(.57,-z*.19);g.fillStyle='#080917';g.fill()}
   g.restore()
  }
 }
 canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;grip=[e.clientX,e.clientY];v=0;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(!e.isPrimary||!grip)return;dx=e.clientX-grip[0];if(e.pointerType==="touch"&&Math.abs(dx)<Math.abs(e.clientY-grip[1]))return;yaw+=dx*.009;v=paused?0:dx*.002;tilt+=(e.clientY-grip[1])*.009;grip=[e.clientX,e.clientY];invalidate()}
 canvas.onlostpointercapture=()=>{grip=null;invalidate()}
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;tilt+=e.key==='ArrowDown'?.2:e.key==='ArrowUp'?-.2:0;invalidate()}
 resize();return {resize,draw,reset(){yaw=tilt=v=0}}
}
