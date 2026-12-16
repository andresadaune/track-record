const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],root=document.documentElement
const mobile=matchMedia('(max-width:850px),(max-aspect-ratio:1/1)'),reduced=matchMedia('(prefers-reduced-motion:reduce)')
const palette=[255,222,40],object=$('#object'),stage=$('#stage'),header=$('header'),articles=all('article'),sections=all('main section')
let paused=reduced.matches,dirty=true,last=0,t=0,shape=0,active=false,end=false,mini,closing,venture
let pending=0
function schedule(){
 if(!pending&&!document.hidden)pending=requestAnimationFrame(loop)
}
function invalidate(){dirty=true;schedule()}
document.addEventListener('visibilitychange',invalidate)
function boot(canvas,fallback=false){
 try{return sculpture(canvas,fallback)}catch(error){
  if(fallback){canvas.hidden=true;return {resize(){},draw(){},reset(){}}}
  const copy=canvas.cloneNode();canvas.replaceWith(copy);return boot(copy,true)
 }
}
const art=boot($('#object canvas'))
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
function motion(){
 root.classList.toggle('motion',!paused)
 if(paused){art.reset();t=0}
 invalidate()
}
motion()
reduced.onchange=()=>{paused=reduced.matches;motion();fit()}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}}),{rootMargin:"110px 0px",threshold:0})
for(const el of all('#chart,.dealTeam,.principles dl,.revenue,.aside,.alliances,.splitTeam,.weekend')){el.classList.add('waiting');observer.observe(el)}
const scalePanel=$('.evolution'), teamCanvas=$('.evolution canvas')
const pocketArt=new WeakMap()
let team,assembly=1,dealFocus=0,roleFocus=0,directorFocus=0,release=0,entrance=0
const scene=$('.scene'),sequence=$('.sequence'),prompts=all('.scene h2 span')
const move=$('.firstMove img'),track=$('.track'),bike=$('.track img'),notes=all('.note')
const set=(el,key,val)=>el.style.setProperty(key,val.toFixed(4))
function chapters(H){
 const seal=$('#venture'),at=seal.getBoundingClientRect()
 if(at.top<H&&at.bottom>0){
  if(!venture)venture=boot(seal,true)
  venture.draw(0,paused?0:clamp((H-at.top)/H)*2100)
 }
 renderThread(H,paused)
 if($('#off').getBoundingClientRect().top>H)return
 const photo=track.getBoundingClientRect()
 if(photo.bottom>=0&&photo.top<=H){
  const progress=clamp((H-photo.top)/(H+photo.height))
  bike.style.transform=paused?'none':'scale('+(1.05+.1*progress)+') translateY('+((progress-.5)*7)+'%)'
 }
 set(track,'--bend',paused?0:1-ease((H*.46-photo.top)/(H*.62)))
 const supper=$('.supper'),paper=supper.getBoundingClientRect()
 if(paper.top<H&&paper.bottom>0)set(supper,'--warm',paused?1:ease((H*.85-paper.top)/(H*.84)))
 const meal=$('.supper figure').getBoundingClientRect()
 if(meal.top<H&&meal.bottom>0)$('.dinner').style.transform=paused?'none':'scale(1.09) translateY('+((H-meal.top)/(H+meal.height)*7-3.5)+'%)'

}
const careerMap=$('.careerMap'),steps=all('.careerMap .step'),pockets=all('.dealTeam canvas,.roleArt')
let scrollMark=0,lastChapter=-1,coverDone=false
function progress(){
 const H=stage.offsetHeight,W=root.clientWidth,m=mobile.matches,lead=leadIn()
 const sy=Math.max(0,scrollY-lead),opening=lead?clamp(scrollY/Math.min(lead,H*.77)):1
 if((m&&innerHeight>innerWidth)||paused||scrollY<lead+80||innerHeight+scrollY>=root.scrollHeight-4)header.classList.remove('away')
 else if(Math.abs(scrollY-scrollMark)>(scrollY>scrollMark?40:22))header.classList.toggle('away',scrollY>scrollMark)
 if(Math.abs(scrollY-scrollMark)>(scrollY>scrollMark?40:22))scrollMark=scrollY
 header.classList.toggle('compact',m&&scrollY>100)
 chapters(H)
 const out=$('#story').getBoundingClientRect().bottom
 if(out<=H)goldFrame(H,paused)
 const index=scrollY+innerHeight>=root.scrollHeight-2?6:Math.max(0,sections.findLastIndex(x=>x.getBoundingClientRect().top<=62))
 const section=sections[index]
 // A chapter arrival should have a stable header in either scroll direction.
 const edge=section.getBoundingClientRect().top
 if(Math.abs(edge)<=2&&section.id!==header.dataset.section)header.classList.remove('away')
 if(header.dataset.section!==section.id){
  header.dataset.section=section.id
  for(const a of all('#index>a')) a.toggleAttribute('data-current',a.hash==='#'+section.id)
 }
 if($('#counter').textContent!=='0'+(index+1)+' / 07')$('#counter').textContent='0'+(index+1)+' / 07'
 header.classList.toggle('scrolled',scrollY>26)
 header.classList.toggle('opening',scrollY<32)
 const ivory=section.id==='off'&&$('.supper').getBoundingClientRect().top<=60&&$('.supper figure').getBoundingClientRect().top>60
 const results=$('#results').getBoundingClientRect()
 header.classList.toggle('inverse',results.top<=60&&results.bottom>60||(section.classList.contains('dark')&&!ivory)||section.id==='building'&&sequence.getBoundingClientRect().bottom>60||section.id==='people'&&$('#hiring').getBoundingClientRect().top<=60)
 header.classList.toggle('cinema',section.id==='home'&&opening<(m?.37:.27))
 header.classList.toggle('wine',section.id==='ideas')
 header.classList.toggle('paper',!header.classList.contains('inverse')&&(section.id==='people'||ivory||(section.id==='building'&&sequence.getBoundingClientRect().bottom<=60)))
 $('#progress').style.transform='scaleX('+clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight))+')'
 active=out>0;end=$('#contact').getBoundingClientRect().top<H
 if(end&&!mini){mini=boot($('.return canvas'),true);closing=boot($('#closing'),true)}
 if(!active){object.style.visibility='hidden';return}
 const bounds=articles.map(a=>a.getBoundingClientRect())
 const chapterEdge=m?Math.max(104,H*.22):H*.45
 const current=Math.max(0,bounds.findLastIndex(b=>b.top<=chapterEdge))
 if(current!==lastChapter){
  lastChapter=current
  careerMap.dataset.step='0'+(current+1)+' / 04'
  careerMap.style.setProperty('--pos',(current+1)*25+'%')
  steps.forEach((step,i)=>{
   if(i===current)step.setAttribute('aria-current','step')
   else step.removeAttribute('aria-current')
  })
 }
 const data=scalePanel.getBoundingClientRect()
 const range=Math.min(H*.37,320)
 const alumni=$('.alumni').getBoundingClientRect()
 const second=$('.dual>div:last-child').getBoundingClientRect()
 const teamTop=m?teamCanvas.getBoundingClientRect().top:data.top
 // On mobile let the first rings enter the viewport before they move.
 // Keep the stage's stable height so hiding the address bar cannot restart them.
 directorFocus=paused?1:ease(m?(H*.54-teamTop)/(H*.20):(H*.995-alumni.top)/(H*.32))
 roleFocus=paused?.87:ease((H*(m?.67:.75)-second.top)/(H*.36))
 const meet=$('.dealTeam').getBoundingClientRect()
 dealFocus=paused?1:ease((H*(m?.81:.94)-meet.top)/(H*(m?.30:.41)))*(1-ease((H*.48-meet.bottom)/(H*.33)))
 if(m){
  for(const [i,c] of pockets.entries()){
   const b=c.getBoundingClientRect()
   if(b.top>=H||b.bottom<=0||!b.width)continue
   let model=pocketArt.get(c)
   if(!model){model=boot(c,true);pocketArt.set(c,model)}
   const phase=paused?1:ease((H*.98-b.top)/(H*.31))
   roleFocus=i===2?.55+.45*phase:0
   const frame=[b.width,b.height,Math.round((i?phase:dealFocus)*100)].join('-')
   if(c.dataset.drawn===frame)continue
   model.resize();model.draw(i?3:1,i?phase*590:dealFocus*500)
   c.dataset.drawn=frame
  }
 }
 assembly=paused?1:ease(m?(.80*H-teamTop)/(H*.30):(.83*H-data.top)/range)
 const count=3+Math.min(7,Math.floor(assembly*9+.1))
 if($('#ringCount').textContent!==String(count))$('#ringCount').textContent=count
 scalePanel.style.setProperty('--build',assembly.toFixed(3))
 if(m&&teamTop<H&&teamTop+teamCanvas.offsetHeight>0){
  if(!team)team=boot(teamCanvas,true)
  const pose=Math.round(assembly*120)+'/'+Math.round(directorFocus*100)+'/'+teamCanvas.clientWidth+'/'+teamCanvas.clientHeight
  if(teamCanvas.dataset.drawn!==pose){team.resize();team.draw(2,assembly*680,assembly);teamCanvas.dataset.drawn=pose}
 }
 const image=move.getBoundingClientRect()
 if(image.top<H&&image.bottom>-H)set($('.firstMove'),'--print',paused?1:ease((H*.8-image.top)/H))
 const gathering=$('.convene'),ga=gathering.getBoundingClientRect()
 if(ga.top<H&&ga.bottom>0)set(gathering,'--assembly',paused?1:ease((H*.93-ga.top)/(H*.51)))
 if(!coverDone||sy<H*.86){
  cover(opening,sy,H,W)
  coverDone=sy>=H*.86
 }
 if(m&&sy>=H*.86){
  if(move.style.clipPath!=='none'){move.style.clipPath='none';move.style.opacity=1}
  object.style.visibility='hidden';active=false
  return
 }
 shape=0
 for(const b of bounds)shape+=paused?Number(b.top<H*.5):ease((H*.92-b.top)/(H*(b===bounds[1]?.5:.66)))
 if(!paused)shape+=ease((H*.74-out)/(H*.49))
 let x=25,y=57,scale=.79,opacity=1
 const first=bounds[0].top
 const part=ease((sy/H-.31)/.5)
 const intro=sy<H*.86
 move.style.clipPath=paused?'none':'inset(0 '+(49*(1-part))+'%)'
 move.style.opacity=paused?1:ease((sy/H-.27)/.32)
 if(intro){
  const align=paused?0:ease((sy/H-.24)/.28)
  const travel=m?ease((opening-.38)/.52):ease((opening-.45)/.55)
  const wide=!m||(H<=550&&W>H); const baseX=50+(wide?23:0)*travel
  x=baseX+(100*(image.left+image.width*.5)/W-baseX)*align
  const start=32+((wide?47:heroCenter)-32)*travel-(paused?0:Math.min(24,sy*100/H))
  y=paused?start-sy*100/H:start+(100*(image.top+image.height*.32)/H-start)*align
  scale=(.95*(1-travel)+heroScale*travel)*(1-align)+.86*align
  shape=paused?0:-part
  opacity=(m?ease((opening-.27)/.29):ease((opening-.17)/.32))*(paused?1:1-ease((part-.65)/.35))
 }else{
  opacity=ease((H*.89-first)/(H*.46))*(1-ease((shape-4)*1.3))
  opacity*=1-ease((H*.92-bounds[3].top)/(H*.44))
  y=Math.max(57,first*100/H+34)
 }
 object.style.pointerEvents='none'
 object.querySelector('canvas').style.pointerEvents=intro&&(sy>H*.1||opening<.85)?'none':'auto'
 object.style.opacity=opacity
 object.style.visibility=opacity<.01?'hidden':'visible'
 object.style.transform='translate3d('+(W*x/100)+'px,'+(H*y/100)+'px,0) translate(-50%,-50%) scale('+scale+')'
 if(opacity<.01||object.getBoundingClientRect().top>H)active=false
}
let closingPhase=1,closingTick=0,settling=false
let previousFrame=0,lastPosition=-1,samples=[]
function loop(now){
 if(!paused&&!window.lean&&!document.hidden&&lastPosition!==scrollY){
  const dt=now-previousFrame
  if(dt>110)samples=[]
  else if(dt>0)samples.push(dt)
  previousFrame=now;lastPosition=scrollY
  if(samples.length>=24){
   if(samples.filter(x=>x>36).length>=15){window.lean=true;fit()}
   samples.shift()
  }
 }
 
 pending=0
 if(document.querySelector('dialog[open]'))return
 if(dirty||(!paused&&(active||end&&settling)&&now-last>=(window.lean?32:15))){
  if(dirty)progress()
  if(!paused)t+=Math.min(now-last,66)*.71
  if(active&&!document.hidden){
   art.draw(shape,t,assembly,arrival,0,Math.min(50,now-last))
  }
  if(end){
   if(dirty&&!mobile.matches)mini.draw(0,0)
   const finish=$('#closing').getBoundingClientRect()
   const visible=clamp((innerHeight-finish.top)/Math.max(1,finish.height))
   
   const target=1-ease((visible-.08)/.8)
   
   closingPhase=paused?0:target
   if(closingPhase<.001)closingPhase=0
   settling=closingPhase>target+.0002
   closingTick=now
   closing.draw(0,closingPhase*2750,1,0,closingPhase)
  }else closingPhase=1
  last=now;dirty=false
 }
 if(document.querySelector('dialog[open]'))return
 if(dirty||(!paused&&(active||end&&settling)))schedule()
}
let heroCenter=29,heroScale=1,arrival=0
function leadIn(){return Math.max(0,$('#home').offsetHeight-stage.offsetHeight)}
let dotRadius=0
function cover(p,sy,H,W){
 const film=$('.film'),title=$('.titles'),copy=$('.yellow')
 entrance=p;const exit=ease((p-.06)/.3),shrink=ease((p-.08)/.34)
 if(mobile.matches&&!paused){
  const flood=ease((p-.08)/.36)
  film.style.setProperty('--flood',flood*dotRadius+'px')
  film.style.transform='none'
  film.style.clipPath='none'
  film.style.visibility=p>=.57?'hidden':'visible'
  film.style.opacity=1-ease((p-.29)/.22)
  film.querySelector('img').style.transform='translateX(-50%) scale('+(1.025-.025*flood)+')'
  title.style.opacity=1-ease((p-.015)/.21)
  title.style.transform='none'
  set(copy,'--rise',ease((p-.42)/.34))
  copy.style.opacity=ease((p-.42)/.30)*(1-ease(sy/(H*.23)))
  copy.style.transform='translateY('+((1-p)*30)+'px)'
  arrival=1-ease((p-.14)/.70)
  return
 }
 film.style.removeProperty('--flood')
 film.style.setProperty('--arc',paused?1:1-ease((p-.04)/.28))
 $('.cue').style.pointerEvents=paused||p<.14?'auto':'none'
 $('.cue').tabIndex=paused||p<.14?0:-1
 const ring=Math.min(object.offsetHeight,object.offsetWidth)*.337
 const radius=(1-shrink)*Math.hypot(W*.54,H*.75)+shrink*ring
 set(film,'--entry',1-shrink);film.style.transformOrigin='50% 32%'
 film.style.transform=paused?'none':'scale('+(1-ease((p-.445)/.115))+')'
 const portraitScale=Math.min(1,ring/(H*.30))
 film.querySelector('img').style.transform=paused?'':'translateX(-50%) scale('+((1.027-.027*shrink)*(1-shrink*(1-portraitScale)))+')'
 film.style.clipPath=p<.08?'none':'circle('+radius+'px at 50% 32%)'
 film.style.opacity=paused?1:1-ease((p-.46)/.1)
 film.style.visibility=p>=.56?'hidden':'visible'
 title.style.opacity=1-exit
 title.style.transform='translateY('+(-exit*48)+'px)'
 $('.credit').style.opacity=1-ease(p/.16)
 set(copy,'--rise',paused?1:ease((p-.42)/.30))
 copy.style.opacity=ease((p-.44)/.28)*(paused?1:1-ease(sy/(H*.23)))
 copy.style.transform='translateY('+((1-p)*55)+'px)'
 arrival=1-ease((p-.45)/.55)
}
function fit(){
 coverDone=false
 if(mobile.matches){
  const quick=$('#quick')
  header.style.setProperty('--intro-shift',($('.signature').offsetLeft-quick.offsetLeft-5)+'px')
 }
 heroCenter=29;heroScale=1
 if(mobile.matches){
  const film=$('.film'),title=$('.titles'),period=title.querySelector('h1 span')
  title.style.transform='none'
  film.style.transform='none'
  const box=period.getBoundingClientRect(),base=film.getBoundingClientRect()
  const x=box.left+box.width/2-base.left,y=box.top+box.height/2-base.top
  dotRadius=Math.hypot(Math.max(x,base.width-x),Math.max(y,base.height-y))+3
  film.style.setProperty('--dot-x',x+'px')
  film.style.setProperty('--dot-y',y+'px')
  const h=stage.offsetHeight,limit=$('.leadText').offsetTop
  heroCenter=(limit+57)*50/h
  heroScale=h<=550&&root.clientWidth>h?1:Math.min(1.13,Math.max(0,(limit-60)/object.offsetHeight))
 }
 art.resize();venture?.resize();team?.resize();mini?.resize();closing?.resize();invalidate()
}
for(const [btn,modal] of [['#quick','#overview'],['#menu','#index']]){
 const dialog=$(modal)
 $(btn).onclick=()=>{dialog.showModal();dialog.scrollTop=0;invalidate()}
 dialog.addEventListener('close',invalidate)
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{
  const b=dialog.getBoundingClientRect()
  const chapter=e.target.closest('a[href^="#"]')
  if(chapter&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault()
   dialog.close()
   const destination=$(chapter.hash)
   if(!destination)return
   if(location.hash!==chapter.hash)history.pushState(null,'',chapter.hash)
   destination.scrollIntoView({behavior:'instant',block:'start'})
   header.classList.remove('away')
   scrollMark=scrollY
   invalidate()
   return
  }
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 })
}
$('#copy').onclick=async e=>{const b=e.currentTarget,mail=$('.email').getAttribute('href').slice(7)
 try{await navigator.clipboard.writeText(mail);b.textContent='Copied'}catch{const r=document.createRange();r.setStart($('.email').firstChild,0);r.setEnd($('.email').firstChild,mail.length);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Email selected'}
 setTimeout(()=>b.textContent='Copy email',2000)}
let fitFrame=0
function requestFit(){
 if(fitFrame)return
 fitFrame=requestAnimationFrame(()=>{fitFrame=0;fit()})
}
addEventListener('pageshow',requestFit)
let viewWidth=innerWidth,viewHeight=innerHeight
addEventListener('resize',()=>{
 const toolbar=mobile.matches&&viewWidth===innerWidth&&Math.abs(viewHeight-innerHeight)<155
 viewWidth=innerWidth;viewHeight=innerHeight
 if(!toolbar)requestFit()
 else invalidate()
});addEventListener('scroll',invalidate,{passive:true});document.fonts.ready.then(fit)
const dimensions=new ResizeObserver(requestFit)
for(const element of [document.body,stage,$('.leadText')])dimensions.observe(element)
fit()

// Each drawing uses the same repeated contours as the chrome sculpture.
const traits=all('.traits button'),examples=all('.traits .example')
let chosen=0
const renderThread=makeThread(examples,notes)
setupFilm(renderThread);invalidate()
function selectTrait(index){
 const btn=traits[index]
 const closing=mobile.matches&&!examples[index].hidden
 const top=btn.getBoundingClientRect().top
 traits.forEach((b,i)=>{
  const show=i===index&&!closing
  b.setAttribute('aria-expanded',String(show))
  examples[i].hidden=!show
 })
 if(!closing){renderThread.choose(chosen,index,paused);chosen=index}
 if(mobile.matches){
  const next=btn.getBoundingClientRect().top
  const desired=closing?top:Math.max(68,Math.min(top,next,innerHeight-examples[index].offsetHeight-btn.offsetHeight-16))
  window.scrollBy({top:next-desired,behavior:'instant'})
 }
 invalidate()
}
traits.forEach((btn,i)=>{
 btn.onclick=()=>selectTrait(i)
 btn.onkeydown=e=>{
  if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return
  e.preventDefault()
  const next=e.key==='Home'?0:e.key==='End'?traits.length-1:(i+(e.key==='ArrowDown'?1:-1)+traits.length)%traits.length
  traits[next].focus({preventScroll:true})
  if(examples[next].hidden)selectTrait(next)
 }
})
mobile.addEventListener('change',()=>{if(!mobile.matches&&examples.every(e=>e.hidden))selectTrait(0)})

$('.return').addEventListener('click',e=>{
 if(paused||e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 const c=$('.question')
 const a=c.animate([{rotate:'0deg'},{rotate:'360deg'}],{duration:540,easing:'cubic-bezier(.58,0,.24,1)'})
 a.onfinish=()=>{
  history.pushState(null,'','#home')
  scrollTo({top:0,behavior:'instant'})
  $('#quick').focus({preventScroll:true});invalidate()
 }
})

const addOrb=(host,name)=>{
 const v=document.createElement('i');v.className=name;v.setAttribute('aria-hidden','true');host.append(v);return v
}
const principles=all('.principles dl>div'),leadDot=addOrb($('.principles dl'),'spark')
const race=$('.apex path'),raceDot=addOrb($('.apex'),'raceDot')
const wire=addOrb($('.visual'),'wireDot')
const lines=all('.firsts p'),invitation=$('.invite')

const orb=$('.arrivalDot')
let raceLen=0
function racingLine(){
 const bend='M859 -20 Q907 33 861 52 L705 90 Q615 106 614 155 C613 241 813 196 851 255 '
 race.setAttribute('d',bend+(mobile.matches?'S740 364 576 348 C275 314 40 395 204 498':'S637 400 436 298 C288 222 385 124 201 124 L-8 124'))
 raceLen=race.getTotalLength()
}
racingLine();mobile.addEventListener('change',racingLine)
function goldFrame(H,still){
 const rect=e=>e.getBoundingClientRect()
 const a=rect($('#market')),r=rect($('.revenue')),p=rect($('.principles dl'))
 if(a.bottom>=0&&sequence.getBoundingClientRect().top<H){
 const light=$('.scanEdge'),slot=rect($('.socket'))
 if(a.top<H&&a.bottom>0)set($('#market'),'--rise',still?1:ease((H*.96-a.top)/(H*.58)))
 const handoff=still?0:ease((H-a.top)/(.59*H))
 $('.socket').style.setProperty('--hollow',Math.min(1,handoff*9))
 light.style.visibility=handoff>0?'hidden':''
 if(still||a.top>H)orb.style.transform=''
 else if(a.bottom>0){
  const b=rect(orb.parentElement)
  const dx=slot.left+slot.width/2-b.left-orb.offsetLeft-orb.offsetWidth/2
  const dy=slot.top+slot.height/2-b.top-orb.offsetTop
  const up=1-handoff
  orb.style.transform='translate('+dx*up+'px,'+(dy*up-Math.sin(handoff*Math.PI)*H*.11)+'px) scale('+(1+up*(slot.width/orb.offsetWidth-1))+')'
 }
 }
 if(r.top<H&&r.bottom>0){
  const k=still||mobile.matches?1:ease((H*.97-r.top)/(H*.53))
  $('.clients').style.opacity=k

 }
 if(p.top<H&&p.bottom>0){
  let y=0
  principles.forEach((v,i)=>{
   const b=rect(v),k=still?1:ease((H*.87-b.top)/(H*.32))
   v.style.opacity=.86+.14*k
   y+=i?ease((H*.68-b.top)/(H*.31))*v.offsetHeight:0
  })
  leadDot.style.top=Math.min(p.height-13,y)+'px'
 }
 const ra=rect($('.apex'))
 if(ra.top<H&&ra.bottom>0){
  const k=still?1:ease((H*.64-ra.top)/(H*.94))
  const tip=race.getPointAtLength(k*raceLen)
  race.style.strokeDashoffset=1-k;race.style.strokeDasharray="1 1"
  raceDot.style.left=tip.x/10+'%';raceDot.style.top=tip.y/5+'%'
 }
 if($('#contact').getBoundingClientRect().top<H)for(const v of lines){
  const b=rect(v),k=still?1:ease((H*.99-b.top)/(.19*H))
  v.style.opacity=.82+.18*k;v.style.transform='translateY('+9*(1-k)+'px)'
 }
 const end=rect(invitation)
 const french=rect($('.origin'))
 if(french.top<H&&french.bottom>0)set($('.origin'),'--mix',still?1:ease((H*.82-french.top)/(H*.85)))
 release=still?1:ease((H-end.top-H*.065)/Math.min(end.height*.82,H*.65))
 if(end.top<H){
  const closingCanvas=$('#closing'),c=rect(closingCanvas),point=closingCanvas.anchor||[.81,.42]
  const q=rect($('.question')),em=parseFloat(getComputedStyle($('.question')).fontSize)
  const dx=c.left+c.width*point[0]-q.left-em*.23,dy=c.top+c.height*point[1]-q.bottom+em*.0675
  const flight=1-release
  invitation.style.setProperty('--dx',(dx*flight+Math.min(Math.sin(release*Math.PI)*innerWidth*.22,innerWidth*.965-(q.left+em*.23+dx*flight)))+'px')
  invitation.style.setProperty('--dy',dy*flight+'px')
  set(invitation,'--ring',flight)
  set(invitation,'--show',ease(release/.11))
 }
 set(invitation,'--land',still?1:ease((H*.9-end.top)/Math.min(H*.55,end.height*.8)))
 header.classList.toggle('night',end.top<59)
}



const logoObserver=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){item.target.classList.add('loaded');logoObserver.unobserve(item.target)}
},{rootMargin:'0px 0px 35px'})
for(const sector of all('.sector'))logoObserver.observe(sector)
