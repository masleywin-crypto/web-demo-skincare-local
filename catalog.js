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
export const items=rows.map(([name,a,b,feel,desc,story,price,color,bg],id)=>{
 const kind=Math.floor(id/3);
 return {name,id,a,b,feel,desc,story,price,color,bg,kind,type:types[kind],sizes:packs[kind],slug:name.toLowerCase().replace(' ','-')+'.html'}
});
export const money=n=>'Rp'+(n*1000).toLocaleString('id-ID');
export const cost=(p,index)=>index?p.price:Math.round(p.price*.44);
export const steps=[1,2,0,3];
export const use=['Ambil beberapa tetes dengan pipet. Ratakan perlahan setelah toner, lalu lanjutkan dengan pelembap.','Basahi wajah dan ratakan pembersih dengan gerakan ringan. Bilas dengan air lalu keringkan perlahan.','Tuangkan sedikit toner ke telapak tangan setelah membersihkan wajah. Tepuk perlahan sebelum serum.','Ambil sedikit pelembap dan ratakan di wajah setelah serum. Sesuaikan jumlahnya dengan tekstur yang kamu sukai.'];
