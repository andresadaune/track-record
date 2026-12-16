// Orthographic metal spheres reflecting two studio strips and the dark horizon.
// Cache the lighting in a sprite atlas so a swipe only projects the surface.
const anomaly = (() => {
 const atlas = new Map()
 function bead(phase) {
  if(atlas.has(phase))return atlas.get(phase)
  const c=document.createElement('canvas'),s=128
  c.width=c.height=s
  const ctx=c.getContext('2d'),im=ctx.createImageData(s,s)
  for(let j=0;j<s;j++)for(let i=0;i<s;i++){
   const x=(i+.5)*2/s-1,y=(j+.5)*2/s-1,l=x*x+y*y
   if(l>1)continue
   const z=Math.sqrt(1-l),u=x*z*2,v=y*z*2,q=2*z*z-1
   const band=v-.27*u+.19*q+phase*.044
   const key=Math.exp(-((band+.69)**2)*26)*(.76-.24*u)
   const soft=Math.exp(-((band+.35)**2)*13)*.38
   const rim=Math.exp(-((band-.82)**2)*57)*.51
   const spot=Math.exp(-(((u+.51)**2+(v+.66)**2+(q-.53)**2)*20))
   const edge=(1-z)**3
   const a=clamp(.035+key+soft+rim+spot+.82*edge+.09*Math.max(0,-v))
   const idx=(j*s+i)*4
   im.data[idx]=a*255
   im.data[idx+1]=a*249+12
   im.data[idx+2]=a*229+34
   im.data[idx+3]=255*clamp((1-l)*32)
  }
  ctx.putImageData(im,0,0);atlas.set(phase,c);return c
 }
 let last=''
 const light=document.querySelector('.scanEdge')
 const socket=document.querySelector('.socket')
 return (canvas,p,mix,limited)=>{
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const m=mobile.matches&&!(w>h&&h<=550)
  const zoom=ease(p/.8),lift=ease((p-.15)/.41),lock=ease((p-.58)/.22)
  scene.classList.toggle('summaryMode',limited)
  const first=ease((p-.185)/.16),second=ease((p-.51)/.18)
  const enter=ease((mix-.48)/.52)
  prompts.forEach((v,i)=>{
   const a=[enter,first,second][i],b=[first,ease((p-.51)/.106),0][i]
   const y=(1-a)*.96-b*.96
   v.style.opacity=limited?1:Math.pow(a*(1-b),1.24)
   v.style.transform=limited?'none':'translateY('+(100*y)+'%) scale('+(1-.32*Math.abs(y))+')'
  })
  const box=socket.getBoundingClientRect(),frame=canvas.getBoundingClientRect()
  const tx=box.left+box.width*.5-frame.left,ty=box.top+box.height*.5-frame.top
  const key=[w,h,zoom,mix,m,limited,tx,ty,box.width,devicePixelRatio].join('|')
  if(last===key)return
  last=key
  const dpr=Math.min(devicePixelRatio||1,window.lean?1.25:2,1920/w)
  const g=canvas.getContext('2d'),W=Math.round(w*dpr),H=Math.round(h*dpr)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h)
  const unit=Math.min(m?w*1.72:w*1.04,h*(m?1.09:1.55))
  const cx=w*.5,cy=h*.51
  const spacing=unit*(.022+.027*zoom),turn=.35-.2*zoom
  const stretch=m?.77:.86,depth=.59+.105*zoom
  const cs=Math.cos(turn),sn=Math.sin(turn),phaseSin=Math.sin(zoom*3),phaseFive=Math.sin(zoom*5)
  const max=Math.min(53,Math.ceil(unit/spacing*1.04))
  const fade=ease(mix),radius=spacing*.467
  // Back rows first. The pinned sample at the origin follows the wave until lift-off.
  for(let j=-max;j<=max;j++){
   const perspective=1/(1-j*spacing/unit*.41)
   const v=j*spacing*perspective/unit
   const Y=v*depth
   for(let i=-max;i<=max;i++){
    if(i===0&&j===0)continue
    const u=(i+.5*(j&1))*spacing*perspective/unit
    const r=Math.sqrt(u*u+v*v)
    if(r>1.45)continue
    const gap=1+lift*.77*Math.exp(-r*r*35)
    const wave=.093*(Math.sin(7*u+v*3+zoom*3)-phaseSin)+.044*(Math.sin(12*v+4*u-zoom*5)+phaseFive)
    const fold=wave*(1-lock*.68)+.059*lift*Math.sin(r*26-zoom*7)*Math.exp(-r*3)
    const A=u*gap,B=(Y*gap+fold)*stretch
    const x=A*cs-B*sn,y=B*cs+A*sn
    const mask=ease((.735-Math.hypot(x*.92,y*(m?1.26:1.04)))/.32)
    if(!mask)continue
    const t=ease((fade-r*.43)/.56)
    const X=cx+unit*(x*t+.22*Math.cos(i*.73+j)*(1-t))
    let Z=cy+unit*(y*t+.052*((i+max)%5-2)*(1-t))
    const width=m?w*.55:w*.42
    const height=limited?h*.31:h*(m?.106:.168)
    const dist=Math.sqrt(((X-cx)/width)**2+((Z-cy)/height)**2)
    const push=1-ease((dist-.36)/1.07)
    Z+=(Z-cy)*push*.76
    const size=radius*perspective*(.87+.13*t)
    if(X+size<0||X-size>w||Z+size<0||Z-size>h)continue
    const angle=Math.round(4*Math.sin(7*u+3*v+zoom*3)+2*Math.cos(v*12-zoom*5))
    g.globalAlpha=mask*fade*(1-.96*push)*(.51+.43*ease((v+.52)/.67))*(1-.41*lock*ease((r-.19)/.5))
    g.drawImage(bead(angle),X-size,Z-size,size*2,size*2)
   }
  }
  const target=ease((p-.578)/.092)
  const X=cx+(tx-cx)*ease((p-.43)/.148)
  const gap=h*(m?.16:.235)
  const spot=cy-gap*(1.55-.55*lift)*(1-target)+(ty-cy)*target
  const R=radius*(1-target)+box.width*.496*target
  light.style.cssText='left:'+X+'px;top:'+spot+'px;width:'+R*2+'px;opacity:'+fade*ease((p-.235)/.1)
  light.classList.toggle('locked',lock===1)
 }
})()

