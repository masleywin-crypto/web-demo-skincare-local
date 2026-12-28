import './vendor/scrollcraft.js'
import {items,steps,money,cost} from './catalog.js'
import {card,photo,pricing} from './templates.js'
const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const menu=$('#menu')
function toggle(show){
  menu.setAttribute('aria-expanded',show)
  $('#nav').classList.toggle('open',show)
}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
let runtime
function craft(){
  runtime?.destroy()
  runtime=motion.matches?null:window.ScrollCraft.mount($('main'))
}
new ResizeObserver(()=>runtime?.layout()).observe($('main'))
motion.addEventListener('change',craft)

const dialog=$('dialog')
let bag={},gift=false
function restore(){
  try{
    const data=JSON.parse(localStorage.getItem('nalu-cart')||'{}')
    bag=Object.fromEntries(Object.entries(data.bag||{}).filter(([k,v])=>/^(0|[1-9]\d*)-[01]$/.test(k)&&items[k.split("-")[0]]&&Number.isInteger(v)&&v>0&&v<=99))
    gift=data.gift===true&&!!Object.keys(bag).length
  }catch{}
  count()
}
function count(){
  const n=Object.values(bag).reduce((s,x)=>s+x,0)
  if(!n)gift=false
  $('#count').textContent=n
  $('#bag').setAttribute('aria-label','Tas belanja '+n)
}
function save(){
  count()
  try{localStorage.setItem('nalu-cart',JSON.stringify({bag,gift}))}catch{}
}
restore()
window.addEventListener('pageshow',()=>{restore();toggle(false);if(dialog.open)dialog.close()})
window.addEventListener('storage',()=>{restore();if(dialog.open)basket()})
function add(ids,size=1){
  for(const id of ids){
    const key=id+'-'+size
    bag[key]=Math.min(99,(bag[key]||0)+1)
  }
  save();basket()
}
function basket(){
 const lines=[]
 let total=gift?25:0
 const rows=Object.entries(bag).map(([key,n])=>{
   const [id,k]=key.split('-'),p=items[id],name=p.name+' '+p.sizes[k]+' ml',amount=cost(p,+k)*n
   lines.push(n+' × '+name+' · '+money(amount))
   total+=amount
   return `<div class="row" style="--bg:${p.bg}">${photo(p,k)}<div>${name}<p>${money(amount)}</p></div><div class="qty"><button data-key="${key}" data-d="-1" aria-label="Kurangi ${name}">−</button>${n}<button data-key="${key}" data-d="1" aria-label="Tambah ${name}" ${n===99?'disabled':''}>+</button></div></div>`
 }).join('')
 $('#cart').innerHTML='<h2>Tas <i>belanja.</i></h2>'+(rows?rows+`<label><input type="checkbox" ${gift?'checked':''}> Kotak hadiah dan kartu · Rp25.000</label><h3>Subtotal ${money(total)}</h3><p>Simulasi sebelum ongkir. Tanpa pembayaran.</p><button id="draft" class="cta">Salin draf pesanan</button><p role="status"></p>`:'<p>Tasmu masih kosong.</p><a class="cta" href="koleksi.html">Lihat koleksi</a>')
 if(!dialog.open){dialog.showModal();dialog.scrollTop=0}
 if(!rows)return
 all('[data-key]').forEach(b=>b.onclick=()=>{
   const k=b.dataset.key
   bag[k]+=Number(b.dataset.d)
   if(!bag[k])delete bag[k]
   save();basket()
   const focus=$('[data-key="'+k+'"][data-d="'+b.dataset.d+'"]:enabled')||$('[data-key]')||$('#close')
   focus.focus({preventScroll:true})
 })
 $('#cart input').onchange=e=>{gift=e.target.checked;save();basket();$('#cart input').focus()}
 $('#draft').onclick=async()=>{
  if(gift)lines.push('Kotak hadiah · Rp25.000')
  const msg=['Draf demo NALU',...lines,'Subtotal '+money(total)].join('\n')
  if(gift)lines.pop()
  const status=$('[role=status]')
  try{await navigator.clipboard.writeText(msg);status.textContent='Draf tersalin.'}
  catch{status.innerHTML='<textarea rows="6" readonly aria-label="Salin draf"></textarea>';status.firstChild.value=msg;status.firstChild.select()}
 }
}
$('#bag').onclick=basket
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add([+b.dataset.add])})

