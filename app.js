const $=id=>document.getElementById(id),modal=document.querySelector('dialog')
const ports=['Surabaya','Balikpapan','Jakarta','Makassar','Banjarmasin','Semarang','Bitung','Medan']
const names=['Tanjung Perak','Kariangau','Tanjung Priok','Soekarno-Hatta','Trisakti','Tanjung Emas','Bitung','Belawan']
const services=[
['Peti kemas penuh','FCL','Satu peti kemas khusus untuk barang Anda. Pilih 20 kaki untuk suku cadang padat atau 40 kaki untuk barang berukuran besar seperti furnitur.','Siapkan jumlah unit, jenis kemasan, berat kotor dan lokasi pengambilan.',0],
['Kargo gabungan','LCL','Kirim beberapa karton atau palet bersama muatan pelanggan lain. Barang dikumpulkan di gudang asal lalu dipisahkan kembali di tujuan.','Ukur setiap kemasan setelah dibungkus. Cantumkan apakah palet bisa ditumpuk.',2],
['Muatan berpendingin','Reefer','Peti kemas berpendingin untuk hasil laut, buah dan produk olahan. Rencana pengiriman mencakup kebutuhan daya di terminal dan perjalanan darat.','Sebutkan suhu yang diminta pemilik barang, ventilasi, jenis produk dan waktu siap muat.',0],
['Alat berat & proyek','Breakbulk','Pengangkutan ekskavator, struktur baja dan mesin industri yang melebihi ukuran peti kemas biasa. Tim proyek meninjau jalur darat, titik angkat dan akses dermaga.','Sertakan gambar dimensi, berat per unit, titik berat dan foto muatan.',2],
['Curah & tongkang','Tug and barge','Angkut agregat, pasir atau batu bara dari dermaga muat ke fasilitas penerima. Kapal tunda menarik tongkang sesuai kondisi alur.','Berikan tonase, komoditas, kedalaman dermaga dan kemampuan bongkar per hari.',1],
['Alih muat di laut','Transshipment','Pindahkan komoditas dari tongkang ke kapal induk di area labuh. Rencana kerja mengatur giliran tongkang dan kesiapan alat transfer.','Cantumkan lokasi labuh, jadwal kapal induk, volume dan target laju muat.',1],
['Sewa kapal','Charter','Sewa untuk satu perjalanan atau satu periode operasi. Pilihan kapal disesuaikan dengan pelabuhan singgah dan karakter muatan.','Tentukan periode, jumlah perjalanan, batas sarat dan kebutuhan peralatan kapal.',0],
['Truk & pergudangan','Door to door','Jemput barang dari gudang, atur penyimpanan sementara dan lanjutkan dari pelabuhan tujuan sampai alamat penerima.','Catat alamat kedua gudang, jam operasional, akses truk dan ketersediaan forklift.',2],
['Keagenan kapal','Port agency','Koordinasi kunjungan kapal di pelabuhan, mulai dari pemberitahuan kedatangan, kebutuhan awak, pengaturan tambat hingga dokumen keberangkatan.','Siapkan identitas kapal, perkiraan tiba dan berangkat, pelabuhan serta daftar kebutuhan.',3]]
const vessels=[['KM Selat Makassar','Kapal peti kemas','1.100 TEU','148 m','Peti kemas kering dan berpendingin pada rute antarpulau.',0,0],['TB Muara','Kapal tunda','2 × 1.200 HP','28 m','Menarik tongkang di koridor sungai dan perairan pesisir.',1,4],['BG Karang','Tongkang dek','7.500 DWT','91 m','Dek terbuka untuk komoditas curah dan peralatan proyek.',1,6],['KM Laut Banda','Kapal peti kemas','850 TEU','132 m','Distribusi barang konsumsi dan suku cadang ke pelabuhan pengumpan.',0,0]]
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Makassar'}).format(new Date())
function date(d,n=0){const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('id-ID',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,10000)
const opts=(arr,i)=>arr.map((v,j)=>'<option value="'+j+'" '+(i==j?'selected':'')+'>'+v+'</option>').join('')
const field=(label,id,values,i)=>'<label>'+label+'<select id="'+id+'">'+opts(values,i)+'</select></label>'
const day=(id,d=today())=>'<label>Tanggal siap muat<input required type="date" id="'+id+'" min="'+today()+'" value="'+d+'"></label>'
const btn=(text,fn,c='line')=>'<button type="button" class="'+c+'" onclick="'+fn+'">'+text+'</button>'
function show(t,html){$('body').innerHTML='<h2 id="title">'+t+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('button').focus()}
function openMenu(){show('Menu',['jasa','rute','armada'].map((v,i)=>'<a class="row" onclick="modal.close()" href="#'+v+'">'+['Layanan','Rute','Armada'][i]+' ↘</a>').join('')+btn('Perusahaan','about()','row')+btn('Pusat bantuan','helpDesk()','row')+btn('Pengiriman saya','historyList()','row'))}
function service(i,move=true){
 $('services').innerHTML=services.map((s,j)=>btn(s[0]+'<span>'+(j===i?'↘':'↗')+'</span>','service('+j+')','row '+(i===j?'chosen':''))).join('')
 let [name,kind,desc,prep,img]=services[i]
 $('detail').innerHTML='<img src="p'+img+'.webp" alt=""><h3>'+kind+'</h3><p>'+desc+'</p><details><summary>Apa yang perlu disiapkan?</summary><p>'+prep+'</p></details>'+btn('Minta penawaran ↗','quote('+i+')','cta')
 if(move){$('services').children[i].focus({preventScroll:true});if(innerWidth<=760)$('detail').scrollIntoView();else $('detail').animate([{opacity:.3},{opacity:1}],{duration:350})}
}
service(0,false)
function fleet(i){
 let [n,t,c,l,d,p,s]=vessels[i]
 $('fleet').innerHTML=`<div class="split"><img src="p${p}.webp" alt="${t}"><div><div class="actions">${btn('←','fleet('+(i+3)%4+')','circle')} 0${i+1} / 04 ${btn('→','fleet('+(i+1)%4+')','circle')}</div><h2>${n}</h2>${t} · ${c} · ${l}<p>${d}</p>${btn('Tanya ketersediaan ↗','quote('+s+',0,1,today(),0,'+i+')','cta')}</div></div>`
}
fleet(0)
const days=(a,b)=>[ [0,2,2,2,2,1,5,5],[2,0,3,2,1,2,4,6],[2,3,0,4,3,1,6,3],[2,2,4,0,3,3,3,7],[2,1,3,3,0,2,5,6],[1,2,1,3,2,0,5,4],[5,4,6,3,5,5,0,9],[5,6,3,7,6,4,9,0]][a][b]
function routes(){
 let a=+$('port').value
 $('terminal').textContent=names[a]
 $('routes').innerHTML=ports.map((p,b)=>a===b?'':btn(p+'<b>'+days(a,b)+' hari &nbsp; ↗</b>','schedule('+a+','+b+')','row')).join('')
}
$('port').innerHTML=opts(ports,0);$('port').onchange=routes;routes()
function schedule(a,b,d=today()){
 let offset=(a*2+b+7-(new Date(d+'T00:00Z').getUTCDay()))%7+1
 if(offset===1&&d===today()&&+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",hourCycle:"h23",timeZone:"Asia/Makassar"}).format(new Date())>=16)offset+=7
 show(ports[a]+' → '+ports[b],'<p>'+names[a]+' ke '+names[b]+' · '+days(a,b)+' hari di laut. Semua waktu dalam WITA.</p>'+[0,7,14].map(n=>{
 let x=n+offset,v=(a+b)%2?0:3
 return `<article><b>${vessels[v][0]} · ${date(d,x)}</b><p>Batas masuk terminal ${date(d,x-1)}, 16.00<br>Berangkat 10.00 · Tiba ${date(d,x+days(a,b))}, 10.00</p>${btn('Pilih keberangkatan ↗',"quote(0,"+a+","+b+",'"+d+"',"+x+","+v+")")}</article>`
 }).join('')+btn('Ubah rute','modal.close();tab(0);location.hash="awal"'))
}
const icons=['M4 5h16v16H4z M8 2v6m8-6v6M4 11h16','M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0','M4 3h16v18H4zM7 7h10M7 12h2m2 0h2m2 0h2M7 16h2m2 0h2m2 0h2']
let origin=0,dest=1,ready=today()
function tab(i){
 $('tabs').innerHTML=['Jadwal kapal','Lacak kargo','Cek tarif'].map((t,j)=>btn('<svg viewBox="0 0 24 24"><path d="'+icons[j]+'"/></svg>'+t,'tab('+j+')',i===j?'active':'')).join('')
 $('finder').innerHTML=(i===1?'<label>Nomor pengiriman<input id="ref" required placeholder="Contoh KSY-2408"></label>'+btn('Isi contoh',"$(&quot;ref&quot;).value=&quot;KSY-2408&quot;"):field('Pelabuhan asal','a',ports,origin)+'<button id="swap" type="button" aria-label="Tukar pelabuhan">⇄</button>'+field('Pelabuhan tujuan','b',ports,dest)+(i===0?day('d',ready):field('Jenis muatan','kind',services.slice(0,3).map(x=>x[1]),0)))+'<button class="cta">'+['Cari jadwal','Lacak kargo','Hitung tarif'][i]+' <span>→</span></button>'
 if(i!==1){
 $('swap').onclick=()=>{[origin,dest]=[dest,origin];$('a').value=origin;$('b').value=dest}
 $('a').onchange=()=>{if(+$('a').value===dest)$('b').value=dest=origin;origin=+$('a').value}
 $('b').onchange=()=>{if(+$('b').value===origin)$('a').value=origin=dest;dest=+$('b').value}
 if(!i)$('d').onchange=()=>ready=$('d').value
 }
 $('finder').onsubmit=e=>{e.preventDefault();if(!i)schedule(origin,dest,$('d').value);else if(i===1)track($('ref').value.trim().toUpperCase());else quote(+$('kind').value,origin,dest)}
}
tab(0)
const number=(name,id,value=1,min=1,step=1)=>'<label>'+name+'<input type="number" required id="'+id+'" value="'+value+'" min="'+min+'" max="100000" step="'+step+'"></label>'
function calc(){
 show('Volume kargo','<form id="volume"><div class="pair">'+number('Panjang (cm)','len',120,.1,.1)+number('Lebar (cm)','wid',80,.1,.1)+number('Tinggi (cm)','hei',100,.1,.1)+number('Jumlah kemasan','qty')+'</div><output id="result"></output><button class="cta">Cek tarif kargo gabungan →</button></form>')
 let cbm=0
 $('volume').oninput=()=>{cbm=+$('len').value*$('wid').value*$('hei').value*$('qty').value/1e6;$('result').textContent=cbm.toLocaleString('id-ID',{maximumFractionDigits:5})+' m³ sebelum ruang antarbarang. Dimensi pintu dan berat perlu dicek terpisah.'}
 $('volume').oninput();$('volume').onsubmit=e=>{e.preventDefault();quote(1,origin,dest,today(),0,-1,Math.max(1,Math.ceil(cbm)))}
}
const historyData=()=>JSON.parse(localStorage.getItem('ksy-ships')||'[]')
function quote(i=0,a=origin,b=dest,d=today(),x=0,v=-1,q=1){
 let fixed=x>0
 show('Rencana pengiriman',`<form id="plan">${fixed?'<b>'+vessels[v][0]+' · '+date(d,x)+'</b>':v>=0?'<b>Permintaan untuk '+vessels[v][0]+'</b>':''}${field('Layanan','svc',services.map(s=>s[0]),i)}<div class="pair">${field('Dari','from',ports,a)+field('Ke','to',ports,b)}</div>${day('date',d)}<div id="params" class="pair"></div><label>Rincian muatan atau kebutuhan<input maxlength="160" id="goods" placeholder="Contoh 12 palet kopi, 6 ton"></label><output id="estimate"></output><button class="cta" id="save">Simpan permintaan demo →</button></form><p>Tersimpan di browser ini. Tidak dikirim ke operator. Gunakan data contoh.</p>`)
 for(let k of ['from','to','date'])$(k).disabled=fixed
 if(v>=0)$('svc').disabled=true
 const params=()=>{
 let k=+$('svc').value
 $('params').innerHTML=(k===0||k===2?field('Ukuran','size',['20 kaki','40 kaki'],0):'')+number(['Jumlah peti kemas','Volume (m³, dibulatkan ke atas)','Jumlah peti kemas','Jumlah unit','Tonase','Tonase','Durasi (hari)','Jumlah truk','Jumlah kunjungan'][k],'amount',q)
 }
 params()
 let info
 function update(){
 let k=+$('svc').value,A=+$('from').value,B=+$('to').value,n=+$('amount').value,size=$('size')?.value==='1',len=days(A,B)
 let rate=(1850000+len*825000)*[size?1.65:1,0.085,size?2.3:1.6][k]
 let cost=k>2?'Tarif perlu tinjauan tim operasi. '+services[k][3]:'Estimasi angkutan laut '+(Math.round(rate*n)).toLocaleString('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0})+'. Di luar pajak, biaya terminal dan truk.'
 $('save').disabled=A===B
 $('estimate').textContent=A===B?'Pilih kota tujuan yang berbeda.':cost
 info=[services[k][0],ports[A]+' → '+ports[B],v>=0?vessels[v][0]:'',fixed?'Berangkat '+date(d,x):'Siap '+date($('date').value),$('size')?(size?'40 kaki':'20 kaki'):'',$('amount').parentNode.firstChild.textContent+' '+n,$('goods').value,cost].filter(Boolean).join('\n')
 }
 $('plan').oninput=e=>{if(e.target.id==='svc')params();update()};update()
 $('plan').onsubmit=e=>{e.preventDefault();update();if($('save').disabled)return
 let id='KSY-'+crypto.randomUUID().slice(0,8).toUpperCase()
 try{localStorage.setItem('ksy-ships',JSON.stringify([{id,info},...historyData()]))}catch{$('estimate').textContent='Penyimpanan browser tidak tersedia. Izinkan penyimpanan untuk melanjutkan.';return}
 track(id)}
}
function track(id){
 let r=historyData().find(item=>item.id===id)
 if(id==='KSY-2408')show('Dalam pelayaran','<b>KSY-2408 · KM Selat Makassar</b><p>Surabaya → Balikpapan · 1 × 20 kaki</p>'+['Kargo masuk Tanjung Perak','Peti kemas dimuat','Kapal berangkat','Perkiraan tiba di Kariangau'].map((v,i)=>'<article>'+date(today(),[-2,-1,-1,1][i])+' &nbsp; '+v+'</article>').join('')+btn('Pengiriman saya','historyList()'))
 else if(r){show('Permintaan tersimpan','<b id="code"></b><output id="summary"></output><p>Status demo · Menunggu pemeriksaan. Gunakan kode ini di Lacak kargo pada browser yang sama.</p><div class="actions">'+btn('Cetak / PDF','window.print()','cta')+btn('Pengiriman saya','historyList()')+'</div>');$('code').textContent=r.id;$('summary').textContent=r.info}
 else show('Kode tidak ditemukan','<p>Periksa kode atau buka daftar permintaan di browser ini.</p>'+btn('Coba KSY-2408',"track(&quot;KSY-2408&quot;)",'cta')+' '+btn('Pengiriman saya','historyList()'))
}
function historyList(){
 let items=historyData()
 show('Pengiriman saya',items.length?'':'<p>Belum ada permintaan tersimpan di browser ini.</p>')
 items.forEach(r=>{let b=document.createElement('button');b.className='row';b.textContent=r.id+' ↗';b.onclick=()=>track(r.id);$('body').append(b)})
 $('body').insertAdjacentHTML('beforeend',btn('Buat permintaan','quote()','cta')+(items.length?btn('Hapus riwayat','clearList()'):''))
}
function clearList(){if(confirm('Hapus semua permintaan demo dari browser ini?')){localStorage.removeItem('ksy-ships');historyList()}}
function helpDesk(){
 let faq=[['Bagaimana memilih FCL atau LCL?','Untuk beberapa karton, cek tarif LCL berdasarkan volume. Bandingkan dengan biaya satu peti kemas FCL jika jumlah palet bertambah atau barang perlu ruang khusus.'],['Dokumen apa yang harus disiapkan?','Sebagai awal, siapkan daftar kemasan, rincian pengirim dan penerima, berat kotor, serta instruksi pengiriman. Konfirmasi dokumen khusus komoditas dengan operator.'],['Kapan barang masuk terminal?','Buka Jadwal kapal dan pilih rute. Setiap keberangkatan menampilkan batas penerimaan dengan zona waktu WITA.'],['Apa saja yang termasuk dalam tarif?','Simulasi FCL, LCL dan reefer hanya menghitung angkutan laut. Penyimpanan, penjemputan, bongkar muat, asuransi dan pajak belum termasuk.'],['Bagaimana melacak pengiriman?','Masukkan KSY-2408 untuk contoh perjalanan atau buka Pengiriman saya untuk melihat permintaan tersimpan. Menghapus data situs juga menghapus riwayat.'],['Muatan tiba dalam kondisi rusak?','Catat kondisi kemasan saat serah terima, simpan foto dan nomor segel, lalu hubungi operator pengiriman yang tertera pada dokumen angkutan. Demo ini tidak memproses klaim.']]
 show('Pusat bantuan','<label>Cari topik<input id="search" type="search" placeholder="Tarif, dokumen, jadwal…"></label><div id="answers"></div><div class="actions">'+btn('Hitung volume','calc()')+btn('Pengiriman saya','historyList()')+'</div>')
 $('search').oninput=()=>{$('answers').innerHTML=faq.filter(s=>s.join(' ').toLowerCase().includes($('search').value.trim().toLowerCase())).map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')||'<p>Topik belum tersedia. Coba kata lain.</p>'};$('search').oninput()
}
function about(){show('ksyncode Maritime','<img src="p3.webp" alt="Petugas mengawasi aktivitas pelabuhan"><h3>Dari Balikpapan ke pelabuhan Indonesia</h3><p>ksyncode Maritime adalah perusahaan pelayaran fiktif untuk portofolio ksyncode. Dalam skenario ini, tim darat mengatur penjemputan dan dokumen, sementara tim kapal merencanakan perjalanan peti kemas dan pengangkutan curah.</p><p>Gambar dibuat dengan AI. Data armada dan tarif adalah contoh. Tidak ada pembayaran maupun reservasi nyata.</p>'+btn('Susun pengiriman demo','quote()','cta'))}