function setupFilm(render){
 const framePortrait=()=>{
  const [rear,front]=all('.orbit')
  if(!rear.clientWidth)return
  const size=rear.clientWidth+'x'+rear.clientHeight
  if(rear.dataset.frame===size)return
  rear.dataset.frame=size
  render.cover(rear)
  front.width=rear.width;front.height=rear.height;front.getContext('2d').drawImage(rear,0,0)
 }
 framePortrait()
 addEventListener('resize',framePortrait)
 $('.cue').onclick=()=>scrollTo({top:Math.min(leadIn(),stage.offsetHeight*.8),behavior:paused?'instant':'smooth'})
 const menu=$('#index'),links=all('#index>a'),hero=$('.previewShape'),seal=$('.seal')
 const icons=links.map(a=>{
  const c=document.createElement('canvas');c.className='obj';c.setAttribute('aria-hidden','true')
  a.querySelector('span').after(c);return c
 })
 hero.classList.add('obj');seal.classList.add('obj')
 let selected=0,previous=0,began=0,id=0
 function preview(now){
  if(!menu.open||!hero.clientWidth)return
  const mix=paused?1:ease((now-began)/560)
  render.preview(hero,previous,selected,mix,paused?0:.32*Math.sin(now*.001))
  if(!paused)id=requestAnimationFrame(preview)
 }
 function choose(i){
  previous=selected;selected=i;began=performance.now()
  if(paused)preview(began)
 }
 function paintMenu(){
  render.preview(seal,0,0,1,.24)
  if(!menu.open)return
  icons.forEach((c,i)=>render.preview(c,i,i,1,.18))
  selected=previous=Math.max(0,links.findIndex(a=>a.hasAttribute('data-current')))
  cancelAnimationFrame(id);preview(performance.now())
 }
 links.forEach((a,i)=>{a.onmouseenter=a.onfocus=()=>choose(i)})
 $('#menu').addEventListener('click',paintMenu)
 menu.addEventListener('close',()=>cancelAnimationFrame(id))
 window.addEventListener('resize',paintMenu)
 paintMenu()
 function layout(){
  const compact=mobile.matches
  traits.forEach((b,i)=>{
   b.tabIndex=compact?-1:0
   b.disabled=compact
   b.setAttribute('aria-expanded',String(compact||chosen===i))
   examples[i].hidden=!compact&&chosen!==i
  })
 }
 layout();mobile.addEventListener('change',layout)
 const closingCanvas=$('#closing')
 closingCanvas.addEventListener('pointermove',e=>{
  if(paused||e.pointerType!=='mouse'||e.buttons)return
  const b=closingCanvas.getBoundingClientRect()
  closingCanvas.style.transform='perspective(950px) rotateY('+((e.clientX-b.left)/b.width-.5)*14+'deg) rotateX('+(.5-(e.clientY-b.top)/b.height)*10+'deg)'
 })
 closingCanvas.addEventListener('pointerleave',()=>closingCanvas.style.transform='')
}
