import {items,types,steps,money,cost,use} from './catalog.js'
const icons={
 menu:'M2 6h20M2 12h20M2 18h20', search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',arrow:'M3 12h18m-7-7 7 7-7 7',plus:'M4 12h16M12 4v16',
 flower:'M12 12C-1 -1 25 -1 12 12C25 -1 25 25 12 12C25 25 -1 25 12 12C-1 25 -1 -1 12 12Z'
}
export const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const nav=[['koleksi','Produk'],['ritual','Ritual Kulit'],['cerita','Tentang Nalu'],['butik','Butik'],['bantuan','Bantuan']]
const link=(key,label,cls='cta')=>`<a class="${cls}" href="${key}.html">${label} ${icon('arrow')}</a>`
const logo='<a class="logo" href="index.html" aria-label="Nalu beranda">NALU</a>'
export function layout(key,title,body,desc='Jelajahi NALU, demo perawatan kulit lokal. Kenali tekstur, susun ritual harian dan temukan ukuran favoritmu.'){
return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fffaf6"><title>${title} · NALU</title><meta name="description" content="${desc}"><link rel="stylesheet" href="./style.css"></head>
<body data-page="${key}"><a class="skip" href="#utama">Ke konten</a><header>
<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>${logo}
<nav id="nav">${nav.map(([k,n])=>`<a href="${k}.html" ${key===k?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
<div class="actions"><a href="koleksi.html?cari" aria-label="Cari produk">${icon('search')}</a><button id="bag">${icon('bag')}<span id="count">0</span></button></div></header>
<main id="utama">${body}</main>
<footer><div>${logo}<p>Perawatan kulit dari Indonesia.</p></div><div>${nav.map(([k,n])=>`<a href="${k}.html">${n}</a>`).join('')}</div>
<small>Demo merek fiktif. Formula, harga, lokasi, dan cerita pengguna adalah simulasi. Tidak ada transaksi nyata.</small></footer>
<dialog aria-label="Tas belanja"><button id="close" aria-label="Tutup tas">×</button><div id="cart"></div></dialog>
<script type="module" src="./app.js"></script></body></html>`
}
export const photo=(p,k=1)=>`<img class="pack" src="./${p.id}-${k}.webp" alt="${p.name} ${p.sizes[k]} ml" width="512" height="512">`
export const card=p=>`<article class="card" style="--bg:${p.bg}" data-sc-act="flow"><a href="${p.slug}"><div class="still">${photo(p)}</div><span class="tag">${p.type} · ${p.sizes[1]} ml</span><h3>${p.name}</h3><p>${p.a} + ${p.b}</p><strong>${money(p.price)}</strong></a><button class="add" data-add="${p.id}" aria-label="Tambah ${p.name} ${p.sizes[1]} ml ke tas">${icon('plus')}</button></article>`
const grid=ids=>`<div class="grid">${ids.map(i=>card(items[i])).join('')}</div>`
export const studio=p=>`<div class="studio" style="--bg:${p.bg}" data-size="1" data-product="${p.id}"><div class="object">${photo(p)}<div class="viewer" tabindex="0" role="slider" aria-label="Putar ${p.name} dalam derajat" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"></div></div><div class="turn"><button data-rotate="-1" aria-label="Putar ke kiri">←</button><button data-rotate="0">Tampak depan</button><button data-rotate="1" aria-label="Putar ke kanan">→</button></div></div>`
const intro=(label,title,desc)=>`<div class="intro"><span class="kicker">${label}</span><h1>${title}</h1><p>${desc}</p></div>`
const split=(id,title,desc,button)=>`<section class="split" data-sc-act="flow"><div class="media"><img loading="lazy" src="./edit${id}.webp" alt="${id?'Tetes serum di ujung pipet':'Ritual pelembap di pagi hari'}"></div><div>${icon('flower')}<h2>${title}</h2><p>${desc}</p>${button}</div></section>`
const routinePromo=split(1,'Temukan ritme <i>kulitmu.</i>','Tim gel ringan atau krim selembut susu? Pilih tekstur dan waktu favoritmu. Kami susun langkah perawatan yang bisa kamu sesuaikan.',link('ritual','Susun ritualku'))
const brand=split(0,'Dari pagi yang <i>sederhana.</i>','NALU berawal di Bandung, dari meja kecil di dekat jendela dan satu pertanyaan. Bisakah memilih perawatan kulit terasa semudah memilih secangkir teh di pagi hari?',link('cerita','Baca cerita kami','line'))
const facts=`<section class="facts pad" data-sc-act="flow">${[['12','Produk perawatan'],['4','Langkah ritual'],['2','Ukuran tiap produk'],['5','Butik simulasi']].map(([a,b])=>`<div><em>${a}</em>${b}</div>`).join('')}</section>`
const shops=[['Jakarta','Kemang','10.00–21.00','Coba tekstur dan konsultasi pilihan produk'],['Bogor','Pajajaran','10.00–20.00','Koleksi mini dan kemasan hadiah'],['Depok','Margonda','10.00–21.00','Coba rangkaian pagi dan malam'],['Tangerang','Serpong','10.00–22.00','Pilihan hadiah dan kartu ucapan'],['Bekasi','Pekayon','10.00–21.00','Koleksi lengkap dan panduan ritual']]
const list=rows=>rows.map(([a,b],i)=>`<details ${i?'':'open'}><summary>${a}</summary><p>${b}</p></details>`).join('')
const places=`<section class="columns pad" data-sc-act="flow"><div><span class="kicker">Lokasi simulasi</span><h2>Singgah di <i>Jabodetabek.</i></h2><p>Temukan tekstur pilihanmu di butik. Seluruh alamat dan jam buka di sini fiktif untuk demo.</p></div><div>${list(shops.map(([a,b,c,d])=>[a,b+' · Setiap hari '+c+' WIB<br>'+d]))}</div></section>`
const faq=`<section class="columns pad" data-sc-act="flow"><div><h2>Sering <i>ditanyakan.</i></h2></div><div>${list([['Apa perbedaan ukuran mini dan reguler?','Ukuran mini praktis untuk dibawa bepergian. Keduanya memakai konsep formula yang sama. Pilih ukuran di halaman produk untuk melihat kemasannya.'],['Bagaimana menyusun ritual pertama?','Mulai dengan menentukan waktu dan tekstur di <a href="ritual.html">Ritual Kulit</a>. Pilih dua langkah untuk rangkaian singkat.'],['Apakah produk bisa dibeli?','Ini demo katalog. Kamu bisa menyusun tas dan menyalin draf pesanan. Pembayaran dan pengiriman tidak tersedia.'],['Apakah informasi formula ini nyata?','Semua bahan di sini hanya contoh untuk desain katalog. Tidak ada klaim medis, nomor registrasi atau hasil uji produk.']])}</div></section>`
export const home=`<div class="sequence" data-track data-sc-act="flow"><section class="hero"><div class="set"></div>
<div class="pitch"><div class="kicker">${icon('flower')} Skincare lokal Indonesia</div>
<h1>Kulit terawat,<br><i>ritme sendiri.</i></h1>
<p>Ritual harian dengan tekstur ringan dan sentuhan botani untuk menemani kulitmu.</p>
${link('koleksi','Jelajahi produk')}</div>
${studio(items[0])}
<div class="showcase"><button data-switch="-1" aria-label="Produk sebelumnya">${icon('arrow')}</button><a id="star" href="petal-dew.html">Petal Dew <span>· Serum</span></a><button data-switch="1" aria-label="Produk berikutnya">${icon('arrow')}</button></div>
</section></div>
<section class="pad"><div class="between"><h2>Pilihan <i>Nalu.</i></h2>${link('koleksi','Semua produk','line')}</div>${grid([0,3,8,9])}</section>
${routinePromo}
<section class="pad"><h2>Kenali <i>teksturnya.</i></h2><div class="textures">${steps.map(k=>`<a href="koleksi.html?kategori=${k}">${types[k]} ${icon('arrow')}</a>`).join('')}</div></section>
${brand}${facts}
<section class="quote pad" data-sc-act="flow"><span class="kicker">Cerita pelanggan · ilustrasi</span><blockquote></blockquote><div class="by"></div><button data-story="-1" aria-label="Cerita sebelumnya">←</button><button data-story="1" aria-label="Cerita berikutnya">→</button></section>
${places}${faq}`
export const shop=intro('Katalog','Semua <i>produk.</i>','Jelajahi setiap tekstur. Pilih kemasan mini untuk perjalanan atau ukuran reguler untuk meja riasmu.')+`<section class="pad store"><div class="between"><div class="filters">${['Semua',...types].map((v,i)=>`<button data-type="${i-1}">${v}</button>`).join('')}</div><input id="query" type="search" placeholder="Cari produk atau bahan…" aria-label="Cari produk atau bahan"></div><p id="total" aria-live="polite"></p><div class="grid" id="results">${items.map(card).join('')}</div></section>${routinePromo}`
export const ritual=intro('Panduan interaktif','Ritual <i>pilihanmu.</i>','Susun rangkaian berdasarkan kebiasaan dan tekstur favoritmu. Hasil ini adalah contoh kombinasi produk demo.')+`<form class="choices pad">${[['Waktu','Pagi','Malam'],['Tekstur','Gel lembut','Susu & krim','Cair & segar'],['Langkah','Ringkas · 2','Lengkap · 4']].map(([label,...options],i)=>`<label>${label}<select>${options.map((o,j)=>`<option value="${j}">${o}</option>`).join('')}</select></label>`).join('')}</form><section class="pad plan"><div aria-live="polite" id="summary"></div><div id="routine" class="grid"></div><button id="bundle" class="cta"></button></section>${faq}`
export const about=intro('Cerita Nalu','Waktu untuk <i>diri.</i>','Kami membayangkan rumah perawatan kulit lokal yang menyederhanakan pilihan di meja rias. Cerita ini dibuat untuk demo.')+split(0,'Berawal dari <i>Bandung.</i>','Hujan baru berhenti saat kami menyusun botol di ambang jendela. Ada yang ringan seperti embun, ada yang padat seperti krim. Kami mulai mengelompokkannya berdasarkan rasa di ujung jari. Dari situ lahir tiga pilihan tekstur NALU.',link('koleksi','Lihat koleksi'))+facts+routinePromo
export const boutiques=intro('Butik Nalu','Ruang <i>bertemu.</i>','Sebelum datang, pilih dua produk yang ingin dibandingkan. Mulai dari tekstur paling cair dan kenali perbedaannya.')+places+brand
export const help=intro('Layanan','Kami siap <i>membantu.</i>','Temukan informasi ukuran, kemasan hadiah, dan simulasi pengiriman.')+faq+`<section class="pad columns"><div><h2>Pengiriman <i>demo.</i></h2><p>Pilih wilayah untuk melihat ilustrasi waktu pengiriman.</p><select id="area" aria-label="Wilayah"><option>Jabodetabek</option><option>Jawa lainnya</option><option>Bali</option><option>Sumatra</option><option>Wilayah lainnya</option></select><p id="eta" aria-live="polite"></p></div><div><h2>Untuk <i>hadiah.</i></h2><p>Tambahkan satu kotak hadiah dan kartu ucapan di tas dengan biaya simulasi Rp25.000 per pesanan.</p><button class="cta" id="gift">Buka tas</button></div></section>`
export function detail(p){
 const {name,type,desc,a,b,feel,story,kind,sizes}=p
 return `<section class="pad detail"><a href="koleksi.html">← Semua produk</a><div class="duo" data-track data-sc-act="flow">${studio(p)}
 <div class="copy"><span class="kicker">Langkah 0${steps.indexOf(kind)+1} · ${type}</span><h1>${name}</h1><p>${desc}</p>
 <dl><div><dt>Tekstur</dt><dd>${feel}</dd></div><div><dt>Bahan sorotan</dt><dd>${a} + ${b}</dd></div></dl>
 <div class="filters">${sizes.map((s,k)=>`<button data-packsize="${k}" aria-pressed="${!!k}">${s} ml · ${k?'Reguler':'Mini'}</button>`).join('')}</div>
 <button class="cta" id="buy">Tambah ke tas · ${money(p.price)}</button><small>Harga dan formula simulasi</small>
 <div class="reading"><h2>Di balik <i>${name}.</i></h2><p>${story}</p>
 <h3>Cara memakai</h3><p>${use[kind]}</p>
 ${list([['Ukuran mana yang cocok?',`Mini ${sizes[0]} ml seharga ${money(cost(p,0))} mudah masuk tas kecil. Reguler ${sizes[1]} ml seharga ${money(p.price)} untuk penggunaan di rumah.`],['Bahan dan tekstur',`${a} dan ${b} adalah dua bahan sorotan untuk konsep ${name}. Ini bukan daftar komposisi lengkap atau produk yang telah diuji.`],['Pengiriman dan hadiah','Lihat <a href="bantuan.html">panduan layanan</a> untuk estimasi simulasi dan kemasan hadiah.']])}
 ${link('ritual','Susun ritual lengkap','line')}</div></div></div></section>
 <section class="pad more"><h2>Lengkapi <i>ritualmu.</i></h2>${grid(steps.filter(k=>k!==kind).map(k=>k*3+p.id%3))}</section>`
}
