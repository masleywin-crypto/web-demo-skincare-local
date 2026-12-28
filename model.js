import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

function packaging(p,mini) {
  const root=new T.Group(), lid=new T.Group()
  root.add(lid)
  const jar=p.kind===3, pump=p.kind===1, serum=p.kind===0
  const radius=[.84,.87,.77,1.31][p.kind]*(mini?.82:1)
  const height=[2.11,2.7,2.91,1.36][p.kind]*(mini?.78:1)
  const mat=(color,roughness=.28,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness})
  const gold=mat('#f4b695',.17,.93),white=mat('#fff8f0',.29),pink=mat(p.color,.28)
  function mesh(parent,geo,material,y){
    const m=new T.Mesh(geo,material)
    parent.add(m)
    m.position.y=y
    return m
  }
  function round(parent,r,y,h,material,b=.025){
    const edge=Math.min(h*.36,b)
    const shape=[[0,0],[r-edge,0],[r-edge*.27,edge*.27],[r,edge],[r,h-edge],[r-edge*.27,h-edge*.27],[r-edge,h],[0,h]]
    return mesh(parent,new T.LatheGeometry(shape.map(a=>new T.Vector2(...a)),96),material,y)
  }
  const shell=new T.ShaderMaterial({
    uniforms:{tint:{value:new T.Color(p.color).convertLinearToSRGB()},h:{value:height},angle:{value:0}},
    vertexShader:`varying vec3 N; varying float v;
      void main(){N=normalMatrix*normal; v=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 tint; uniform float h,angle; varying vec3 N; varying float v;
      float g(float x,float w){return exp(-x*x/(w*w));}
      void main(){
        vec3 n=normalize(N); float x=n.x;float y=v/h;
        float f=abs(x);
        float light=.44+.23*cos(4.*x+1.+angle)+.23*y;
        vec3 c=mix(tint*.88,vec3(1.,.991,.955),light);
        c*=1.-.28*g(f-.86,.073)-.09*g(y-.09,.026);
        c=mix(c,tint*.63,.45*g(y-.05,.021)+.2*g(y-.945,.012));
        float s=.57*g(x+.6+.14*angle,.044)+.33*g(x-.715,.023)+.19*g(x+.42,.18)+.54*g(f-.94,.025);
        s+=.66*g(y-.018,.009)+.55*g(y-.072,.009)+.42*g(y-.96,.017)+.28*abs(n.y);
        gl_FragColor=vec4(mix(c,vec3(1.,.993,.973),clamp(s,0.,1.)),1.);
      }`
  })
  round(root,radius,0,height,shell,.105)
  const neck=jar?radius:radius*.7
  round(root,neck,height-.018,.09,gold)
  if(serum){
    round(root,.33,height,.23,white)
    round(lid,neck,height+.045,.48,gold,.045)
    round(lid,neck+.006,height+.115,.018,white)
    const bulb=[[0,0],[.196,0],[.225,.04],[.234,.12],[.234,.65]]
    for(let i=1;i<=16;i++){
      const angle=i*Math.PI/32
      bulb.push([.234*Math.cos(angle),.65+.234*Math.sin(angle)])
    }
    mesh(lid,new T.LatheGeometry(bulb.map(a=>new T.Vector2(...a)),80),white,height+.51)
    round(lid,.055,height-.84,.95,mat('#ffd8cb',.14),.05)
    const bead=mesh(lid,new T.SphereGeometry(.062,32,18),pink,height-.91)
    bead.scale.y=1.55
  }else if(pump){
    round(root,neck,height,.45,white)
    round(root,neck+.003,height+.31,.055,gold)
    round(root,.17,height+.4,.47,gold)
    round(lid,.43,height+.72,.18,white,.07)
    const arm=mesh(lid,new T.BoxGeometry(.79,.14,.28),white,height+.81)
    arm.position.x=-.5
    round(lid,.1,height+.65,.11,white).position.x=-.79
  }else{
    round(lid,jar?radius:radius*.98,height+.055,jar?.61:.76,white,.065)
    round(lid,jar?radius:radius*.98,height+.098,.04,gold)
  }
  const canvas=document.createElement('canvas')
  canvas.width=1200;canvas.height=1200
  const ctx=canvas.getContext('2d')
  ctx.textAlign='center';ctx.fillStyle='#592038'
  ctx.font='196px Georgia,serif'
  ctx.fillText('N A L U',600,270,1000)
  ctx.font='italic 136px Georgia,serif'
  ctx.fillText(p.name,600,jar?600:545,990)
  ctx.font='52px Arial'
  ctx.fillText(p.type.toUpperCase().split('').join('  '),600,jar?800:688,860)
  if(!jar){
    ctx.fillRect(495,800,210,5)
    ctx.font='58px Arial'
    ctx.fillText(p.a+' + '+p.b,600,925,985)
  }
  ctx.font='64px Arial'
  ctx.fillText(p.sizes[mini?0:1]+' ml',600,1080)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const r=radius+.004
  mesh(root,new T.CylinderGeometry(r,r,Math.min(1.8,height*.84),96,1,true,-1.12,2.24),
    new T.MeshBasicMaterial({map,transparent:true,toneMapped:false}),height*.51)
  const scale=(mini?.78:1)*(jar?1.12:pump?.94:1)
  root.scale.setScalar(scale)
  return {root,lid,shell,map,width:scale*radius}
}

