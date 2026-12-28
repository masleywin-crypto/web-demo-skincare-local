export const types = ['Serum','Pembersih','Toner','Pelembap'];
export const packs = [[10,30],[30,100],[40,120],[15,50]];
const rows = [
 ['Petal Dew','Rose Water','Hyaluronate','Gel bening','Serum ringan dengan sentuhan air mawar dan akhir yang terasa segar.','Cairan bening ini berubah menjadi lapisan tipis saat diratakan. Pilih Petal Dew jika kamu suka jeda singkat di antara toner dan pelembap.',149,'#ed91a6','#fbe2e6'],
 ['Rice Veil','Rice Milk','Panthenol','Susu cair','Serum susu bertekstur lembut untuk ritual menjelang malam.','Warna gading Rice Veil terinspirasi dari air beras. Konsistensinya lebih padat dari Petal Dew, dengan akhir selembut satin.',159,'#e8c685','#f7edd9'],
 ['Fern Drops','Green Tea','Glycerin','Cair segar','Serum teh hijau dengan tekstur paling cair dalam koleksi kami.','Satu tetes Fern Drops mudah mengalir di punggung tangan. Tekstur ini kami pilih untuk pagi yang singkat sebelum berangkat.',139,'#9eb396','#e1ecdf'],
 ['Cloud Wash','Oat Milk','Glycerin','Busa halus','Pembersih berbusa lembut dengan sentuhan susu oat.','Tambahkan sedikit air untuk mengubah cairan susu menjadi busa halus. Teksturnya berada di antara gel dan krim.',99,'#f2d19f','#f8ecdb'],
 ['Dew Wash','Rose Water','Betaine','Gel ringan','Gel pembersih lembut dengan air mawar untuk membuka harimu.','Gel tembus cahaya ini menghasilkan sedikit busa saat bertemu air. Pas untuk penggemar tekstur ringan yang cepat dibilas.',109,'#eb9ca6','#f9e1df'],
 ['Leaf Wash','Green Tea','Aloe','Gel segar','Gel segar dengan inspirasi daun teh dan lidah buaya.','Leaf Wash berawal sebagai gel licin yang mudah diratakan di telapak tangan. Pilih jika kamu lebih menyukai gel daripada susu.',105,'#8caa89','#e3ecdf'],
 ['Rose Mist','Rose Water','Glycerin','Air mawar','Toner cair berwarna merah muda dengan sentuhan air mawar.','Bayangkan dinginnya tetes embun di kelopak bunga. Rose Mist dituangkan langsung ke telapak tangan sebelum ditepuk perlahan.',119,'#f19aaa','#f9e1e8'],
 ['Silk Milk','Rice Milk','Betaine','Susu lembut','Toner susu dengan akhir halus sebelum langkah serum.','Silk Milk memiliki tekstur paling kaya di antara toner NALU. Cocok untuk momen ketika kamu ingin memperlambat ritme malam.',129,'#eaca95','#f6ead9'],
 ['Rain Tea','Green Tea','Panthenol','Air ringan','Toner teh hijau yang mengalir seperti air.','Tekstur tipis dan cepat menyebar mengingatkan kami pada gerimis sesudah siang yang terik. Padukan dengan Fern Drops untuk sentuhan segar.',119,'#94b29e','#e1efe8'],
 ['Petal Cloud','Rose Water','Squalane','Gel krim','Pelembap gel dengan sentuhan akhir lembut dan segar.','Petal Cloud memadukan sensasi ringan gel dengan kelembutan krim. Ratakan tipis sebagai penutup rangkaian Petal.',159,'#eb9fab','#f9e0e4'],
 ['Moon Balm','Oat Milk','Shea Butter','Krim padat','Krim kaya dengan sentuhan oat untuk ritual malam.','Moon Balm adalah tekstur terpadat di antara pelembap kami. Hangatkan sedikit di ujung jari agar krim lebih mudah diratakan.',179,'#eac895','#f8edda'],
 ['Leaf Gel','Aloe','Glycerin','Gel sejuk','Pelembap bertekstur gel dengan sentuhan lidah buaya.','Leaf Gel mengambil inspirasi dari daun yang baru dibelah. Tekstur ringannya melengkapi rangkaian Rain Tea dan Fern Drops.',149,'#9ebca7','#e2ece5']
];
const lines=[
  ['Awan','Cotton','Betaine','#88bce5','#e2f1ff','embun di jendela saat langit baru terang','ringan seperti air',['Cair tipis','Busa ringan','Air segar','Gel air']],
  ['Madu','Honey','Propolis','#efa849','#ffebc7','madu keemasan yang dituang pelan dari sendok','lembut dan sedikit kental',['Gel madu','Gel halus','Esens kental','Krim lembut']],
  ['Ungu','Lavender','Panthenol','#af88cd','#efe5fa','warna ungu langit sebelum malam','halus seperti satin',['Sutra cair','Busa lembut','Susu tipis','Gel krim']],
  ['Pesisir','Sea Kelp','Glycerin','#42b9b1','#d4f5f0','percikan air di tepi pantai setelah ombak surut','segar dan licin',['Gel cair','Gel bening','Air sejuk','Gel segar']],
  ['Jingga','Papaya','Squalane','#f28e68','#ffe3d7','potongan pepaya matang di meja sarapan','lembut seperti sorbet',['Susu cair','Krim busa','Susu ringan','Sorbet krim']],
  ['Rosela','Hibiscus','Aloe','#dd5379','#ffe1eb','seduhan kelopak rosela yang perlahan berubah merah muda','segar dengan akhir lembut',['Gel lembut','Busa tipis','Air bening','Gel kenyal']]
];
const collections=[
  ['Drop','Satu tetes mudah mengalir di ujung jari sebelum diratakan.','Foam','Busa kecilnya cepat menyebar di telapak tangan.','Dew','Tuangkan sedikit demi sedikit seperti menampung embun pagi.','Gel','Gel hampir tak berbobot ini nyaman dilapis tipis.'],
  ['Gold','Cairan berwarna keemasan dengan aliran perlahan dari pipet.','Wash','Gel berubah menjadi busa kecil saat bersentuhan dengan air.','Silk','Pilihan di antara toner cair dan serum yang lebih padat.','Cream','Krim padat ini mudah diambil dengan ujung jari.'],
  ['Veil','Serum dengan kesan akhir satin untuk menemani akhir hari.','Cloud','Busa serupa awan kecil mengawali ritual malam.','Milk','Toner susu ini lebih cair dari Ungu Veil.','Balm','Gel dan krim berpadu untuk menutup rangkaian Ungu.'],
  ['Wave','Serum gel yang bergerak seperti riak air saat dituang.','Splash','Gel transparan ini menghasilkan sedikit busa.','Mist','Lapisan ringan dengan nuansa sejuk untuk awal hari.','Tide','Tekstur gel yang mudah diratakan setelah serum.'],
  ['Glow','Serum susu dengan warna lembut buah matang.','Whip','Krim ringan membentuk busa saat dicampur air.','Nectar','Toner susu yang ringan untuk melengkapi langkah pembersihan.','Sorbet','Tekstur sorbet perlahan melunak saat diratakan.'],
  ['Bloom','Gel lembut bernuansa merah muda di dalam pipet.','Mousse','Busa tipis yang ringan seperti kelopak bunga.','Water','Toner cair dengan sensasi segar di telapak tangan.','Jelly','Gel kenyal yang kembali rata setelah diambil dengan spatula.']
];
for(const [j,[line,a,b,color,bg,scene,finish,textures]] of lines.entries()){
 for(const [kind,feel] of textures.entries()){
  const name=line+' '+collections[j][2*kind];
  rows.push([name,a,b,feel,collections[j][2*kind+1],
    'Rangkaian '+line+' terinspirasi dari '+scene+'. Untuk '+name+', kami memilih tekstur '+feel.toLowerCase()+' yang terasa '+finish+'. Dua bahan sorotannya adalah '+a+' dan '+b+'.',
    [135,85,105,145][kind]+j*7,color,bg]);
 }
}
export const ranking=[0,9,16,23,4,30,2,18,33,10,12,7];
export const items=rows.map(([name,a,b,feel,desc,story,price,color,bg],id)=>{
 const kind=id<12?Math.floor(id/3):(id-12)%4;
 const rank=ranking.indexOf(id)+1;
 const discount=[20,0,15,25,0,10,0,20,15,0,25,0][id%12];
 return {rank,discount,name,id,a,b,feel,desc,story,price,color,bg,kind,type:types[kind],sizes:packs[kind],slug:name.toLowerCase().replace(' ','-')+'.html'}
});
export const money=n=>'Rp'+(n*1000).toLocaleString('id-ID');
export const cost=(p,index)=>index?Math.round(p.price*(100-p.discount)/100):Math.round(p.price*.44);
export const steps=[1,2,0,3];
export const use=['Ambil beberapa tetes dengan pipet. Ratakan perlahan setelah toner, lalu lanjutkan dengan pelembap.','Basahi wajah dan ratakan pembersih dengan gerakan ringan. Bilas dengan air lalu keringkan perlahan.','Tuangkan sedikit toner ke telapak tangan setelah membersihkan wajah. Tepuk perlahan sebelum serum.','Ambil sedikit pelembap dan ratakan di wajah setelah serum. Sesuaikan jumlahnya dengan tekstur yang kamu sukai.'];
