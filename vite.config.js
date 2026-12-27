import { writeFileSync } from 'node:fs'
import {items} from './catalog.js'
import {layout,home,shop,ritual,about,boutiques,help,detail} from './templates.js'
const input=[]
function page(file,title,html,description){
 writeFileSync(file,layout(file.slice(0,-5),title,html,description))
 input.push(file)
}
page('index.html','Skincare lokal Indonesia',home)
page('koleksi.html','Koleksi',shop)
page('ritual.html','Ritual kulit',ritual)
page('cerita.html','Tentang kami',about)
page('butik.html','Butik',boutiques)
page('bantuan.html','Bantuan',help)
items.forEach(p=>page(p.slug,p.name,detail(p),p.desc))
export default {build:{rolldownOptions:{input}}}