export function mount(el,p){
  const render=new T.WebGLRenderer({alpha:true,antialias:true})
  render.setPixelRatio(Math.min(devicePixelRatio,1.65))
  render.toneMapping=T.ACESFilmicToneMapping
  render.toneMappingExposure=.88
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(27,1,.1,50)
  const room=new RoomEnvironment(),pm=new T.PMREMGenerator(render),env=pm.fromScene(room,.03)
  scene.environment=env.texture
  room.dispose();pm.dispose()
  const sun=new T.DirectionalLight(0xffefd9,1.85)
  sun.position.set(-4,5,4);scene.add(sun)
  const box=el.closest('.studio'),track=el.closest('[data-track]'),hero=track.classList.contains('sequence')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const models=[packaging(p,false),packaging(p,true)]
  models.forEach(m=>scene.add(m.root))
  el.append(render.domElement)
  let a=0,want=0,progress=0,goal=0,frame=0,last=0,drag,alive=true,visible=true
  let v=box.dataset.size==='0'?1:0, target=v,change=0
  const ac=new AbortController()
  const listen=(o,k,f)=>o.addEventListener(k,f,{signal:ac.signal})
  function request(){
    if(!frame&&alive&&visible&&!document.hidden) frame=requestAnimationFrame(draw)
  }
  function draw(time){
    frame=0
    const dt=Math.max(0,time-last);last=time
    const ease=(from,to)=>Math.abs(to-from)<.0005||motion.matches?to:to+(from-to)*Math.exp(-dt/63)
    a=ease(a,want);progress=ease(progress,goal)
    const diff=Math.max(0,(time-change)/750)
    v=motion.matches?target:T.MathUtils.clamp(target,v-diff,v+diff)
    change=time
    const turn=a-progress*2*Math.PI, open=Math.sin(progress*Math.PI)**3
    const t=T.MathUtils.smootherstep(v,0,1), arc=Math.sin(t*Math.PI)
    models.forEach(({root,lid,shell},i)=>{
      const d=i-t
      root.visible=Math.abs(d)<.98
      root.position.set(5*d*Math.abs(d)**.65,.16*arc,-arc)
      root.rotation.y=turn-1.9*d
      lid.position.y=open*[1.18,.16,.55,.58][p.kind]
      shell.uniforms.angle.value=.67*open+arc
    })
    camera.position.set(0,2.55,Math.max(10.9,7.1/camera.aspect)+open*2.4)
    camera.lookAt(0,1.84+.4*open,0)
    sun.position.x=-3+open*5+arc*3
    render.render(scene,camera)
    box.classList.add('live')
    box.style.setProperty('--shade',(models[0].width*(1-t)+models[1].width*t)*(1-.16*open))
    box.style.setProperty('--lift',open)
    // Share the eased camera progress so flowers follow the cap in both directions.
    if(hero){
      track.style.setProperty('--bloom',Math.sin(progress*Math.PI)**2)
      track.style.setProperty('--turn',progress)
    }
    box.style.setProperty('--fade',1-arc)
    el.setAttribute('aria-valuenow', (Math.round(turn*180/Math.PI)%360+360)%360)
    el.dataset.pack=v===target?(v?'mini':'full'):'changing'
    if(a!==want||progress!==goal||v!==target)request()
  }
  function scroll(){
    const rect=track.getBoundingClientRect()
    const sticky=hero?track.firstElementChild:box
    const top=parseFloat(getComputedStyle(sticky).top)||0
    goal=motion.matches?0:T.MathUtils.clamp((top-rect.top)/Math.max(1,rect.height-sticky.offsetHeight),0,1)
    request()
  }
  function size(){
    const w=el.clientWidth,h=el.clientHeight
    if(!w||!h)return
    camera.aspect=w/h;camera.updateProjectionMatrix()
    render.setSize(w,h,false);scroll()
  }
  function rotate(d){want=d?want+d*Math.PI/4:goal*2*Math.PI+Math.round(want/Math.PI/2-goal)*2*Math.PI;request()}
  listen(el,'pointerdown',e=>{if(e.isPrimary&&e.button===0)drag=[e.clientX,want,e.pointerId]})
  listen(window,'pointermove',e=>{if(drag&&drag[2]===e.pointerId){want=drag[1]+(e.clientX-drag[0])/el.clientWidth*2*Math.PI;request()}})
  for(const k of ['pointerup','pointercancel','blur'])listen(window,k,()=>drag=null)
  listen(el,'keydown',e=>{
    if(['ArrowRight','ArrowLeft','Home'].includes(e.key)){
      e.preventDefault();rotate(e.key==='Home'?0:e.key==='ArrowRight'?1:-1)
    }
  })
  box.querySelectorAll('[data-rotate]').forEach(b=>listen(b,'click',()=>rotate(+b.dataset.rotate)))
  listen(box,'pack',()=>{target=box.dataset.size==='0'?1:0;change=performance.now();request()})
  listen(window,'scroll',scroll);listen(motion,'change',scroll);listen(document,'visibilitychange',scroll)
  const resize=new ResizeObserver(size);resize.observe(el);resize.observe(track)
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)scroll()});view.observe(el)
  function dispose(){
    if(!alive)return
    alive=false;ac.abort();resize.disconnect();view.disconnect();cancelAnimationFrame(frame)
    models.forEach(({map,root})=>{map.dispose();root.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})})
    env.dispose();render.dispose();render.domElement.remove();box.classList.remove('live')
  }
  listen(render.domElement,'webglcontextlost',dispose)
  size();progress=goal
  return dispose
}
