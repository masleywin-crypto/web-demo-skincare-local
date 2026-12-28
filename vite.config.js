import { writeFileSync } from 'node:fs'
import {items} from './catalog.js'
import {layout,home,shop,ritual,about,boutiques,help,detail} from './templates.js'
const input=[]
function page(file,title,html,description){
 writeFileSync(file,layout(file.slice(0,-5),title,html,description))
 input.push(file)
}
page('index.html','Skincare lokal Indonesia',home)
for(const [key,name] of Object.entries({koleksi:'Koleksi','best-seller':'Best Seller',promo:'Promo',baru:'Produk baru',favorit:'Favorit'})) page(key+'.html',name,shop(key))
page('ritual.html','Ritual kulit',ritual)
page('cerita.html','Tentang kami',about)
page('butik.html','Butik',boutiques)
page('bantuan.html','Bantuan',help)
items.forEach(p=>page(p.slug,p.name,detail(p),p.desc))
export default {build:{rolldownOptions:{input}}}