const page=document.body.dataset.page
let favorites=new Set()
let refresh=()=>{}
function syncLikes(){
  const badge=$('#liked')
  badge.textContent=favorites.size||''
  all('[data-like]').forEach(b=>b.setAttribute('aria-pressed',favorites.has(+b.dataset.like)))
}
function readLikes(){
  try{
    const data=JSON.parse(localStorage.getItem('nalu-favorites')||'[]')
    favorites=new Set(data.filter(i=>Number.isInteger(i)&&items[i]))
  }catch{}
  syncLikes()
}
readLikes()
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-like]')
  if(!b)return
  const i=+b.dataset.like
  if(favorites.has(i))favorites.delete(i)
  else favorites.add(i)
  try{localStorage.setItem('nalu-favorites',JSON.stringify([...favorites]))}catch{}
  if(page==='favorit')refresh()
  syncLikes()
})
function refreshLikes(){readLikes();if(page==='favorit')refresh()}
window.addEventListener('storage',refreshLikes)
window.addEventListener('pageshow',e=>{if(e.persisted)refreshLikes()})
all('.shelf').forEach(section=>{
  const rail=section.querySelector('.rail')
  section.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>{
    const max=rail.scrollWidth-rail.clientWidth,d=+b.dataset.slide
    const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft
    const left=d===1&&rail.scrollLeft>=max-2?0:d===-1&&rail.scrollLeft<2?max:rail.scrollLeft+d*step*Math.max(1,Math.floor(rail.clientWidth/step))
    rail.scrollTo({left,behavior:motion.matches?'instant':'smooth'})
  })
})
if($('#results')){
 const input=$('#query'),order=$('#order'),params=new URLSearchParams(location.search)
 let type=history.state?.type??(params.has('kategori')?Number(params.get('kategori')):-1)
 if(![-1,0,1,2,3].includes(type))type=-1
 let limit=history.state?.limit||12
 input.value=history.state?.q||''
 order.value=history.state?.order||'default'
 const base=items.filter(p=>page==='best-seller'?p.rank:page==='promo'?p.discount:page==='baru'?p.id>=24:true)
 const sorting={
   low:(a,b)=>cost(a,1)-cost(b,1),high:(a,b)=>cost(b,1)-cost(a,1),
   sale:(a,b)=>b.discount-a.discount,latest:(a,b)=>b.id-a.id,
   default:page==='best-seller'?(a,b)=>a.rank-b.rank:page==='baru'?(a,b)=>b.id-a.id:page==='promo'?(a,b)=>b.discount-a.discount:(a,b)=>a.id-b.id
 }
 refresh=()=>{
   const q=input.value.trim().toLowerCase()
   const match=base.filter(p=>(page!=='favorit'||favorites.has(p.id))&&(type===-1||p.kind===type)&&[p.name,p.a,p.b,p.feel,p.type].join(' ').toLowerCase().includes(q)).sort(sorting[order.value])
   $('#results').innerHTML=match.slice(0,limit).map(card).join('')||(page==='favorit'&&!favorites.size?'<p>Belum ada pilihan. <a class="line" href="koleksi.html">Jelajahi produk →</a></p>':'<button class="line" id="reset">Tidak ada hasil. Atur ulang filter →</button>')
   if($('#reset'))$('#reset').onclick=()=>{type=-1;input.value='';search()}
   $('#total').textContent=Math.min(limit,match.length)+' dari '+match.length+' produk'
   $('#expand').hidden=limit>=match.length
   all('[data-type]').forEach(b=>b.setAttribute('aria-pressed',type===+b.dataset.type))
   history.replaceState({type,q:input.value,order:order.value,limit},'')
   syncLikes();craft()
 }
 function search(){limit=12;refresh()}
 all('[data-type]').forEach(b=>b.onclick=()=>{type=+b.dataset.type;search()})
 $('#expand').onclick=()=>{limit+=12;refresh();$('#results').children[limit-12]?.querySelector('a')?.focus({preventScroll:true})}
 order.onchange=search;input.oninput=search;refresh()
 if(params.has('cari')&&!input.value)input.focus()
}
if($('#routine')){
 const selects=all('.choices select')
 function suggest(){
  const [night,t,long]=selects.map(s=>s.selectedIndex)
  const ids=(long?steps:[1,3]).map(kind=>kind*3+(night&&kind===3&&t===0?1:t))
  $('#routine').innerHTML=ids.map(cardId=>card(items[cardId])).join('')
  $('#summary').innerHTML='<h2>Ritual <i>'+(night?'malam':'pagi')+'mu.</i></h2><p>'+ids.map(i=>items[i].name).join(' → ')+'</p>'
  $('#bundle').textContent='Tambah '+ids.length+' produk · '+money(ids.reduce((v,i)=>v+cost(items[i],1),0))
  $('#bundle').onclick=()=>add(ids)
  syncLikes();craft()
 }
 selects.forEach(s=>s.onchange=suggest);suggest()
}
if($('#area')){
 const update=()=>$('#eta').textContent=['1–2','2–4','3–5','4–7'].map(v=>v+' hari kerja setelah pemrosesan.')[$('#area').selectedIndex]||'Di luar simulasi pengiriman.'
 $('#area').onchange=update;update();$('#gift').onclick=basket
}
if($('.quote')){
 const quotes=[['Aku suka Petal Dew karena teksturnya ringan. Botol mininya selalu masuk tas waktu aku pulang ke Bogor.','Dara · Jakarta'],['Aku pilih dua langkah saat pagi. Malamnya, baru ada waktu buat menikmati tekstur Silk Milk.','Tari · Depok'],['Awalnya kupilih karena warna hijaunya. Sekarang Rain Tea dan Leaf Gel selalu bersebelahan di meja rias.','Ayu · Bekasi']]
 let i=0
 function story(d){i=(i+d+3)%3;$('blockquote').textContent='“'+quotes[i][0]+'”';$('.by').textContent=quotes[i][1]}
 all('[data-story]').forEach(b=>b.onclick=()=>story(+b.dataset.story));story(0)
}
const box=$('.studio')
if(box){
 const viewer=$('.viewer')
 let dispose,version=0
 async function load(p){
  const token=++version
  dispose?.()
  try{
   const {mount}=await import('./model.js')
   if(version===token)dispose=mount(viewer,p)
  }catch{box.classList.remove('live')}
 }
 const start=items[+box.dataset.product]
 // Paint the still first so WebGL setup cannot block the navigation snapshot.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!version)load(start)}))
 if($('#star')){
  let index=0
  all('[data-switch]').forEach(b=>b.onclick=()=>{
   index=(index+3+Number(b.dataset.switch))%3
   const p=items[[0,1,2][index]]
   $('#star').href=p.slug
   $('#star').innerHTML=p.name+' <span>· Serum</span>'
   box.querySelector('.pack').outerHTML=photo(p)
   viewer.setAttribute('aria-label','Putar '+p.name+' dalam derajat')
   load(p)
  })
 }else{
  all('[data-packsize]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.packsize
    if(k===+box.dataset.size)return
    box.dataset.size=k
    box.querySelector('.pack').outerHTML=photo(start,k)
    box.dispatchEvent(new Event('pack'))
    all('[data-packsize]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
    $('#value').innerHTML=pricing(start,k)
    $('#buy').textContent='Tambah ke tas · '+money(cost(start,k))
  })
  $('#buy').onclick=()=>add([start.id],+box.dataset.size)
 }
}
if(!runtime)craft()
