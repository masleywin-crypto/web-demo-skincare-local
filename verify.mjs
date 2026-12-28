// Run with node verify.mjs after npm run build. No server or test library required.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { items, cost } from './catalog.js'

const files = readdirSync('dist').filter(file => file.endsWith('.html'))
assert.equal(files.length, items.length + 10)
assert.equal(new Set(items.map(p=>p.slug)).size,items.length)
for(const item of items){
  assert(files.includes(item.slug))
  assert(cost(item,0)<cost(item,1))
  for(const k of [0,1]) assert(existsSync(item.id<12?"dist/"+item.id+"-"+k+".webp":"dist/"+(k?"regular":"mini")+".webp"))
}
for(const file of files){
  const html=readFileSync('dist/'+file,'utf8')
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,file)
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length,file)
  for(const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(ref.startsWith('#'))assert(ids.includes(ref.slice(1)),file+' '+ref)
    else assert(existsSync('dist/'+ref.split('?')[0]),file+' '+ref)
  }
}
console.log('Verified '+files.length+' pages, internal links and product renders')
