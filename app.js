(() => {
"use strict";
const KEY="ruangrelawan_tarakan_v8_db";
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const today=()=>new Date().toISOString().slice(0,10);
const after=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const uid=p=>`${p}-${Date.now()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`;
const code=()=>`RR-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`;
const seed=()=>({
 org:{name:"RuangRelawan Tarakan",about:"Platform manajemen kegiatan relawan yang berfokus pada isu lingkungan, pendidikan, kesehatan, dan sosial di Kota Tarakan, Kalimantan Utara.",email:"halo@ruangrelawan.test",phone:"0800-0000-0000",city:"Kota Tarakan, Kalimantan Utara"},
 users:[
  {id:"admin-1",role:"admin",name:"Admin RuangRelawan Tarakan",email:"admin@ruangrelawan.test",password:"admin123",phone:"",city:"Kota Tarakan",skills:[],availability:""},
  {id:"vol-1",role:"volunteer",name:"Nadia Putri",email:"relawan@ruangrelawan.test",password:"relawan123",phone:"0812-1111-2233",city:"Tarakan Timur",skills:["Dokumentasi","Lingkungan"],availability:"Akhir pekan",joinedAt:after(-30)},
  {id:"vol-2",role:"volunteer",name:"Bima Pratama",email:"bima@example.test",password:"relawan123",phone:"0813-2222-3344",city:"Tarakan Tengah",skills:["Logistik"],availability:"Fleksibel",joinedAt:after(-25)},
  {id:"vol-3",role:"volunteer",name:"Citra Ananda",email:"citra@example.test",password:"relawan123",phone:"0814-3333-4455",city:"Tarakan Utara",skills:["Pendidikan"],availability:"Akhir pekan",joinedAt:after(-18)}
 ],
 events:[
  {id:"evt-1",title:"Aksi Bersih Pesisir Pantai Amal",category:"Lingkungan",date:after(5),time:"07:30",location:"Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan",quota:25,description:"Aksi gotong royong membersihkan area pesisir, memilah sampah anorganik, dan mengajak warga menjaga kebersihan pantai. Kegiatan dilakukan di area aman dan tidak mencakup penanganan limbah berbahaya.",skills:"Peduli lingkungan, kerja tim, dokumentasi",organizer:"Komunitas Pesisir Tarakan (Contoh)",status:"Dibuka",createdAt:after(-8)},
  {id:"evt-2",title:"Kelas Literasi Akhir Pekan",category:"Pendidikan",date:after(9),time:"09:00",location:"Selumit Pantai, Kecamatan Tarakan Tengah, Kota Tarakan",quota:15,description:"Pendampingan membaca, berhitung dasar, dan aktivitas kreatif bagi anak-anak. Relawan mendampingi kegiatan belajar dan tidak menggantikan peran guru atau tenaga pendidik.",skills:"Pendidikan, komunikasi, kesabaran",organizer:"Rumah Baca Bahari Tarakan (Contoh)",status:"Dibuka",createdAt:after(-5)},
  {id:"evt-3",title:"Paket Pangan untuk Warga Juata Laut",category:"Sosial",date:after(-3),time:"08:00",location:"Juata Laut, Kecamatan Tarakan Utara, Kota Tarakan",quota:20,description:"Persiapan dan distribusi paket pangan bagi warga yang membutuhkan melalui koordinasi dengan pengurus lingkungan. Data penerima bantuan tidak ditampilkan secara terbuka.",skills:"Logistik, kerja tim, komunikasi",organizer:"Gerakan Berbagi Tarakan (Contoh)",status:"Selesai",createdAt:after(-20)},
  {id:"evt-4",title:"Gotong Royong Bersihkan Area Drainase",category:"Lingkungan",date:after(12),time:"07:00",location:"Sebengkok, Kecamatan Tarakan Tengah, Kota Tarakan",quota:18,description:"Kegiatan kerja bakti membersihkan sampah di area sekitar saluran drainase dan edukasi warga tentang pencegahan genangan. Relawan tidak diperbolehkan masuk ke saluran tertutup atau menangani pekerjaan teknis berisiko.",skills:"Kerja tim, kepedulian lingkungan, keselamatan",organizer:"Warga Peduli Tarakan (Contoh)",status:"Dibuka",createdAt:after(-2)},
  {id:"evt-5",title:"Dukungan Edukasi Gizi Keluarga",category:"Kesehatan",date:after(18),time:"08:30",location:"Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan",quota:12,description:"Relawan membantu registrasi, dokumentasi, dan logistik kegiatan edukasi gizi keluarga yang dipandu tenaga kesehatan atau kader. Relawan tidak melakukan diagnosis maupun tindakan medis.",skills:"Administrasi, komunikasi, empati",organizer:"Sahabat Sehat Tarakan (Contoh)",status:"Dibuka",createdAt:after(-1)}
 ],
 applications:[
  {id:"app-1",code:"RR-2026-A1B2C",eventId:"evt-1",userId:"vol-1",motivation:"Saya ingin membantu menjaga kebersihan pesisir Tarakan dan mendokumentasikan kegiatan komunitas.",submittedAt:after(-2),status:"Menunggu Verifikasi",reviewNote:""},
  {id:"app-2",code:"RR-2026-D4E5F",eventId:"evt-1",userId:"vol-2",motivation:"Saya siap membantu perlengkapan dan logistik kegiatan.",submittedAt:after(-1),status:"Diterima",reviewNote:"Selamat bergabung."},
  {id:"app-3",code:"RR-2026-G7H8J",eventId:"evt-2",userId:"vol-3",motivation:"Saya senang mendampingi anak-anak belajar dan meningkatkan literasi.",submittedAt:after(-4),status:"Diterima",reviewNote:"Selamat bergabung."},
  {id:"app-4",code:"RR-2026-K2L3M",eventId:"evt-3",userId:"vol-1",motivation:"Saya ingin membantu kegiatan sosial di sekitar tempat tinggal.",submittedAt:after(-15),status:"Diterima",reviewNote:"Terima kasih atas kontribusinya."}
 ],
 tasks:[
  {id:"task-1",eventId:"evt-1",userId:"vol-2",title:"Menyiapkan perlengkapan kebersihan",dueDate:after(4),status:"Dalam Proses",notes:"Menyiapkan sarung tangan, penjepit sampah, dan kantong pilah."},
  {id:"task-2",eventId:"evt-2",userId:"vol-3",title:"Menyiapkan materi literasi",dueDate:after(8),status:"Belum Dimulai",notes:"Menyiapkan bahan bacaan dan alat tulis."},
  {id:"task-3",eventId:"evt-3",userId:"vol-1",title:"Mendampingi distribusi paket pangan",dueDate:after(-3),status:"Selesai",notes:"Membantu distribusi paket pangan di Juata Laut."}
 ],
 attendance:[
  {id:"att-1",eventId:"evt-3",userId:"vol-1",date:after(-3),status:"Hadir"},
  {id:"att-2",eventId:"evt-3",userId:"vol-2",date:after(-3),status:"Hadir"}
 ],
 contributions:[
  {id:"con-1",taskId:"task-3",eventId:"evt-3",userId:"vol-1",activity:"Mendampingi distribusi paket pangan",date:after(-3),hours:3,note:"Membantu distribusi paket pangan di Juata Laut."}
 ],
 certificates:[]
});

const TARAKAN_DISTRICTS=["Tarakan Barat","Tarakan Tengah","Tarakan Timur","Tarakan Utara"];
const TARAKAN_LOCATIONS=[
 "Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan",
 "Mamburungan, Kecamatan Tarakan Timur, Kota Tarakan",
 "Selumit Pantai, Kecamatan Tarakan Tengah, Kota Tarakan",
 "Sebengkok, Kecamatan Tarakan Tengah, Kota Tarakan",
 "Karang Anyar Pantai, Kecamatan Tarakan Barat, Kota Tarakan",
 "Karang Rejo, Kecamatan Tarakan Barat, Kota Tarakan",
 "Juata Laut, Kecamatan Tarakan Utara, Kota Tarakan",
 "Juata Permai, Kecamatan Tarakan Utara, Kota Tarakan",
 "Lokasi lain di Kota Tarakan (jelaskan pada deskripsi)"
];

const ORGANIZATIONS=[
 {id:"org-1",name:"Komunitas Pesisir Tarakan (Contoh)",city:"Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan",district:"Tarakan Timur",province:"Kalimantan Utara",focus:["Lingkungan","Pengembangan Masyarakat"],type:"Komunitas",activities:18,volunteers:210,supporters:217,hours:632,summary:"Data contoh komunitas yang berfokus pada kebersihan pesisir, edukasi pemilahan sampah, dan gotong royong warga."},
 {id:"org-2",name:"Rumah Baca Bahari Tarakan (Contoh)",city:"Selumit Pantai, Kecamatan Tarakan Tengah, Kota Tarakan",district:"Tarakan Tengah",province:"Kalimantan Utara",focus:["Pendidikan","Pengembangan Orang Muda"],type:"Komunitas",activities:12,volunteers:86,supporters:102,hours:284,summary:"Data contoh komunitas pendidikan yang mengadakan pendampingan literasi dan kegiatan belajar akhir pekan."},
 {id:"org-3",name:"Sahabat Sehat Tarakan (Contoh)",city:"Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan",district:"Tarakan Timur",province:"Kalimantan Utara",focus:["Kesehatan","Pengembangan Masyarakat"],type:"Kelompok Relawan",activities:9,volunteers:74,supporters:118,hours:196,summary:"Data contoh komunitas pendukung kegiatan edukasi kesehatan keluarga dan dukungan logistik bersama tenaga kesehatan."},
 {id:"org-4",name:"Gerakan Berbagi Tarakan (Contoh)",city:"Juata Laut, Kecamatan Tarakan Utara, Kota Tarakan",district:"Tarakan Utara",province:"Kalimantan Utara",focus:["Sosial","Pendidikan"],type:"Komunitas",activities:16,volunteers:132,supporters:98,hours:264,summary:"Data contoh komunitas yang berfokus pada distribusi bantuan sosial dan dukungan kegiatan masyarakat."},
 {id:"org-5",name:"Warga Peduli Tarakan (Contoh)",city:"Sebengkok, Kecamatan Tarakan Tengah, Kota Tarakan",district:"Tarakan Tengah",province:"Kalimantan Utara",focus:["Lingkungan","Pengembangan Masyarakat"],type:"Kelompok Warga",activities:7,volunteers:58,supporters:65,hours:142,summary:"Data contoh komunitas warga untuk kerja bakti lingkungan dan edukasi pencegahan genangan."}
];

const CATEGORY_PHOTOS={
 Lingkungan:"assets/images/beach.png",
 Pendidikan:"assets/images/education.png",
 Sosial:"assets/images/food.png",
 Kesehatan:"assets/images/health.png",
 Lainnya:"assets/images/beach.png"
};
function categoryPhoto(category){return CATEGORY_PHOTOS[category]||CATEGORY_PHOTOS.Lainnya}
function organizationPhoto(org){
 const main=(org.focus||[])[0]||"Lainnya";
 return categoryPhoto(main);
}

// Google Maps menggunakan URL pencarian dan mode embed tanpa API key.
function mapQuery(location){return String(location||"Kota Tarakan, Kalimantan Utara").trim()}
function googleMapsEmbedUrl(location){return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(location))}&output=embed`}
function googleMapsSearchUrl(location){return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(location))}`}
function googleMapsDirectionsUrl(location){return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery(location))}`}
function mapPanel(location, heading="Peta Lokasi"){
 const target=mapQuery(location);
 return `<section class="map-panel"><div class="map-panel-head"><div><h3>${esc(heading)}</h3><p>${esc(target)}</p></div><a class="btn btn-outline btn-sm" href="${googleMapsSearchUrl(target)}" target="_blank" rel="noopener noreferrer">Buka Google Maps ↗</a></div><iframe class="google-map-frame" title="Peta ${esc(heading)}" src="${googleMapsEmbedUrl(target)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="map-panel-actions"><a href="${googleMapsDirectionsUrl(target)}" target="_blank" rel="noopener noreferrer">↗ Petunjuk arah ke lokasi</a><a href="${googleMapsSearchUrl(target)}" target="_blank" rel="noopener noreferrer">Lihat lebih besar di Google Maps</a></div><p class="map-disclaimer">Peta menampilkan hasil pencarian berdasarkan alamat atau nama lokasi. Pastikan titik kumpul akhir sesuai informasi penyelenggara.</p></section>`
}

let db=load();
let mode="public",publicPage="home",dashPage="dashboard",currentUser=null,authIntent="login",search="",categoryFilter="Semua";
let orgProvince="Semua Kecamatan",orgType="Semua Tipe",orgSort="Aktivitas Terbaru",eventSort="Tanggal Terdekat";
function load(){try{const x=localStorage.getItem(KEY);return x?JSON.parse(x):seed()}catch(e){return seed()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast("Penyimpanan browser tidak tersedia.",true)}}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fmtDate(v){if(!v)return "—";return new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(v+"T00:00:00"))}
function initials(n){return (n||"?").split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase()}
function userById(id){return db.users.find(u=>u.id===id)}
function eventById(id){return db.events.find(e=>e.id===id)}
function appById(id){return db.applications.find(a=>a.id===id)}
function taskById(id){return db.tasks.find(t=>t.id===id)}
function eventName(id){return eventById(id)?.title||"Kegiatan tidak tersedia"}
function userName(id){return userById(id)?.name||"Pengguna tidak tersedia"}
function applicationsForEvent(id){return db.applications.filter(a=>a.eventId===id)}
function acceptedForEvent(id){return applicationsForEvent(id).filter(a=>a.status==="Diterima")}
function myApplications(){return db.applications.filter(a=>a.userId===currentUser?.id)}
function myAccepted(){return myApplications().filter(a=>a.status==="Diterima")}
function myTasks(){return db.tasks.filter(t=>t.userId===currentUser?.id)}
function myContributions(){return db.contributions.filter(c=>c.userId===currentUser?.id)}
function toast(msg,error=false){const n=document.createElement("div");n.className="toast"+(error?" error":"");n.textContent=msg;$("#toastRegion").appendChild(n);setTimeout(()=>n.remove(),3200)}
function pill(s){let c="pending";if(["Diterima","Aktif","Selesai","Hadir","Dibuka"].includes(s))c="accepted";if(["Ditolak","Tidak Hadir","Ditutup","Dibatalkan"].includes(s))c="rejected";if(["Dalam Proses","Menunggu Verifikasi Selesai"].includes(s))c="progress";return `<span class="status ${c}">${esc(s)}</span>`}
function brand(){return `<a class="brand" href="#" data-action="home"><span class="brand-mark">RR</span><span>RuangRelawan<small>Tarakan</small></span></a>`}
function openEvents(){return db.events.filter(e=>e.status==="Dibuka"&&e.date>=today()).sort((a,b)=>a.date.localeCompare(b.date))}
function eventCard(e,compact=false){
 const applied=currentUser&&db.applications.some(a=>a.eventId===e.id&&a.userId===currentUser.id);
 const accepted=acceptedForEvent(e.id).length;
 const img=categoryPhoto(e.category);
 const mapTarget=e.mapLocation||e.location;
 return `<article class="activity-card photo-card">
  <div class="activity-thumb photo-thumb"><img src="${img}" alt="" loading="lazy"></div>
  <div class="activity-body">
   <div class="activity-tags"><span>${esc(e.category)}</span><span${e.status==="Dibuka"?' class="activity-state"':""}>${esc(e.status)}</span></div>
   <h3>${esc(e.title)}</h3>
   <p class="activity-org">${esc(e.organizer||"RuangRelawan")}</p>
   <div class="activity-meta"><span>${fmtDate(e.date)} · ${esc(e.time)} WITA</span><span>${esc(e.location)}</span></div>
   <div class="card-bottom map-card-actions">
    <small>${applied?"Kamu sudah mendaftar":`${Math.max(0,e.quota-accepted)} kuota tersisa`}</small>
    <div class="map-card-buttons">
     <a class="btn btn-light btn-sm" href="${googleMapsSearchUrl(mapTarget)}" target="_blank" rel="noopener noreferrer">Peta</a>
     <button class="btn btn-outline btn-sm" data-action="event-detail" data-id="${e.id}">Lihat detail</button>
    </div>
   </div>
  </div>
 </article>`
}
function publicHeader(){
 const nav=`<button data-public="home" class="${publicPage==="home"?"active":""}">Beranda</button>
 <button data-public="events" class="${publicPage==="events"?"active":""}">Cari Aktivitas</button>
 <button data-public="organizations" class="${publicPage==="organizations"?"active":""}">Cari Organisasi</button>
 <button data-public="issues" class="${publicPage==="issues"?"active":""}">Fokus Tarakan</button>
 <details class="nav-menu"><summary class="${["volunteer-guide","org-guide","faq","how"].includes(publicPage)?"active":""}">Cara Kerja <span>⌄</span></summary>
  <div class="dropdown-panel">
   <button data-public="volunteer-guide">Panduan untuk Relawan</button>
   <button data-public="org-guide">Panduan untuk Organisasi</button>
   <button data-public="faq">FAQ dan Bantuan</button>
   <button data-public="terms">Syarat dan Ketentuan</button>
   <button data-public="privacy">Kebijakan Privasi</button>
  </div>
 </details>
 <details class="nav-menu"><summary class="${["about","programs","team","annual-reports","contact"].includes(publicPage)?"active":""}">Tentang Kami <span>⌄</span></summary>
  <div class="dropdown-panel">
   <button data-public="about">Tentang RuangRelawan</button>
   <button data-public="programs">Visi, Misi & Program</button>
   <button data-public="team">Tim RuangRelawan</button>
   <button data-public="annual-reports">Laporan Tahunan</button>
   <button data-public="contact">Kontak Kami</button>
  </div>
 </details>
 <button class="donate-link" data-action="donate">Donasi</button>`;
 return `<header class="public-header blue-header"><div class="header-shell">${brand()}
 <button class="mobile-nav-toggle" data-action="toggle-mobile-menu" aria-label="Buka menu navigasi" aria-expanded="false">☰</button>
 <nav class="public-nav nav-desktop">${nav}</nav>
 <div class="header-actions">
  ${currentUser?`<button class="btn btn-outline btn-sm" data-action="open-dashboard">Dashboard Saya</button><button class="btn btn-light btn-sm" data-action="logout">Keluar</button>`:
  `<details class="nav-menu auth-menu"><summary>Login/Daftar <span>⌄</span></summary><div class="dropdown-panel auth-drop">
    <button data-action="login">Login Relawan</button><button data-action="register">Daftar Relawan</button><button data-action="admin-portal">Portal Admin</button>
  </div></details>`}
 </div></div>
 <nav class="mobile-menu" id="mobileMenu">
  <button data-public="home">Beranda</button><button data-public="events">Cari Aktivitas</button><button data-public="organizations">Cari Organisasi</button><button data-public="issues">Fokus Tarakan</button>
  <button data-public="volunteer-guide">Panduan Relawan</button><button data-public="org-guide">Panduan Organisasi</button><button data-public="faq">FAQ & Bantuan</button>
  <button data-public="about">Tentang Kami</button><button data-public="contact">Kontak Kami</button><button data-action="donate">Donasi</button><button data-action="admin-portal">Portal Admin</button>
 </nav></header>`
}
function footer(){return `<footer class="public-footer"><div class="footer-main">
 <div>${brand()}<p>RuangRelawan Tarakan mempertemukan warga Kota Tarakan dengan kegiatan sosial, pendidikan, kesehatan, dan lingkungan di empat kecamatan.</p></div>
 <div class="footer-links"><strong>Jelajahi</strong><button data-public="events">Cari Aktivitas</button><button data-public="organizations">Cari Organisasi</button><button data-public="issues">Fokus Tarakan</button><button data-public="volunteer-guide">Panduan Relawan</button><button data-public="org-guide">Panduan Organisasi</button></div>
 <div class="footer-links"><strong>Tentang</strong><button data-public="about">Tentang Kami</button><button data-public="programs">Visi, Misi & Program</button><button data-public="team">Tim RuangRelawan</button><button data-public="annual-reports">Laporan Tahunan</button></div>
 <div class="footer-links"><strong>Bantuan</strong><button data-public="faq">FAQ</button><button data-public="terms">Syarat & Ketentuan</button><button data-public="privacy">Kebijakan Privasi</button><button data-public="contact">Kontak Kami</button><button data-action="admin-portal">Portal Admin</button></div>
 </div><div class="footer-bottom"><span>© 2026 RuangRelawan Tarakan · Proyek PAS Rekayasa Perangkat Lunak</span></div></footer>`}

const TARAKAN_ISSUES=[
 {id:"sampah",title:"Sampah dan kawasan pesisir",category:"Lingkungan",summary:"RPJMD Kota Tarakan 2025–2029 mencatat timbulan sampah meningkat, pengelolaan sampah di tingkat kelurahan belum optimal, serta kapasitas TPA Aki Balak telah terlampaui.",action:"Aksi bersih pesisir, pemilahan sampah, dan edukasi 3R."},
 {id:"drainase",title:"Drainase dan risiko genangan",category:"Lingkungan",summary:"Dokumen RPJMD mengidentifikasi kapasitas drainase yang belum optimal saat hujan deras. Kondisi drainase dan sampah juga membutuhkan kepedulian serta kerja sama warga.",action:"Kerja bakti di area sekitar drainase dan edukasi kesiapsiagaan genangan."},
 {id:"pendidikan",title:"Pendidikan dan literasi",category:"Pendidikan",summary:"RPJMD mencatat cakupan APK PAUD dalam lima tahun terakhir di bawah 30% serta Angka Partisipasi Sekolah penduduk usia 13–15 tahun yang masih rendah.",action:"Pendampingan membaca, berhitung, dan kegiatan belajar anak/remaja."},
 {id:"kesehatan",title:"Kesehatan keluarga dan sanitasi",category:"Kesehatan",summary:"RPJMD mencatat sejumlah layanan kesehatan yang perlu diperkuat, termasuk pelayanan hipertensi dan diabetes, serta tantangan akses sanitasi layak di sebagian wilayah pesisir.",action:"Dukungan administrasi dan edukasi kesehatan bersama tenaga kesehatan/kader."},
 {id:"sosial",title:"Dukungan sosial masyarakat",category:"Sosial",summary:"RPJMD menyoroti perlunya optimalisasi layanan bagi Pemerlu Pelayanan Kesejahteraan Sosial (PPKS) dan pemutakhiran data di tingkat kelurahan.",action:"Distribusi bantuan, dukungan kegiatan komunitas, dan rujukan melalui pihak berwenang."}
];
function issueCards(){return TARAKAN_ISSUES.map(x=>`<article class="tarakan-issue-card"><div class="issue-category">${esc(x.category)}</div><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p><div class="issue-action"><strong>Ruang kontribusi relawan</strong><span>${esc(x.action)}</span></div><button class="btn btn-outline btn-sm" data-action="browse-organization-activities" data-focus="${x.category}">Cari kegiatan terkait →</button></article>`).join("")}
function issuesPage(){
 return `<div class="public-page public-page-blue">${publicHeader()}<main class="public-main"><div class="page-toolbar wide-toolbar"><div><div class="eyebrow">FOKUS WILAYAH</div><h1>Isu dan Fokus Relawan Kota Tarakan</h1><p>Fokus kegiatan disusun berdasarkan isu yang tercantum dalam dokumen perencanaan dan informasi resmi daerah. Kartu ini merupakan gambaran ruang kontribusi relawan, bukan pengganti layanan pemerintah atau tenaga profesional.</p></div></div><section class="section"><div class="section-inner"><div class="issue-grid">${issueCards()}</div><div class="issue-disclaimer"><strong>Sumber isu:</strong> RPJMD Kota Tarakan 2025–2029 dan informasi Pemerintah Kota Tarakan. Rincian sumber tersedia pada file <code>ISU_TARAKAN.md</code> di folder proyek.</div><div class="issue-disclaimer"><strong>Catatan pelaksanaan:</strong> Kegiatan kesehatan harus didampingi tenaga kesehatan/kader. Kegiatan kebersihan hanya dilakukan di area aman. Relawan tidak melakukan tindakan medis, pekerjaan teknis berbahaya, atau mengumpulkan data pribadi sensitif penerima bantuan.</div><div class="form-actions"><button class="btn btn-primary" data-public="events">Lihat seluruh kegiatan Tarakan →</button></div></div></section></main>${footer()}</div>`
}

function homePage(){
 const events=openEvents().slice(0,4), orgs=ORGANIZATIONS.slice(0,3);
 return `<div class="public-page public-page-blue">${publicHeader()}
 <main class="public-main">
  <section class="hero hero-alt">
   <div class="hero-inner">
    <div class="hero-copy-column">
     <p class="hero-location">Kota Tarakan, Kalimantan Utara</p>
     <h1>Cari kegiatan relawan di Tarakan</h1>
     <p class="hero-copy">Temukan kegiatan lingkungan, pendidikan, sosial, dan kesehatan. Lihat jadwal dan lokasi sebelum mendaftar.</p>
     <div class="hero-actions">
      <button class="btn btn-primary" data-public="events">Cari aktivitas</button>
      <button class="btn btn-outline" data-public="organizations">Cari organisasi</button>
     </div>
    </div>
    <figure class="hero-feature">
     <img src="assets/images/beach.png" alt="Relawan membersihkan sampah di pantai" fetchpriority="high">
     <figcaption>Ilustrasi kegiatan bersih pesisir</figcaption>
    </figure>
   </div>
  </section>
  <section class="section section-soft">
   <div class="section-inner">
    <div class="section-head left-head">
     <h2>Aktivitas yang dibuka</h2>
     <button class="btn btn-outline" data-public="events">Semua aktivitas</button>
    </div>
    <div class="activity-grid">${events.length?events.map(e=>eventCard(e)).join(""):`<div class="empty-state">Belum ada aktivitas yang dibuka.</div>`}</div>
   </div>
  </section>
  <section class="section">
   <div class="section-inner">
    <div class="section-head left-head">
     <h2>Organisasi di Tarakan</h2>
     <button class="btn btn-outline" data-public="organizations">Semua organisasi</button>
    </div>
    <div class="org-list">${orgs.map(o=>organizationCard(o)).join("")}</div>
   </div>
  </section>
  <section class="section tarakan-issues-section">
   <div class="section-inner">
    <div class="section-head left-head">
     <h2>Fokus kegiatan di Tarakan</h2>
     <button class="btn btn-outline" data-public="issues">Semua isu</button>
    </div>
    <div class="issue-grid">${issueCards()}</div>
   </div>
  </section>
  <section class="section">
   <div class="section-inner">
    <div class="how-strip">
     <div><h2>Cara bergabung</h2><p>Buat akun, pilih kegiatan, lalu pantau status pendaftaran di dashboard relawan.</p></div>
     <button class="btn btn-outline" data-public="how">Lihat panduan</button>
    </div>
   </div>
  </section>
 </main>${footer()}</div>`
}
function organizationCard(o){
 const img=organizationPhoto(o);
 return `<article class="org-card org-photo-card org-card-interactive" data-action="organization-detail" data-id="${o.id}" tabindex="0" role="button" aria-label="Lihat profil ${esc(o.name)}">
  <div class="org-logo-photo"><img src="${img}" alt="Kegiatan ${esc(o.name)}"></div>
  <div class="org-body"><div class="org-card-heading"><h3>${esc(o.name)}</h3><span class="org-view-link">Lihat profil →</span></div>
   <p class="org-location">⌖ ${esc(o.city)}</p><div class="org-focus">${o.focus.map(f=>`<span>${esc(f)}</span>`).join("")}</div>
   <div class="org-stats"><span>${o.activities} Aktivitas</span><span>${o.volunteers} Relawan</span><span>${o.supporters} Pendukung</span><span>${o.hours} Jam Relawan</span></div>
   <p class="org-summary">${esc(o.summary)}</p>
  </div>
 </article>`
}
function eventsPage(){
 let list=[...db.events];
 if(search)list=list.filter(e=>`${e.title} ${e.category} ${e.location} ${e.description} ${e.organizer||""}`.toLowerCase().includes(search));
 if(categoryFilter!=="Semua")list=list.filter(e=>e.category===categoryFilter);
 if(eventSort==="Tanggal Terdekat")list.sort((a,b)=>a.date.localeCompare(b.date));
 if(eventSort==="Terbaru Ditambahkan")list.sort((a,b)=>(b.createdAt||"").localeCompare(a.createdAt||""));
 if(eventSort==="Kuota Terbanyak")list.sort((a,b)=>b.quota-a.quota);
 return `<div class="public-page public-page-blue">${publicHeader()}<main class="public-main"><div class="page-toolbar wide-toolbar"><div><div class="eyebrow">TEMUKAN KESEMPATAN BERKONTRIBUSI</div><h1>Cari Aktivitas</h1><p>${list.length} aktivitas tersedia untuk kamu jelajahi.</p></div></div><div class="content-wrap"><div class="activity-toolbar"><div class="search-box"><input id="publicSearch" placeholder="Cari aktivitas, organisasi, atau lokasi..." value="${esc(search)}"></div><div class="activity-toolbar-right"><select id="categoryFilter"><option>Semua Kategori</option>${["Lingkungan","Pendidikan","Sosial","Kesehatan","Lainnya"].map(c=>`<option ${categoryFilter===c?"selected":""}>${c}</option>`).join("")}</select><select id="eventSort"><option ${eventSort==="Tanggal Terdekat"?"selected":""}>Tanggal Terdekat</option><option ${eventSort==="Terbaru Ditambahkan"?"selected":""}>Terbaru Ditambahkan</option><option ${eventSort==="Kuota Terbanyak"?"selected":""}>Kuota Terbanyak</option></select></div></div><div class="activity-grid">${list.length?list.map(e=>eventCard(e)).join(""):`<div class="empty-state"><strong>Aktivitas tidak ditemukan</strong>Coba kata kunci atau kategori lain.</div>`}</div></div></main>${footer()}</div>`
}
function organizationsPage(){
 const provinces=["Semua Kecamatan",...new Set(ORGANIZATIONS.map(o=>o.district))];
 let list=[...ORGANIZATIONS];
 if(search)list=list.filter(o=>`${o.name} ${o.city} ${o.province} ${o.focus.join(" ")}`.toLowerCase().includes(search));
 if(orgProvince!=="Semua Kecamatan")list=list.filter(o=>o.district===orgProvince);
 if(categoryFilter!=="Semua")list=list.filter(o=>o.focus.includes(categoryFilter));
 if(orgType!=="Semua Tipe")list=list.filter(o=>o.type===orgType);
 if(orgSort==="Relawan Terbanyak")list.sort((a,b)=>b.volunteers-a.volunteers);
 if(orgSort==="Aktivitas Terbanyak")list.sort((a,b)=>b.activities-a.activities);
 return `<div class="public-page public-page-blue">${publicHeader()}<main class="public-main"><div class="page-toolbar wide-toolbar"><div><div class="eyebrow">KOMUNITAS DAN PENYELENGGARA</div><h1>Cari Organisasi</h1><p>Temukan organisasi contoh berdasarkan kecamatan, fokus kegiatan, dan jenis komunitas di Kota Tarakan.</p></div></div><div class="content-wrap content-two-col"><aside class="filter-sidebar"><div class="filter-title"><strong>Filter Organisasi</strong><span>${list.length} ditemukan</span></div><div class="filter-group"><label for="publicSearch">Cari berdasarkan nama</label><input id="publicSearch" placeholder="Cari organisasi..." value="${esc(search)}"></div><div class="filter-group"><label for="orgProvinceFilter">Kecamatan di Kota Tarakan</label><select id="orgProvinceFilter">${provinces.map(p=>`<option ${orgProvince===p?"selected":""}>${esc(p)}</option>`).join("")}</select></div><div class="filter-group"><label for="categoryFilter">Fokus Organisasi</label><select id="categoryFilter"><option value="Semua" ${categoryFilter==="Semua"?"selected":""}>Semua Fokus</option>${["Lingkungan","Pendidikan","Sosial","Kesehatan","Pengembangan Masyarakat","Pengembangan Orang Muda"].map(c=>`<option ${categoryFilter===c?"selected":""}>${c}</option>`).join("")}</select></div><div class="filter-group"><label for="orgTypeFilter">Tipe Organisasi</label><select id="orgTypeFilter"><option value="Semua Tipe" ${orgType==="Semua Tipe"?"selected":""}>Semua Tipe</option>${["Komunitas","Kelompok Relawan","Kelompok Warga"].map(c=>`<option ${orgType===c?"selected":""}>${c}</option>`).join("")}</select></div><div class="filter-group"><label for="orgSort">Urutkan berdasarkan</label><select id="orgSort"><option ${orgSort==="Aktivitas Terbaru"?"selected":""}>Aktivitas Terbaru</option><option ${orgSort==="Relawan Terbanyak"?"selected":""}>Relawan Terbanyak</option><option ${orgSort==="Aktivitas Terbanyak"?"selected":""}>Aktivitas Terbanyak</option></select></div><button class="btn btn-outline filter-reset" data-action="reset-public-filters">Reset Filter</button></aside><section class="org-results"><div class="org-results-head"><strong>Organisasi untuk dijelajahi</strong><span>${list.length} organisasi</span></div><div class="org-list full-list">${list.length?list.map(o=>organizationCard(o)).join(""):`<div class="empty-state"><strong>Organisasi tidak ditemukan</strong>Ubah filter pencarian untuk melihat hasil lainnya.</div>`}</div></section></div></main>${footer()}</div>`
}
function howPage(){
 return `<div class="public-page public-page-blue">${publicHeader()}<main class="public-main"><div class="page-toolbar wide-toolbar"><div><h1>Cara Kerja RuangRelawan Tarakan</h1><p>Alur kerja dirancang sederhana: cari aktivitas, daftar, diverifikasi, lalu berkontribusi.</p></div></div><section class="section" style="padding-top:10px"><div class="section-inner"><div class="steps-grid"><article class="step-card"><span class="step-num">01</span><h3>Buat akun relawan</h3><p>Relawan membuat akun dan melengkapi profil singkat.</p></article><article class="step-card"><span class="step-num">02</span><h3>Cari aktivitas</h3><p>Pengguna menelusuri aktivitas berdasarkan kategori dan kebutuhan.</p></article><article class="step-card"><span class="step-num">03</span><h3>Daftar ke kegiatan</h3><p>Setelah cocok, relawan mengirim motivasi pendaftaran.</p></article><article class="step-card"><span class="step-num">04</span><h3>Seleksi admin</h3><p>Penyelenggara meninjau pendaftaran dan menetapkan status.</p></article><article class="step-card"><span class="step-num">05</span><h3>Pelaksanaan</h3><p>Relawan yang diterima menjalankan tugas dan hadir dalam kegiatan.</p></article><article class="step-card"><span class="step-num">06</span><h3>Kontribusi tercatat</h3><p>Jam kontribusi dan apresiasi relawan tercatat dalam dashboard.</p></article></div></div></section></main>${footer()}</div>`
}
function aboutPage(){
 return `<div class="public-page public-page-blue">${publicHeader()}<main class="public-main"><div class="page-toolbar wide-toolbar"><div><div class="eyebrow">TENTANG PLATFORM</div><h1>Tentang RuangRelawan Tarakan</h1><p>Ruang digital untuk mempertemukan warga Kota Tarakan dengan kesempatan berkontribusi di lingkungan sekitarnya.</p></div></div><div class="content-wrap"><section class="about-intro panel"><div class="about-icon">RR</div><div><h2>Setiap orang punya ruang untuk memberi dampak.</h2><p>RuangRelawan Tarakan merupakan prototipe sistem manajemen kegiatan relawan berbasis web yang membatasi wilayah layanan pada Kota Tarakan, Kalimantan Utara. Platform ini dirancang untuk membantu calon relawan menemukan kegiatan, membantu penyelenggara mengelola pendaftaran, serta mencatat proses pelaksanaan dan kontribusi.</p></div></section><div class="about-grid"><article class="about-card"><span>01</span><h3>Visi</h3><p>Membangun ekosistem relawan yang inklusif, terorganisasi, dan mudah diakses.</p></article><article class="about-card"><span>02</span><h3>Misi</h3><p>Menghubungkan relawan dan organisasi melalui informasi kegiatan yang jelas dan alur pengelolaan yang terstruktur.</p></article><article class="about-card"><span>03</span><h3>Nilai</h3><p>Kolaborasi, kepedulian, transparansi, dan tanggung jawab dalam setiap kontribusi.</p></article></div><section class="contact-panel"><div><div class="eyebrow">HUBUNGI KAMI</div><h2>Ada pertanyaan atau ingin berkolaborasi?</h2><p>Email: ${esc(db.org.email)} · Telepon: ${esc(db.org.phone)}</p></div><button class="btn btn-primary" data-action="donate">Dukung RuangRelawan</button></section></div></main>${footer()}</div>`
}
function infoPage(kicker,title,lead,body){
 return `<div class="public-page public-page-blue">${publicHeader()}<main class="public-main">
  <div class="page-toolbar wide-toolbar"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${lead}</p></div></div>
  <div class="content-wrap info-page-content">${body}</div>
 </main>${footer()}</div>`
}
function volunteerGuidePage(){
 return infoPage("PANDUAN RELAWAN","Mulai Perjalanan Relawanmu","Ikuti langkah sederhana berikut untuk menemukan kegiatan dan mulai berkontribusi.",`
 <div class="guide-grid">
  <article class="guide-card"><b>01</b><h3>Buat akun relawan</h3><p>Daftar menggunakan nama, email, nomor telepon, domisili, minat, dan ketersediaan waktu.</p><button class="text-link" data-action="register">Buat akun →</button></article>
  <article class="guide-card"><b>02</b><h3>Temukan aktivitas</h3><p>Gunakan pencarian dan filter kategori untuk menemukan kegiatan yang sesuai.</p><button class="text-link" data-public="events">Cari aktivitas →</button></article>
  <article class="guide-card"><b>03</b><h3>Kirim pendaftaran</h3><p>Baca detail kegiatan, persyaratan, lokasi, tanggal, dan kuota sebelum mengirim motivasi.</p><button class="text-link" data-public="events">Lihat kegiatan →</button></article>
  <article class="guide-card"><b>04</b><h3>Tunggu verifikasi</h3><p>Penyelenggara akan meninjau pendaftaran dan memperbarui status penerimaan.</p></article>
  <article class="guide-card"><b>05</b><h3>Ikuti kegiatan</h3><p>Jika diterima, hadir sesuai jadwal dan selesaikan tugas yang diberikan.</p></article>
  <article class="guide-card"><b>06</b><h3>Catat kontribusi</h3><p>Jam kontribusi, riwayat kegiatan, dan sertifikat dapat dipantau melalui dashboard relawan.</p></article>
 </div>`)
}
function orgGuidePage(){
 return infoPage("PANDUAN ORGANISASI","Kelola Kegiatan dan Relawan","Panduan bagi penyelenggara untuk mengelola program sosial melalui RuangRelawan.",`
 <div class="guide-grid">
  <article class="guide-card"><b>01</b><h3>Masuk melalui Portal Admin</h3><p>Gunakan akun administrator untuk mengakses halaman pengelolaan yang terpisah dari website publik.</p><button class="text-link" data-action="admin-portal">Buka Portal Admin →</button></article>
  <article class="guide-card"><b>02</b><h3>Lengkapi profil organisasi</h3><p>Perbarui nama organisasi, alamat, email, nomor kontak, dan deskripsi.</p></article>
  <article class="guide-card"><b>03</b><h3>Publikasikan kegiatan</h3><p>Masukkan judul, kategori, tanggal, waktu, lokasi, kuota, keterampilan, dan deskripsi.</p></article>
  <article class="guide-card"><b>04</b><h3>Verifikasi pendaftar</h3><p>Tinjau motivasi calon relawan, kemudian terima atau tolak pendaftaran.</p></article>
  <article class="guide-card"><b>05</b><h3>Atur pelaksanaan</h3><p>Kelola pembagian tugas dan catat kehadiran relawan yang diterima.</p></article>
  <article class="guide-card"><b>06</b><h3>Buat laporan</h3><p>Pantau kontribusi relawan dan ekspor rekap data untuk kebutuhan dokumentasi.</p></article>
 </div>`)
}
function faqPage(){
 return infoPage("PUSAT BANTUAN","Pertanyaan yang Sering Diajukan","Klik setiap pertanyaan untuk membuka jawabannya.",`
 <div class="faq-list">
  <details class="faq-item"><summary>Apakah pendaftaran relawan dikenakan biaya?</summary><p>Dalam prototipe RuangRelawan ini, pendaftaran akun dan pengajuan kegiatan tidak dipungut biaya.</p></details>
  <details class="faq-item"><summary>Bagaimana cara mendaftar kegiatan?</summary><p>Buat akun relawan, buka halaman Cari Aktivitas, pilih kegiatan, baca detailnya, lalu kirim pendaftaran.</p></details>
  <details class="faq-item"><summary>Bagaimana mengetahui status pendaftaran?</summary><p>Masuk ke akun relawan dan buka menu Pendaftaran Saya. Status akan ditampilkan setelah penyelenggara melakukan verifikasi.</p></details>
  <details class="faq-item"><summary>Bagaimana jika pendaftaran saya diterima?</summary><p>Periksa jadwal dan lokasi kegiatan, lalu ikuti arahan penyelenggara. Tugas dan kehadiran dapat dicatat melalui sistem.</p></details>
  <details class="faq-item"><summary>Apakah donasi sudah dapat diproses?</summary><p>Belum. Tombol donasi pada proyek PAS hanya berupa informasi demonstrasi dan belum terhubung dengan payment gateway.</p></details>
  <details class="faq-item"><summary>Bagaimana organisasi mengelola kegiatan?</summary><p>Organisasi dapat menggunakan Portal Admin yang terpisah untuk membuat kegiatan, memverifikasi pendaftar, mengatur tugas, dan membuat laporan.</p><button class="text-link" data-action="admin-portal">Buka Portal Admin →</button></details>
 </div>`)
}
function programsPage(){
 return infoPage("VISI, MISI & PROGRAM","Arah dan Program RuangRelawan","Nilai yang menjadi dasar pengembangan platform dan pengelolaan kegiatan sosial.",`
 <div class="about-grid">
  <article class="about-card"><span>01</span><h3>Visi</h3><p>Membangun ekosistem relawan yang inklusif, terorganisasi, dan mudah diakses.</p></article>
  <article class="about-card"><span>02</span><h3>Misi</h3><p>Menghubungkan relawan dan organisasi melalui informasi kegiatan yang jelas dan alur pengelolaan yang terstruktur.</p></article>
  <article class="about-card"><span>03</span><h3>Nilai</h3><p>Kolaborasi, kepedulian, transparansi, dan tanggung jawab dalam setiap kontribusi.</p></article>
 </div>
 <div class="guide-grid">
  <article class="guide-card"><b>LINGKUNGAN</b><h3>Aksi peduli lingkungan</h3><p>Kegiatan kebersihan, konservasi, dan edukasi lingkungan.</p></article>
  <article class="guide-card"><b>PENDIDIKAN</b><h3>Pendampingan belajar</h3><p>Kelas belajar, literasi, dan kegiatan edukatif bagi masyarakat.</p></article>
  <article class="guide-card"><b>SOSIAL</b><h3>Dukungan masyarakat</h3><p>Distribusi bantuan, kegiatan solidaritas, dan layanan sosial.</p></article>
  <article class="guide-card"><b>KESEHATAN</b><h3>Edukasi kesehatan</h3><p>Pendampingan kegiatan kesehatan dan kampanye hidup sehat.</p></article>
 </div>`)
}
function teamPage(){
 return infoPage("TIM PENGELOLA","Tim RuangRelawan","Proyek ini merupakan prototipe akademik yang dikembangkan untuk menggambarkan alur sistem manajemen kegiatan relawan.",`
 <div class="team-panel panel"><div class="team-avatar">RR</div><div><h2>Tim Pengelola RuangRelawan</h2><p>Dalam implementasi nyata, halaman ini dapat memuat profil pengelola, koordinator program, dan kontak organisasi. Untuk keperluan PAS, data tim ditampilkan sebagai contoh struktur pengelolaan.</p></div></div>
 <div class="guide-grid"><article class="guide-card"><b>ADMIN</b><h3>Administrator</h3><p>Mengelola data kegiatan, pendaftar, relawan, kehadiran, dan laporan.</p></article><article class="guide-card"><b>RELAWAN</b><h3>Anggota relawan</h3><p>Mengisi profil, mendaftar kegiatan, melihat tugas, dan memantau kontribusi.</p></article></div>`)
}
function annualReportsPage(){
 return infoPage("TRANSPARANSI","Laporan Tahunan","Ringkasan informasi dan laporan pada prototipe RuangRelawan.",`
 <div class="report-feature panel"><div><div class="eyebrow">LAPORAN DEMONSTRASI</div><h2>Rekap Aktivitas RuangRelawan</h2><p>Data laporan berasal dari aktivitas yang tersimpan di browser. Administrator dapat mengekspor laporan aktual melalui Portal Admin.</p></div><button class="btn btn-primary" data-action="admin-portal">Buka Laporan Admin →</button></div>
 <div class="guide-grid"><article class="guide-card"><b>DATA</b><h3>Jumlah kegiatan</h3><p>${db.events.length} kegiatan tercatat dalam data demonstrasi.</p></article><article class="guide-card"><b>RELAWAN</b><h3>Pengguna terdaftar</h3><p>${db.users.filter(u=>u.role==="volunteer").length} akun relawan tersedia pada data demonstrasi.</p></article><article class="guide-card"><b>KONTRIBUSI</b><h3>Riwayat kontribusi</h3><p>${db.contributions.length} catatan kontribusi tersimpan.</p></article></div>`)
}
function contactPage(){
 return infoPage("HUBUNGI KAMI","Kontak RuangRelawan","Silakan gunakan informasi kontak organisasi untuk pertanyaan atau kolaborasi.",`
 <div class="contact-page-grid">
  <article class="contact-card"><span>✉</span><h3>Email</h3><p>${esc(db.org.email)}</p><a class="btn btn-outline" href="mailto:${esc(db.org.email)}">Kirim Email</a></article>
  <article class="contact-card"><span>☎</span><h3>Telepon</h3><p>${esc(db.org.phone)}</p><a class="btn btn-outline" href="tel:${esc(db.org.phone.replace(/[^0-9+]/g,""))}">Hubungi</a></article>
  <article class="contact-card"><span>⌖</span><h3>Lokasi</h3><p>${esc(db.org.city)}</p><button class="btn btn-outline" data-action="contact-location">Lihat Informasi Lokasi</button></article>
 </div>
 <div class="contact-panel"><div><div class="eyebrow">INGIN BERKONTRIBUSI?</div><h2>Temukan kegiatan yang sesuai dengan minatmu.</h2><p>Jelajahi daftar aktivitas yang sedang tersedia.</p></div><button class="btn btn-primary" data-public="events">Cari Aktivitas →</button></div>`)
}
function termsPage(){
 return infoPage("INFORMASI PENGGUNA","Syarat dan Ketentuan","Ketentuan penggunaan prototipe RuangRelawan untuk keperluan pembelajaran.",`
 <section class="policy-panel panel"><h2>1. Penggunaan platform</h2><p>Pengguna diharapkan memberikan informasi yang benar ketika membuat akun dan mengirim pendaftaran kegiatan.</p><h2>2. Partisipasi kegiatan</h2><p>Relawan wajib membaca deskripsi, jadwal, lokasi, dan persyaratan kegiatan sebelum mendaftar.</p><h2>3. Tanggung jawab pengguna</h2><p>Pengguna bertanggung jawab menjaga keamanan akun dan menggunakan platform secara sopan serta sesuai tujuan.</p><h2>4. Status prototipe</h2><p>RuangRelawan pada tugas PAS ini menggunakan penyimpanan lokal browser dan data demonstrasi, belum menjadi layanan publik operasional.</p></section>`)
}
function privacyPage(){
 return infoPage("INFORMASI PENGGUNA","Kebijakan Privasi","Penjelasan singkat mengenai pengelolaan data pada prototipe RuangRelawan.",`
 <section class="policy-panel panel"><h2>Data yang disimpan</h2><p>Data nama, email, nomor telepon, domisili, minat, kegiatan, pendaftaran, dan kontribusi disimpan pada LocalStorage browser.</p><h2>Penggunaan data</h2><p>Data digunakan untuk menjalankan simulasi pendaftaran, pengelolaan kegiatan, verifikasi, dan laporan.</p><h2>Batasan keamanan</h2><p>Karena masih berupa prototipe, sistem belum menggunakan server, enkripsi database, atau mekanisme autentikasi produksi. Hindari memasukkan data pribadi sensitif.</p><h2>Penghapusan data</h2><p>Data demonstrasi dapat dihapus melalui pengaturan penyimpanan browser yang digunakan.</p></section>`)
}
function renderPublic(){
 const pages={home:homePage,events:eventsPage,organizations:organizationsPage,issues:issuesPage,how:howPage,
  "volunteer-guide":volunteerGuidePage,"org-guide":orgGuidePage,faq:faqPage,about:aboutPage,
  programs:programsPage,team:teamPage,"annual-reports":annualReportsPage,contact:contactPage,
  terms:termsPage,privacy:privacyPage};
 $("#app").innerHTML=(pages[publicPage]||homePage)();
}

function organizationDetail(id){
 const o=ORGANIZATIONS.find(x=>x.id===id);if(!o)return;
 const img=organizationPhoto(o);
 showModal(o.name,"PROFIL ORGANISASI",`<div class="org-detail">
  <img class="org-detail-photo" src="${img}" alt="Aktivitas ${esc(o.name)}">
  <p class="org-location">⌖ ${esc(o.city)}</p><div class="org-focus">${o.focus.map(f=>`<span>${esc(f)}</span>`).join("")}</div>
  <p>${esc(o.summary)}</p>
  ${mapPanel(o.mapLocation||o.city,"Peta Lokasi Organisasi")}
  <div class="org-detail-stats"><div><strong>${o.activities}</strong><span>Aktivitas</span></div><div><strong>${o.volunteers.toLocaleString("id-ID")}</strong><span>Relawan</span></div><div><strong>${o.hours.toLocaleString("id-ID")}</strong><span>Jam relawan</span></div></div>
  <div class="form-actions"><button class="btn btn-light" data-action="close-modal">Tutup</button><button class="btn btn-primary" data-action="browse-organization-activities" data-focus="${esc(o.focus[0]||"Semua")}">Jelajahi Aktivitas →</button></div>
 </div>`)
}
function showModal(title,kicker,body){
 $("#modalRoot").innerHTML=`<div class="modal-backdrop" id="modalBackdrop"><section class="modal-card" role="dialog" aria-modal="true"><div class="modal-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div><button class="icon-btn" data-action="close-modal">×</button></div><div id="modalBody">${body}</div></section></div>`;
 $("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()})
}
function closeModal(){$("#modalRoot").innerHTML=""}
function eventDetail(id){
 const e=eventById(id);if(!e)return;
 const existing=currentUser?db.applications.find(a=>a.eventId===id&&a.userId===currentUser.id):null;
 const remaining=e.quota-acceptedForEvent(id).length;
 const cta=!currentUser?`<button class="btn btn-primary" data-action="register">Daftar akun untuk mendaftar</button><button class="btn btn-outline" data-action="login">Sudah punya akun? Masuk</button>`:
 currentUser.role==="admin"?`<span class="inline-help">Admin dapat mengelola pendaftaran melalui dashboard.</span>`:
 existing?`<div class="notice">Kamu sudah mengirim pendaftaran untuk kegiatan ini. Status: <strong>${esc(existing.status)}</strong>.</div>`:
 e.status==="Dibuka"&&e.date>=today()&&remaining>0?`<button class="btn btn-primary" data-action="apply-event" data-id="${e.id}">Daftar Kegiatan Ini →</button>`:`<span class="status rejected">Pendaftaran tidak tersedia</span>`;
 showModal("Detail Kegiatan","INFORMASI KEGIATAN",`<span class="card-tag">${esc(e.category)}</span> ${pill(e.status)}<h2 style="font:800 19px Manrope;margin:12px 0 8px">${esc(e.title)}</h2><div class="detail-photo-wrap"><img class="detail-photo" src="${categoryPhoto(e.category)}" alt="${esc(e.title)}"></div><p class="inline-help" style="font-size:9px">${esc(e.description)}</p><div class="form-grid" style="margin-top:15px"><div class="field"><label>Tanggal dan waktu</label><strong>${fmtDate(e.date)} · ${esc(e.time)} WITA</strong></div><div class="field"><label>Lokasi</label><strong>${esc(e.location)}</strong></div><div class="field"><label>Kuota tersedia</label><strong>${Math.max(0,remaining)} dari ${e.quota}</strong></div><div class="field"><label>Penyelenggara</label><strong>${esc(e.organizer||db.org.name)}</strong></div><div class="field full"><label>Keterampilan/minat yang dibutuhkan</label><strong>${esc(e.skills||"Terbuka untuk semua minat")}</strong></div></div>${mapPanel(e.mapLocation||e.location,"Peta Lokasi Kegiatan")}<div class="form-actions">${cta}</div>`)
}
function applyEvent(id){
 if(!currentUser||currentUser.role!=="volunteer"){toast("Masuk menggunakan akun relawan untuk mendaftar.",true);return}
 const e=eventById(id);if(!e)return;
 if(e.status!=="Dibuka"||e.date<today()||acceptedForEvent(id).length>=e.quota)return toast("Pendaftaran kegiatan sudah ditutup atau kuota penuh.",true);
 if(db.applications.some(a=>a.eventId===id&&a.userId===currentUser.id))return toast("Kamu sudah mendaftar pada kegiatan ini.",true);
 showModal("Formulir Pendaftaran Kegiatan","PENDAFTARAN RELAWAN",`<div class="notice">Kegiatan: <strong>${esc(e.title)}</strong><br>${fmtDate(e.date)} · ${esc(e.location)}</div><form id="applyForm"><div class="field"><label>Motivasi mengikuti kegiatan *</label><textarea name="motivation" required minlength="15" maxlength="600" placeholder="Jelaskan alasan dan kontribusi yang ingin kamu berikan..."></textarea></div><label class="checkline"><input type="checkbox" name="agree" required><span>Saya bersedia mengikuti ketentuan dan jadwal kegiatan apabila diterima.</span></label><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Batal</button><button class="btn btn-primary" type="submit">Kirim Pendaftaran</button></div></form>`);
 $("#applyForm").addEventListener("submit",ev=>{ev.preventDefault();const f=new FormData(ev.target);db.applications.push({id:uid("app"),code:code(),eventId:id,userId:currentUser.id,motivation:f.get("motivation").trim(),submittedAt:today(),status:"Menunggu Verifikasi",reviewNote:""});save();closeModal();toast("Pendaftaran kegiatan berhasil dikirim.");renderDash("applications")})
}
function renderAuth(kind="login"){
 authIntent=kind;
 const isRegister=kind==="register";
 $("#app").innerHTML=`<main class="login-page"><div class="login-shell"><aside class="login-aside">${brand()}<div><div class="eyebrow" style="color:#e7ad70">${isRegister?"GABUNG MENJADI RELAWAN":"AREA PENGGUNA"}</div><h1>${isRegister?"Satu langkah kecil untuk perubahan besar.":"Selamat datang kembali."}</h1><p>${isRegister?"Buat akun untuk menemukan kegiatan, mengirim pendaftaran, dan mencatat perjalanan kontribusimu.":"Masuk sebagai relawan untuk mengelola pendaftaran atau sebagai admin untuk mengelola kegiatan."}</p></div><small>RuangRelawan · Prototipe PAS RPL 2026</small></aside><section class="login-panel"><button class="text-link" data-action="home">← Kembali ke halaman publik</button><div class="eyebrow" style="margin-top:28px">${isRegister?"REGISTRASI RELAWAN":"AKSES AKUN"}</div><h2>${isRegister?"Buat Akun Relawan":"Masuk ke RuangRelawan"}</h2><p>${isRegister?"Lengkapi data berikut untuk membuat akun relawan.":"Gunakan akun relawan atau akun administrator."}</p>
 ${isRegister?`<form id="registerForm"><div class="form-grid"><div class="field full"><label>Nama lengkap *</label><input name="name" required maxlength="80"></div><div class="field"><label>Email aktif *</label><input name="email" type="email" required></div><div class="field"><label>Nomor WhatsApp *</label><input name="phone" required maxlength="25"></div><div class="field"><label>Kecamatan domisili *</label><select name="city" required><option value="">Pilih kecamatan</option>${TARAKAN_DISTRICTS.map(d=>`<option>${d}</option>`).join("")}</select></div><div class="field"><label>Ketersediaan *</label><select name="availability" required><option value="">Pilih</option><option>Hari kerja</option><option>Akhir pekan</option><option>Fleksibel</option></select></div><div class="field full"><label>Minat/keterampilan *</label><input name="skills" required placeholder="Contoh: pendidikan, desain, logistik"></div><div class="field"><label>Password *</label><input name="password" type="password" minlength="6" required></div><div class="field"><label>Ulangi password *</label><input name="confirm" type="password" minlength="6" required></div></div><label class="checkline"><input type="checkbox" name="consent" required><span>Saya menyatakan data yang diberikan benar.</span></label><button class="btn btn-primary" style="width:100%" type="submit">Buat Akun →</button></form><p class="inline-help">Sudah punya akun? <button class="text-link" data-action="login">Masuk di sini</button></p>`:
 `<form id="loginForm"><div class="field"><label>Email</label><input type="email" name="email" required placeholder="nama@email.com"></div><div class="field"><label>Password</label><input type="password" name="password" required placeholder="Masukkan password"></div><button class="btn btn-primary" style="width:100%;margin-top:7px" type="submit">Masuk →</button></form><div class="demo-credential"><strong>Akun demo:</strong><br>Admin: admin@ruangrelawan.test / admin123<br>Relawan: relawan@ruangrelawan.test / relawan123</div><p class="inline-help">Belum punya akun relawan? <button class="text-link" data-action="register">Daftar sekarang</button></p>`}
 <div class="form-note">Prototipe ini menyimpan data pada browser. Jangan gunakan password atau data pribadi penting.</div></section></div></main>`
}
const adminMenu=[["dashboard","▦","Dashboard"],["organization","⌂","Profil Organisasi"],["events","◷","Kelola Kegiatan"],["applications","♧","Pendaftar Kegiatan"],["volunteers","♙","Data Relawan"],["tasks","☷","Pembagian Tugas"],["attendance","✓","Kehadiran"],["reports","▤","Laporan"]];
const volMenu=[["dashboard","▦","Dashboard Saya"],["explore","⌕","Cari Kegiatan"],["applications","♧","Pendaftaran Saya"],["myEvents","◷","Kegiatan Saya"],["tasks","☷","Tugas Saya"],["contributions","↗","Riwayat Kontribusi"],["certificates","☆","Apresiasi"],["profile","♙","Profil Saya"]];
const pageTitles={dashboard:"Dashboard",organization:"Profil Organisasi",events:"Kelola Kegiatan",applications:"Pendaftar Kegiatan",volunteers:"Data Relawan",tasks:"Pembagian Tugas",attendance:"Kehadiran",reports:"Laporan",explore:"Cari Kegiatan",myEvents:"Kegiatan Saya",contributions:"Riwayat Kontribusi",certificates:"Apresiasi",profile:"Profil Saya"};
function dashShell(content){
 const isAdmin=currentUser.role==="admin",menu=isAdmin?adminMenu:volMenu;
 return `<div class="dashboard-shell"><aside class="sidebar">${brand()}<div class="sidebar-label">${isAdmin?"PENGELOLAAN ORGANISASI":"MENU RELAWAN"}</div><nav class="side-nav">${menu.map(([id,ic,l])=>`<button data-dash="${id}" class="${dashPage===id?"active":""}"><span>${ic}</span>${l}</button>`).join("")}</nav><div class="sidebar-bottom"><p>${esc(currentUser.name)}<br>${isAdmin?"Administrator / Penyelenggara":"Akun Relawan"}</p><button class="btn btn-outline btn-sm" style="width:100%" data-action="logout">Keluar</button></div></aside><main class="dash-main"><header class="dash-topbar"><div class="breadcrumb">RuangRelawan / <strong>${pageTitles[dashPage]||"Dashboard"}</strong></div><div class="profile-chip"><span class="inline-help">${isAdmin?"Penyelenggara":"Relawan"}</span><span class="profile-avatar">${initials(currentUser.name)}</span><span>${esc(currentUser.name)}</span><button class="btn btn-light btn-sm" data-action="logout">Keluar</button></div></header><section class="dash-content">${content}</section><footer class="dash-footer"><span>RuangRelawan Tarakan · Sistem Manajemen Kegiatan Relawan</span><span>Data prototipe tersimpan di browser ini</span></footer></main></div>`
}
function head(k,t,d,action=""){return `<div class="page-heading"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p>${d}</p></div>${action}</div>`}
function stat(label,value,note,icon){return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></article>`}
function toolbar(placeholder,filter=""){return `<div class="toolbar"><div class="search-box"><input id="dashSearch" placeholder="${placeholder}" value="${esc(search)}"></div>${filter}</div>`}
function adminDashboard(){
 const pending=db.applications.filter(a=>a.status==="Menunggu Verifikasi").length,vols=db.users.filter(u=>u.role==="volunteer").length,active=db.events.filter(e=>e.status==="Dibuka").length,completed=db.tasks.filter(t=>t.status==="Selesai").length;
 const latest=[...db.applications].sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt)).slice(0,5);
 const upcoming=[...db.events].filter(e=>e.date>=today()).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
 return `${head("RINGKASAN ORGANISASI","Dashboard Penyelenggara","Pantau pendaftaran relawan, agenda kegiatan, dan pelaksanaan program.")}<div class="stats-grid">${stat("Pendaftar Menunggu",pending,"Perlu diverifikasi","◷")}${stat("Relawan Terdaftar",vols,"Akun relawan","♧")}${stat("Kegiatan Dibuka",active,"Agenda menerima pendaftar","▦")}${stat("Tugas Selesai",completed,`Dari ${db.tasks.length} tugas tercatat`,"✓")}</div><div class="dash-grid"><section class="panel"><div class="panel-head"><div><h2>Pendaftaran Terbaru</h2><p>Calon relawan yang mendaftar ke kegiatan.</p></div><button class="text-link" data-dash="applications">Kelola →</button></div><div class="table-wrap"><table><thead><tr><th>CALON RELAWAN</th><th>KEGIATAN</th><th>TANGGAL</th><th>STATUS</th></tr></thead><tbody>${latest.length?latest.map(a=>`<tr><td><strong>${esc(userName(a.userId))}</strong></td><td>${esc(eventName(a.eventId))}</td><td>${fmtDate(a.submittedAt)}</td><td>${pill(a.status)}</td></tr>`).join(""):`<tr><td colspan="4">Belum ada pendaftar.</td></tr>`}</tbody></table></div></section><section class="panel"><div class="panel-head"><div><h2>Agenda Mendatang</h2><p>Kegiatan terdekat komunitas.</p></div><button class="text-link" data-dash="events">Lihat →</button></div>${upcoming.length?upcoming.map(e=>`<div style="padding:9px 0;border-bottom:1px solid #edf1f2"><strong style="font-size:8px">${esc(e.title)}</strong><div class="inline-help">${fmtDate(e.date)} · ${acceptedForEvent(e.id).length}/${e.quota} relawan diterima</div></div>`).join(""):`<div class="empty-state">Belum ada agenda.</div>`}</section></div><section class="panel"><div class="panel-head"><div><h2>Alur Kerja Penyelenggara</h2><p>Kelola proses dari publikasi sampai evaluasi kegiatan.</p></div></div><div class="steps-grid"><article class="step-card"><span class="step-num">01</span><h3>Publikasikan kegiatan</h3><p>Buat agenda, tentukan kuota, jadwal, lokasi, dan keterampilan yang dibutuhkan.</p></article><article class="step-card"><span class="step-num">02</span><h3>Seleksi relawan</h3><p>Periksa motivasi pendaftar, lalu terima atau tolak sesuai kebutuhan kegiatan.</p></article><article class="step-card"><span class="step-num">03</span><h3>Kelola pelaksanaan</h3><p>Bagikan tugas, catat kehadiran, verifikasi kontribusi, dan terbitkan apresiasi.</p></article></div></section>`
}
function orgPage(){
 return `${head("IDENTITAS PENYELENGGARA","Profil Organisasi","Informasi organisasi yang ditampilkan pada detail kegiatan.")}<section class="panel"><form id="orgForm"><div class="form-grid"><div class="field full"><label>Nama organisasi *</label><input name="name" value="${esc(db.org.name)}" required></div><div class="field"><label>Email kontak</label><input type="email" name="email" value="${esc(db.org.email)}"></div><div class="field"><label>Nomor kontak</label><input name="phone" value="${esc(db.org.phone)}"></div><div class="field full"><label>Wilayah layanan</label><input name="city" value="Kota Tarakan, Kalimantan Utara" readonly></div><div class="field full"><label>Tentang organisasi</label><textarea name="about">${esc(db.org.about)}</textarea></div></div><div class="form-actions"><button class="btn btn-primary">Simpan Profil Organisasi</button></div></form></section>`
}
function adminEvents(){
 let list=[...db.events].sort((a,b)=>a.date.localeCompare(b.date));
 if(search)list=list.filter(e=>`${e.title} ${e.category} ${e.location}`.toLowerCase().includes(search));
 return `${head("AGENDA ORGANISASI","Kelola Kegiatan","Buat, perbarui, dan atur status publikasi kegiatan.",`<button class="btn btn-primary" data-action="add-event">＋ Buat Kegiatan</button>`)}${toolbar("Cari kegiatan, kategori, atau lokasi...")}<div class="event-admin-grid">${list.length?list.map(e=>`<article class="event-admin-card"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="card-tag">${esc(e.category)}</span>${pill(e.status)}</div><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p><div class="event-meta"><span>▦ &nbsp;${fmtDate(e.date)} · ${esc(e.time)} WITA</span><span>⌖ &nbsp;${esc(e.location)}</span><span>♧ &nbsp;${acceptedForEvent(e.id).length}/${e.quota} relawan diterima</span></div><div class="card-bottom"><button class="action-btn" data-action="edit-event" data-id="${e.id}">Edit</button><button class="action-btn gray" data-action="event-toggle" data-id="${e.id}">${e.status==="Dibuka"?"Tutup":"Buka"} pendaftaran</button></div></article>`).join(""):`<div class="empty-state">Belum ada kegiatan.</div>`}</div>`
}
function adminApplications(){
 let list=[...db.applications].sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt));
 if(search)list=list.filter(a=>`${userName(a.userId)} ${eventName(a.eventId)} ${a.code}`.toLowerCase().includes(search));
 return `${head("SELEKSI RELAWAN","Pendaftar Kegiatan","Tinjau motivasi, keterampilan, dan status setiap pendaftaran.")}${toolbar("Cari nama relawan, kegiatan, atau kode...")}<div class="table-wrap"><table><thead><tr><th>KODE / RELAWAN</th><th>KEGIATAN</th><th>TANGGAL DAFTAR</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${list.length?list.map(a=>`<tr><td><strong>${esc(a.code)}</strong><br><small>${esc(userName(a.userId))}</small></td><td>${esc(eventName(a.eventId))}</td><td>${fmtDate(a.submittedAt)}</td><td>${pill(a.status)}</td><td><div class="action-group"><button class="action-btn" data-action="view-application" data-id="${a.id}">Detail</button>${a.status==="Menunggu Verifikasi"?`<button class="action-btn" data-action="accept-application" data-id="${a.id}">Terima</button><button class="action-btn danger" data-action="reject-application" data-id="${a.id}">Tolak</button>`:""}</div></td></tr>`).join(""):`<tr><td colspan="5"><div class="empty-state">Tidak ada pendaftaran yang sesuai.</div></td></tr>`}</tbody></table></div>`
}
function volunteersPage(){
 let list=db.users.filter(u=>u.role==="volunteer");
 if(search)list=list.filter(u=>`${u.name} ${u.email} ${u.city} ${(u.skills||[]).join(" ")}`.toLowerCase().includes(search));
 return `${head("ANGGOTA KOMUNITAS","Data Relawan","Daftar akun relawan yang terdaftar pada RuangRelawan.")}${toolbar("Cari nama, email, domisili, atau keterampilan...")}<div class="table-wrap"><table><thead><tr><th>RELAWAN</th><th>KONTAK</th><th>DOMISILI</th><th>KETERAMPILAN</th><th>BERGABUNG</th></tr></thead><tbody>${list.map(u=>`<tr><td><div class="person-cell"><span class="person-avatar">${initials(u.name)}</span><div><strong>${esc(u.name)}</strong><small>${esc(u.id)}</small></div></div></td><td>${esc(u.email)}<br><small>${esc(u.phone)}</small></td><td>${esc(u.city)}</td><td>${esc((u.skills||[]).join(", "))}</td><td>${fmtDate(u.joinedAt)}</td></tr>`).join("")||`<tr><td colspan="5">Belum ada relawan.</td></tr>`}</tbody></table></div>`
}
function tasksPage(isAdmin){
 let list=isAdmin?[...db.tasks]:myTasks();
 if(search)list=list.filter(t=>`${t.title} ${eventName(t.eventId)} ${userName(t.userId)}`.toLowerCase().includes(search));
 return `${head(isAdmin?"KOORDINASI PELAKSANAAN":"TANGGUNG JAWAB KEGIATAN",isAdmin?"Pembagian Tugas":"Tugas Saya",isAdmin?"Bagikan tugas kepada relawan yang telah diterima pada kegiatan.":"Pantau tugas yang diberikan oleh penyelenggara.")}${isAdmin?`<div class="form-actions" style="margin:0 0 12px"><button class="btn btn-primary" data-action="add-task">＋ Bagikan Tugas</button></div>`:""}${toolbar("Cari tugas, kegiatan, atau relawan...")}<div class="table-wrap"><table><thead><tr><th>TUGAS</th><th>KEGIATAN</th><th>RELAWAN</th><th>TENGGAT</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${list.length?list.map(t=>`<tr><td><strong>${esc(t.title)}</strong><br><small>${esc(t.notes)}</small></td><td>${esc(eventName(t.eventId))}</td><td>${esc(userName(t.userId))}</td><td>${fmtDate(t.dueDate)}</td><td>${pill(t.status)}</td><td><div class="action-group">${isAdmin?(t.status==="Menunggu Verifikasi"?`<button class="action-btn" data-action="verify-task" data-id="${t.id}">Verifikasi</button>`:t.status==="Selesai"?`<span class="inline-help">Selesai</span>`:`<span class="inline-help">Menunggu relawan</span>`):(t.status==="Belum Dimulai"?`<button class="action-btn" data-action="task-start" data-id="${t.id}">Mulai</button>`:t.status==="Dalam Proses"?`<button class="action-btn" data-action="task-submit" data-id="${t.id}">Ajukan Selesai</button>`:"<span class='inline-help'>Menunggu admin</span>")}</div></td></tr>`).join(""):`<tr><td colspan="6"><div class="empty-state">Belum ada tugas.</div></td></tr>`}</tbody></table></div>`
}
function attendancePage(){
 const events=db.events.filter(e=>db.applications.some(a=>a.eventId===e.id&&a.status==="Diterima"));
 return `${head("PEMANTAUAN PARTISIPASI","Kehadiran Relawan","Catat kehadiran relawan yang diterima pada setiap kegiatan.")}${events.length?events.map(e=>{const accepted=acceptedForEvent(e.id);return `<section class="panel" style="margin-bottom:12px"><div class="panel-head"><div><h2>${esc(e.title)}</h2><p>${fmtDate(e.date)} · ${esc(e.location)}</p></div></div><div class="table-wrap"><table><thead><tr><th>NAMA RELAWAN</th><th>STATUS KEHADIRAN</th><th>PERBARUI</th><th>SERTIFIKAT</th></tr></thead><tbody>${accepted.map(a=>{const v=userById(a.userId),rec=db.attendance.find(x=>x.eventId===e.id&&x.userId===a.userId),cert=db.certificates.find(x=>x.eventId===e.id&&x.userId===a.userId);return `<tr><td><strong>${esc(v?.name||"—")}</strong></td><td>${rec?pill(rec.status):`<span class="status pending">Belum Dicatat</span>`}</td><td><div class="action-group"><button class="action-btn" data-action="attendance" data-event="${e.id}" data-user="${a.userId}" data-status="Hadir">Hadir</button><button class="action-btn danger" data-action="attendance" data-event="${e.id}" data-user="${a.userId}" data-status="Tidak Hadir">Tidak hadir</button></div></td><td>${cert?`<span class="status accepted">Terbit</span>`:rec?.status==="Hadir"?`<button class="action-btn" data-action="issue-certificate" data-event="${e.id}" data-user="${a.userId}">Terbitkan</button>`:`<span class="inline-help">Belum memenuhi</span>`}</td></tr>`}).join("")}</tbody></table></div></section>`}).join(""):`<div class="empty-state">Belum ada relawan diterima pada kegiatan.</div>`}`
}
function contributionsPage(isAdmin){
 let list=isAdmin?db.contributions:myContributions();
 if(search)list=list.filter(c=>`${c.activity} ${eventName(c.eventId)} ${userName(c.userId)}`.toLowerCase().includes(search));
 const hours=list.reduce((s,c)=>s+Number(c.hours||0),0);
 return `${head("JEJAK KONTRIBUSI",isAdmin?"Riwayat Kontribusi":"Riwayat Kontribusi Saya","Catatan aktivitas dan jam kontribusi yang telah diverifikasi.")}${!isAdmin?`<div class="stats-grid">${stat("Aktivitas Selesai",list.length,"Kontribusi tercatat","↗")}${stat("Total Jam",hours,"Jam kontribusi terverifikasi","◷")}${stat("Kegiatan Diikuti",new Set(list.map(c=>c.eventId)).size,"Kegiatan dengan kontribusi","▦")}${stat("Sertifikat",db.certificates.filter(c=>c.userId===currentUser.id).length,"Apresiasi diterbitkan","☆")}</div>`:""}${toolbar("Cari aktivitas, kegiatan, atau relawan...",isAdmin?`<button class="btn btn-outline btn-sm" data-action="export-csv">↓ Ekspor CSV</button>`:"")}<div class="table-wrap"><table><thead><tr><th>TANGGAL</th>${isAdmin?"<th>RELAWAN</th>":""}<th>KEGIATAN</th><th>AKTIVITAS</th><th>DURASI</th><th>CATATAN</th></tr></thead><tbody>${list.length?list.map(c=>`<tr><td>${fmtDate(c.date)}</td>${isAdmin?`<td><strong>${esc(userName(c.userId))}</strong></td>`:""}<td>${esc(eventName(c.eventId))}</td><td>${esc(c.activity)}</td><td>${c.hours} jam</td><td>${esc(c.note||"—")}</td></tr>`).join(""):`<tr><td colspan="${isAdmin?6:5}"><div class="empty-state">Belum ada riwayat kontribusi.</div></td></tr>`}</tbody></table></div>`
}
function myApplicationsPage(){
 let list=myApplications().sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt));
 return `${head("STATUS PENDAFTARAN","Pendaftaran Saya","Pantau proses seleksi pada setiap kegiatan yang kamu ikuti.")}<div class="table-wrap"><table><thead><tr><th>KODE</th><th>KEGIATAN</th><th>TANGGAL DAFTAR</th><th>STATUS</th><th>CATATAN ADMIN</th></tr></thead><tbody>${list.length?list.map(a=>`<tr><td><strong>${esc(a.code)}</strong></td><td>${esc(eventName(a.eventId))}</td><td>${fmtDate(a.submittedAt)}</td><td>${pill(a.status)}</td><td>${esc(a.reviewNote||"Belum ada catatan.")}</td></tr>`).join(""):`<tr><td colspan="5"><div class="empty-state">Kamu belum mendaftar kegiatan. <button class="text-link" data-dash="explore">Cari kegiatan</button></div></td></tr>`}</tbody></table></div>`
}
function myEventsPage(){
 const apps=myAccepted();
 return `${head("AGENDA RELAWAN","Kegiatan Saya","Daftar kegiatan yang pendaftarannya telah diterima.")}<div class="card-grid">${apps.length?apps.map(a=>{const e=eventById(a.eventId);if(!e)return "";return `<article class="event-card"><span class="card-tag">${esc(e.category)}</span>${pill(a.status)}<h3>${esc(e.title)}</h3><p>${esc(e.description)}</p><div class="event-meta"><span>▦ &nbsp;${fmtDate(e.date)} · ${esc(e.time)}</span><span>⌖ &nbsp;${esc(e.location)}</span></div><div class="card-bottom"><small>Terdaftar sebagai peserta</small><button class="btn btn-outline btn-sm" data-action="my-event-detail" data-id="${e.id}">Lihat detail</button></div></article>`}).join(""):`<div class="empty-state"><strong>Belum ada kegiatan yang diterima</strong>Jelajahi kegiatan dan kirim pendaftaran.</div>`}</div>`
}
function exploreDash(){
 let list=openEvents();
 if(search)list=list.filter(e=>`${e.title} ${e.category} ${e.location}`.toLowerCase().includes(search));
 if(categoryFilter!=="Semua")list=list.filter(e=>e.category===categoryFilter);
 return `${head("TEMUKAN KESEMPATAN","Cari Kegiatan Relawan","Pilih kegiatan yang sesuai minat, keterampilan, dan ketersediaanmu.")}${toolbar("Cari kegiatan atau lokasi...",`<select id="categoryFilter"><option>Semua</option>${["Lingkungan","Pendidikan","Sosial","Kesehatan","Lainnya"].map(c=>`<option ${categoryFilter===c?"selected":""}>${c}</option>`).join("")}</select>`)}<div class="card-grid">${list.length?list.map(e=>eventCard(e)).join(""):`<div class="empty-state">Tidak ada kegiatan yang cocok.</div>`}</div>`
}
function certificatesPage(){
 const list=db.certificates.filter(c=>c.userId===currentUser.id);
 return `${head("APRESIASI RELAWAN","Sertifikat dan Apresiasi","Sertifikat diterbitkan penyelenggara setelah kehadiran relawan tercatat.")}<div class="card-grid">${list.length?list.map(c=>`<article class="event-card"><span class="card-tag">SERTIFIKAT RELAWAN</span><h3>${esc(eventName(c.eventId))}</h3><p>Terima kasih atas waktu dan kontribusimu. Sertifikat ini merupakan catatan apresiasi dari penyelenggara.</p><div class="event-meta"><span>Nomor: ${esc(c.number)}</span><span>Diterbitkan: ${fmtDate(c.issuedAt)}</span></div><div class="card-bottom"><small>Apresiasi kegiatan</small><button class="btn btn-outline btn-sm" data-action="print-certificate" data-id="${c.id}">Cetak / Simpan</button></div></article>`).join(""):`<div class="empty-state"><strong>Belum ada sertifikat</strong>Sertifikat akan muncul setelah admin mencatat kehadiran dan menerbitkan apresiasi.</div>`}</div>`
}
function profilePage(){
 return `${head("PENGATURAN AKUN","Profil Saya","Perbarui informasi kontak, domisili, dan keterampilan.")}<section class="panel"><form id="profileForm"><div class="form-grid"><div class="field"><label>Nama lengkap *</label><input name="name" required value="${esc(currentUser.name)}"></div><div class="field"><label>Email</label><input value="${esc(currentUser.email)}" disabled></div><div class="field"><label>Nomor telepon *</label><input name="phone" required value="${esc(currentUser.phone||"")}"></div><div class="field"><label>Kecamatan domisili *</label><select name="city" required>${TARAKAN_DISTRICTS.map(d=>`<option ${currentUser.city===d?"selected":""}>${d}</option>`).join("")}</select></div><div class="field"><label>Ketersediaan</label><select name="availability"><option ${currentUser.availability==="Hari kerja"?"selected":""}>Hari kerja</option><option ${currentUser.availability==="Akhir pekan"?"selected":""}>Akhir pekan</option><option ${currentUser.availability==="Fleksibel"?"selected":""}>Fleksibel</option></select></div><div class="field"><label>Minat/keterampilan *</label><input name="skills" required value="${esc((currentUser.skills||[]).join(", "))}"></div></div><div class="form-actions"><button class="btn btn-primary">Simpan Perubahan</button></div></form></section>`
}
function reportsPage(){
 const pending=db.applications.filter(a=>a.status==="Menunggu Verifikasi").length,accepted=db.applications.filter(a=>a.status==="Diterima").length,rejected=db.applications.filter(a=>a.status==="Ditolak").length,totalHours=db.contributions.reduce((s,c)=>s+Number(c.hours||0),0),done=db.tasks.filter(t=>t.status==="Selesai").length;
 const cats=["Lingkungan","Pendidikan","Sosial","Kesehatan","Lainnya"].map(cat=>({cat,n:db.events.filter(e=>e.category===cat).length})),max=Math.max(1,...cats.map(x=>x.n));
 return `${head("MONITORING & EVALUASI","Laporan Organisasi","Ringkasan pendaftaran, kegiatan, pelaksanaan tugas, dan kontribusi.")}<div class="stats-grid">${stat("Menunggu",pending,"Pendaftaran belum diputuskan","◷")}${stat("Diterima",accepted,"Pendaftaran diterima","✓")}${stat("Ditolak",rejected,"Pendaftaran ditolak","×")}${stat("Total Jam Kontribusi",totalHours,"Jam terverifikasi","↗")}</div><div class="dash-grid"><section class="panel"><div class="panel-head"><div><h2>Kegiatan berdasarkan kategori</h2><p>Jumlah agenda pada setiap kategori.</p></div></div><div class="bar-list">${cats.map(x=>`<div class="bar-item"><span>${x.cat}</span><div class="bar-track"><div class="bar-fill" style="width:${x.n/max*100}%"></div></div><strong>${x.n}</strong></div>`).join("")}</div></section><section class="panel"><div class="panel-head"><div><h2>Penyelesaian tugas</h2><p>Progres tugas yang dibagikan.</p></div></div><div style="font:800 29px Manrope;margin:12px 0">${db.tasks.length?Math.round(done/db.tasks.length*100):0}%</div><div class="inline-help">${done} dari ${db.tasks.length} tugas telah selesai diverifikasi.</div><div class="bar-track" style="margin-top:12px"><div class="bar-fill" style="width:${db.tasks.length?done/db.tasks.length*100:0}%"></div></div></section></div><div class="form-actions"><button class="btn btn-outline" data-action="export-csv">↓ Ekspor Riwayat Kontribusi CSV</button></div>`
}
function volunteerDashboard(){
 const pending=myApplications().filter(a=>a.status==="Menunggu Verifikasi").length,accepted=myAccepted().length,hours=myContributions().reduce((s,c)=>s+Number(c.hours||0),0),taskCount=myTasks().filter(t=>t.status!=="Selesai").length;
 const rec=openEvents().filter(e=>!db.applications.some(a=>a.eventId===e.id&&a.userId===currentUser.id)).slice(0,3);
 return `${head("RUANG KONTRIBUSIMU",`Halo, ${esc(currentUser.name.split(" ")[0])}!`,"Pantau pendaftaran, kegiatan, dan kontribusi yang telah kamu lakukan.")}<div class="stats-grid">${stat("Menunggu Verifikasi",pending,"Pendaftaran sedang ditinjau","◷")}${stat("Kegiatan Diterima",accepted,"Kegiatan yang dapat diikuti","♧")}${stat("Tugas Aktif",taskCount,"Tugas belum selesai","☷")}${stat("Jam Kontribusi",hours,"Jam yang telah diverifikasi","↗")}</div><div class="dash-grid"><section class="panel"><div class="panel-head"><div><h2>Status Pendaftaran Terbaru</h2><p>Perkembangan pendaftaran kegiatanmu.</p></div><button class="text-link" data-dash="applications">Lihat semua →</button></div><div class="table-wrap"><table><thead><tr><th>KEGIATAN</th><th>TANGGAL</th><th>STATUS</th></tr></thead><tbody>${myApplications().slice(-4).reverse().map(a=>`<tr><td><strong>${esc(eventName(a.eventId))}</strong><br><small>${esc(a.code)}</small></td><td>${fmtDate(a.submittedAt)}</td><td>${pill(a.status)}</td></tr>`).join("")||`<tr><td colspan="3">Belum ada pendaftaran.</td></tr>`}</tbody></table></div></section><section class="panel"><div class="panel-head"><div><h2>Profil Relawan</h2><p>Informasi singkat akunmu.</p></div><button class="text-link" data-dash="profile">Edit →</button></div><div class="person-cell"><span class="person-avatar">${initials(currentUser.name)}</span><div><strong>${esc(currentUser.name)}</strong><small>${esc(currentUser.email)}</small></div></div><p class="inline-help">Minat: ${esc((currentUser.skills||[]).join(", "))}<br>Domisili: ${esc(currentUser.city||"Belum diisi")}<br>Ketersediaan: ${esc(currentUser.availability||"Belum diisi")}</p></section></div><section class="panel"><div class="panel-head"><div><h2>Rekomendasi Kegiatan</h2><p>Temukan kegiatan yang sedang dibuka.</p></div><button class="text-link" data-dash="explore">Jelajahi semua →</button></div><div class="card-grid">${rec.length?rec.map(e=>eventCard(e)).join(""):`<div class="empty-state">Belum ada rekomendasi kegiatan.</div>`}</div></section>`
}
function renderDash(page=dashPage){
 dashPage=page;
 const admin=currentUser.role==="admin";
 const pages=admin?{dashboard:adminDashboard,organization:orgPage,events:adminEvents,applications:adminApplications,volunteers:volunteersPage,tasks:()=>tasksPage(true),attendance:attendancePage,reports:reportsPage}:{dashboard:volunteerDashboard,explore:exploreDash,applications:myApplicationsPage,myEvents:myEventsPage,tasks:()=>tasksPage(false),contributions:()=>contributionsPage(false),certificates:certificatesPage,profile:profilePage};
 $("#app").innerHTML=dashShell((pages[page]||pages.dashboard)());
}
function addEventModal(editId=null){
 const e=editId?eventById(editId):null;
 showModal(e?"Edit Kegiatan":"Buat Kegiatan","FORM KEGIATAN",`<form id="eventForm"><div class="form-grid"><div class="field full"><label>Nama kegiatan *</label><input name="title" required maxlength="100" value="${esc(e?.title||"")}"></div><div class="field"><label>Kategori *</label><select name="category" required><option value="">Pilih kategori</option>${["Lingkungan","Pendidikan","Sosial","Kesehatan","Lainnya"].map(c=>`<option ${e?.category===c?"selected":""}>${c}</option>`).join("")}</select></div><div class="field"><label>Tanggal *</label><input name="date" type="date" min="${today()}" required value="${esc(e?.date||"")}"></div><div class="field"><label>Waktu *</label><input name="time" type="time" required value="${esc(e?.time||"")}"></div><div class="field"><label>Kuota relawan *</label><input name="quota" type="number" min="1" max="500" required value="${e?.quota||20}"></div><div class="field full"><label>Lokasi kegiatan di Kota Tarakan *</label><select name="location" id="publicEventLocation" required><option value="">Pilih lokasi kegiatan</option>${TARAKAN_LOCATIONS.map(loc=>`<option ${e?.location===loc?"selected":""}>${esc(loc)}</option>`).join("")}</select></div><div class="field full"><label>Alamat atau patokan lokasi lebih detail (opsional)</label><input name="mapLocation" id="publicEventMapLocation" value="${esc(e?.mapLocation||"")}" placeholder="Contoh: dekat gerbang utama Pantai Amal"></div><div class="field full"><div id="publicEventMapPreview">${(e?.location||"")?mapPanel(e?.mapLocation||e?.location,"Pratinjau Peta Kegiatan"):`<div class="map-empty-state">Pilih lokasi untuk melihat pratinjau peta.</div>`}</div></div><div class="field full"><label>Keterampilan yang dibutuhkan</label><input name="skills" value="${esc(e?.skills||"")}"></div><div class="field full"><label>Deskripsi *</label><textarea name="description" required>${esc(e?.description||"")}</textarea></div></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Batal</button><button class="btn btn-primary">Simpan Kegiatan</button></div></form>`);
 const updatePublicMapPreview=()=>{const loc=$("#publicEventMapLocation")?.value.trim()||$("#publicEventLocation")?.value||"";const host=$("#publicEventMapPreview");if(host)host.innerHTML=loc?mapPanel(loc,"Pratinjau Peta Kegiatan"):"<div class=\"map-empty-state\">Pilih lokasi untuk melihat pratinjau peta.</div>"};
 ["#publicEventLocation","#publicEventMapLocation"].forEach(sel=>$(sel)?.addEventListener("change",updatePublicMapPreview));
 $("#eventForm").addEventListener("submit",ev=>{ev.preventDefault();const f=new FormData(ev.target);const obj={title:f.get("title").trim(),category:f.get("category"),date:f.get("date"),time:f.get("time"),quota:Number(f.get("quota")),location:f.get("location").trim(),mapLocation:String(f.get("mapLocation")||"").trim(),skills:f.get("skills").trim(),description:f.get("description").trim(),organizer:db.org.name};if(!obj.title||!obj.date||obj.quota<1)return toast("Periksa kembali data kegiatan.",true);if(e){Object.assign(e,obj)}else db.events.push({id:uid("evt"),...obj,status:"Dibuka",createdAt:today()});save();closeModal();renderDash("events");toast(e?"Kegiatan berhasil diperbarui.":"Kegiatan berhasil dipublikasikan.")})
}
function viewApplication(id){
 const a=appById(id);if(!a)return;
 showModal("Detail Pendaftaran","SELEKSI RELAWAN",`<div class="notice">Kode: <strong>${esc(a.code)}</strong> · ${pill(a.status)}</div><div class="form-grid"><div class="field"><label>Nama relawan</label><strong>${esc(userName(a.userId))}</strong></div><div class="field"><label>Kegiatan</label><strong>${esc(eventName(a.eventId))}</strong></div><div class="field"><label>Tanggal daftar</label><strong>${fmtDate(a.submittedAt)}</strong></div><div class="field"><label>Email</label><strong>${esc(userById(a.userId)?.email||"")}</strong></div><div class="field full"><label>Motivasi</label><p class="inline-help">${esc(a.motivation)}</p></div><div class="field full"><label>Catatan admin</label><p class="inline-help">${esc(a.reviewNote||"Belum ada catatan.")}</p></div></div><div class="form-actions"><button class="btn btn-light" data-action="close-modal">Tutup</button>${a.status==="Menunggu Verifikasi"?`<button class="btn btn-primary" data-action="accept-application" data-id="${a.id}">Terima</button><button class="btn btn-danger" data-action="reject-application" data-id="${a.id}">Tolak</button>`:""}</div>`)
}
function acceptApplication(id){
 const a=appById(id);if(!a||a.status!=="Menunggu Verifikasi")return;
 const e=eventById(a.eventId);if(!e)return toast("Kegiatan tidak ditemukan.",true);
 if(acceptedForEvent(e.id).length>=e.quota)return toast("Kuota kegiatan sudah penuh. Pendaftaran tidak dapat diterima.",true);
 a.status="Diterima";a.reviewNote="Pendaftaran diterima oleh penyelenggara.";save();closeModal();renderDash("applications");toast("Relawan berhasil diterima.")
}
function rejectApplication(id){
 const a=appById(id);if(!a||a.status!=="Menunggu Verifikasi")return;
 showModal("Tolak Pendaftaran","KONFIRMASI SELEKSI",`<form id="rejectForm"><div class="field"><label>Catatan penolakan *</label><textarea name="note" required minlength="5" maxlength="300" placeholder="Tuliskan alasan dengan sopan..."></textarea></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Batal</button><button class="btn btn-danger">Konfirmasi Penolakan</button></div></form>`);
 $("#rejectForm").addEventListener("submit",ev=>{ev.preventDefault();a.status="Ditolak";a.reviewNote=new FormData(ev.target).get("note").trim();save();closeModal();renderDash("applications");toast("Status pendaftaran diperbarui.")})
}
function addTaskModal(){
 const accepted=db.applications.filter(a=>a.status==="Diterima");
 if(!accepted.length)return toast("Belum ada relawan yang diterima.",true);
 showModal("Bagikan Tugas","PENUGASAN RELAWAN",`<form id="taskForm"><div class="form-grid"><div class="field full"><label>Nama tugas *</label><input name="title" required></div><div class="field"><label>Kegiatan *</label><select name="eventId" id="taskEvent" required>${[...new Set(accepted.map(a=>a.eventId))].map(id=>`<option value="${id}">${esc(eventName(id))}</option>`).join("")}</select></div><div class="field"><label>Relawan *</label><select name="userId" id="taskUser" required></select></div><div class="field"><label>Tenggat *</label><input name="dueDate" type="date" min="${today()}" required></div><div class="field full"><label>Catatan tugas</label><textarea name="notes"></textarea></div></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Batal</button><button class="btn btn-primary">Bagikan Tugas</button></div></form>`);
 const es=$("#taskEvent"),us=$("#taskUser");
 function fill(){const apps=accepted.filter(a=>a.eventId===es.value);us.innerHTML=apps.map(a=>`<option value="${a.userId}">${esc(userName(a.userId))}</option>`).join("")}
 es.addEventListener("change",fill);fill();
 $("#taskForm").addEventListener("submit",ev=>{ev.preventDefault();const f=new FormData(ev.target);db.tasks.push({id:uid("task"),eventId:f.get("eventId"),userId:f.get("userId"),title:f.get("title").trim(),dueDate:f.get("dueDate"),status:"Belum Dimulai",notes:f.get("notes").trim()});save();closeModal();renderDash("tasks");toast("Tugas berhasil dibagikan kepada relawan.")})
}
function verifyTask(id){
 const t=taskById(id);if(!t||t.status!=="Menunggu Verifikasi")return;
 showModal("Verifikasi Penyelesaian Tugas","KONTRIBUSI RELAWAN",`<div class="notice">Tugas: <strong>${esc(t.title)}</strong><br>Relawan: ${esc(userName(t.userId))}<br>Kegiatan: ${esc(eventName(t.eventId))}</div><form id="verifyTaskForm"><div class="form-grid"><div class="field"><label>Jam kontribusi *</label><input name="hours" type="number" min="0.5" max="24" step="0.5" value="2" required></div><div class="field"><label>Tanggal kontribusi *</label><input name="date" type="date" value="${today()}" required></div><div class="field full"><label>Catatan</label><textarea name="note"></textarea></div></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Batal</button><button class="btn btn-primary">Verifikasi dan Catat</button></div></form>`);
 $("#verifyTaskForm").addEventListener("submit",ev=>{ev.preventDefault();const f=new FormData(ev.target),hours=Number(f.get("hours"));if(hours<=0||hours>24)return toast("Jam kontribusi harus lebih dari 0 dan maksimal 24.",true);t.status="Selesai";db.contributions.push({id:uid("con"),taskId:t.id,eventId:t.eventId,userId:t.userId,activity:t.title,date:f.get("date"),hours,note:f.get("note").trim()||"Tugas telah diverifikasi penyelenggara."});save();closeModal();renderDash("tasks");toast("Tugas diverifikasi dan jam kontribusi dicatat.")})
}
function attendance(eventId,userId,status){
 let r=db.attendance.find(x=>x.eventId===eventId&&x.userId===userId);
 if(r){r.status=status;r.date=eventById(eventId)?.date||today()}else db.attendance.push({id:uid("att"),eventId,userId,date:eventById(eventId)?.date||today(),status});
 save();renderDash("attendance");toast("Kehadiran berhasil diperbarui.")
}
function issueCertificate(eventId,userId){
 const a=db.attendance.find(x=>x.eventId===eventId&&x.userId===userId);
 if(!a||a.status!=="Hadir")return toast("Sertifikat hanya dapat diterbitkan untuk relawan yang hadir.",true);
 if(db.certificates.some(c=>c.eventId===eventId&&c.userId===userId))return toast("Sertifikat sudah diterbitkan.");
 db.certificates.push({id:uid("cert"),eventId,userId,number:`RR-CERT-${Date.now().toString().slice(-7)}`,issuedAt:today()});
 save();renderDash("attendance");toast("Sertifikat apresiasi berhasil diterbitkan.")
}
function printCertificate(id){
 const c=db.certificates.find(x=>x.id===id);if(!c)return;
 const u=userById(c.userId),e=eventById(c.eventId);
 const w=window.open("","_blank");if(!w)return toast("Izinkan pop-up browser untuk mencetak sertifikat.",true);
 w.document.write(`<!doctype html><html><head><title>Sertifikat Relawan</title><style>body{font-family:Georgia,serif;background:#f4f7f6;padding:35px;color:#173a43}.cert{border:9px double #147c75;background:white;padding:55px;text-align:center;max-width:850px;margin:20px auto}.small{letter-spacing:4px;font:12px Arial;color:#147c75}.name{font-size:38px;margin:25px 0;color:#147c75}.event{font-size:22px;margin:18px}.number{font:12px Arial;color:#778}</style></head><body><div class="cert"><div class="small">RUANGRELAWAN · APRESIASI KONTRIBUSI</div><h1>SERTIFIKAT PENGHARGAAN</h1><p>Diberikan kepada</p><div class="name">${esc(u?.name)}</div><p>Atas partisipasi dan kontribusi sebagai relawan dalam kegiatan</p><div class="event">${esc(e?.title)}</div><p>Diterbitkan pada ${fmtDate(c.issuedAt)}</p><p class="number">${esc(c.number)}</p><br><p>RuangRelawan</p></div><script>window.print()<\\/script></body></html>`);w.document.close()
}
function exportCsv(){
 const rows=[["Tanggal","Relawan","Kegiatan","Aktivitas","Jam","Catatan"],...db.contributions.map(c=>[c.date,userName(c.userId),eventName(c.eventId),c.activity,c.hours,c.note||""])];
 const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
 const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="laporan-kontribusi-ruangrelawan.csv";a.click();URL.revokeObjectURL(url);toast("Ekspor CSV berhasil disiapkan.")
}
function handleAction(a,el){
 const id=el.dataset.id;
 if(a==="home"){mode="public";publicPage="home";renderPublic();return}
 if(a==="admin-portal"){window.location.href="admin.html";return}
 if(a==="browse-organization-activities"){closeModal();publicPage="events";search="";const focus=el.dataset.focus||"Semua";categoryFilter=["Lingkungan","Pendidikan","Sosial","Kesehatan","Lainnya"].includes(focus)?focus:"Semua";renderPublic();return}
 if(a==="contact-location"){showModal("Lokasi RuangRelawan","INFORMASI KONTAK",`<p class="inline-help">${esc(db.org.city)}</p>${mapPanel(db.org.city,"Peta Kota Tarakan")}<div class="notice">Lokasi ini menunjukkan wilayah Kota Tarakan, bukan alamat kantor yang terverifikasi.</div><div class="form-actions"><button class="btn btn-primary" data-action="close-modal">Tutup</button><button class="btn btn-outline" data-action="admin-portal">Buka Portal Admin</button></div>`);return}
 if(a==="toggle-mobile-menu"){const menu=$("#mobileMenu"),btn=el;if(menu){menu.classList.toggle("open");btn.setAttribute("aria-expanded",menu.classList.contains("open")?"true":"false")}return}
 if(a==="organization-detail")return organizationDetail(id);
 if(a==="browse-activities"){closeModal();publicPage="events";search="";categoryFilter="Semua";renderPublic();return}
 if(a==="donate"){showModal("Dukung RuangRelawan","DUKUNG GERAKAN KEBAIKAN",`<div class="donate-demo"><div class="donate-demo-icon">♡</div><h3>Terima kasih sudah ingin mendukung!</h3><p>Menu donasi ini merupakan bagian dari prototipe tampilan. Sistem belum terhubung dengan pembayaran atau pengumpulan dana sungguhan.</p><div class="notice">Untuk demonstrasi PAS, tombol ini menampilkan informasi dan tidak memproses transaksi.</div><div class="form-actions"><button class="btn btn-light" data-action="close-modal">Tutup</button><button class="btn btn-primary" data-action="browse-activities">Lihat Aktivitas Sosial →</button></div></div>`);return}
 if(a==="login")return renderAuth("login");
 if(a==="register")return renderAuth("register");
 if(a==="logout"){currentUser=null;mode="public";publicPage="home";dashPage="dashboard";renderPublic();toast("Kamu telah keluar.");return}
 if(a==="open-dashboard"){return renderDash("dashboard")}
 if(a==="close-modal")return closeModal();
 if(a==="event-detail")return eventDetail(id);
 if(a==="apply-event")return applyEvent(id);
 if(a==="view-application")return viewApplication(id);
 if(a==="accept-application")return acceptApplication(id);
 if(a==="reject-application")return rejectApplication(id);
 if(a==="add-event")return addEventModal();
 if(a==="edit-event")return addEventModal(id);
 if(a==="event-toggle"){const e=eventById(id);if(e){e.status=e.status==="Dibuka"?"Ditutup":"Dibuka";save();renderDash("events");toast("Status kegiatan diperbarui.")}return}
 if(a==="add-task")return addTaskModal();
 if(a==="task-start"){const t=taskById(id);if(t&&t.status==="Belum Dimulai"){t.status="Dalam Proses";save();renderDash("tasks");toast("Tugas dimulai.")}return}
 if(a==="task-submit"){const t=taskById(id);if(t&&t.status==="Dalam Proses"){t.status="Menunggu Verifikasi";save();renderDash("tasks");toast("Tugas diajukan untuk diverifikasi admin.")}return}
 if(a==="verify-task")return verifyTask(id);
 if(a==="attendance")return attendance(el.dataset.event,el.dataset.user,el.dataset.status);
 if(a==="issue-certificate")return issueCertificate(el.dataset.event,el.dataset.user);
 if(a==="export-csv")return exportCsv();
 if(a==="my-event-detail")return eventDetail(id);
 if(a==="print-certificate")return printCertificate(id);
 if(a==="reset-public-filters"){search="";categoryFilter="Semua";orgProvince="Semua Kecamatan";orgType="Semua Tipe";orgSort="Aktivitas Terbaru";eventSort="Tanggal Terdekat";return renderPublic();}
}
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeModal();const menu=$("#mobileMenu");if(menu)menu.classList.remove("open")}
 if((e.key==="Enter"||e.key===" ")&&e.target.matches(".org-card-interactive")){e.preventDefault();organizationDetail(e.target.dataset.id)}
});
document.addEventListener("click",e=>{
 const action=e.target.closest("[data-action]");if(action){e.preventDefault();handleAction(action.dataset.action,action);return}
 const pub=e.target.closest("[data-public]");if(pub){publicPage=pub.dataset.public;search="";categoryFilter="Semua";const m=$("#mobileMenu");if(m)m.classList.remove("open");renderPublic();return}
 const dash=e.target.closest("[data-dash]");if(dash){search="";categoryFilter="Semua";renderDash(dash.dataset.dash);return}
});
document.addEventListener("submit",e=>{
 if(e.target.id==="registerForm"){
  e.preventDefault();const f=new FormData(e.target),email=f.get("email").trim().toLowerCase();
  if(db.users.some(u=>u.email.toLowerCase()===email))return toast("Email sudah digunakan. Silakan masuk.",true);
  if(f.get("password")!==f.get("confirm"))return toast("Password dan konfirmasi tidak sama.",true);
  const u={id:uid("vol"),role:"volunteer",name:f.get("name").trim(),email,password:f.get("password"),phone:f.get("phone").trim(),city:f.get("city").trim(),skills:f.get("skills").split(",").map(x=>x.trim()).filter(Boolean),availability:f.get("availability"),joinedAt:today()};
  db.users.push(u);save();currentUser=u;mode="volunteer";toast("Akun berhasil dibuat. Selamat bergabung!");renderDash("dashboard");return
 }
 if(e.target.id==="loginForm"){
  e.preventDefault();const f=new FormData(e.target),email=f.get("email").trim().toLowerCase(),u=db.users.find(x=>x.email.toLowerCase()===email&&x.password===f.get("password"));
  if(!u)return toast("Email atau password tidak sesuai.",true);
  if(u.role==="admin"){sessionStorage.setItem("ruangrelawan_admin_session",u.id);window.location.href="admin.html";return}
  currentUser=u;mode="volunteer";renderDash("dashboard");toast(`Selamat datang, ${u.name}.`);return
 }
 if(e.target.id==="orgForm"){
  e.preventDefault();const f=new FormData(e.target);db.org={name:f.get("name").trim(),email:f.get("email").trim(),phone:f.get("phone").trim(),city:f.get("city").trim(),about:f.get("about").trim()};save();toast("Profil organisasi berhasil diperbarui.");renderDash("organization");return
 }
 if(e.target.id==="profileForm"){
  e.preventDefault();const f=new FormData(e.target);currentUser.name=f.get("name").trim();currentUser.phone=f.get("phone").trim();currentUser.city=f.get("city").trim();currentUser.availability=f.get("availability");currentUser.skills=f.get("skills").split(",").map(x=>x.trim()).filter(Boolean);save();toast("Profil berhasil diperbarui.");renderDash("profile");return
 }
});
document.addEventListener("input",e=>{
 if(e.target.id==="publicSearch"){search=e.target.value.toLowerCase().trim();const p=e.target.selectionStart;renderPublic();const n=$("#publicSearch");if(n){n.focus();n.setSelectionRange(p,p)}}
 if(e.target.id==="dashSearch"){search=e.target.value.toLowerCase().trim();const p=e.target.selectionStart;renderDash(dashPage);const n=$("#dashSearch");if(n){n.focus();n.setSelectionRange(p,p)}}
});
document.addEventListener("change",e=>{
 if(e.target.id==="categoryFilter"){categoryFilter=e.target.value==="Semua Kategori"||e.target.value==="Semua Fokus"?"Semua":e.target.value;mode==="public"?renderPublic():renderDash(dashPage);return}
 if(e.target.id==="orgProvinceFilter"){orgProvince=e.target.value;renderPublic();return}
 if(e.target.id==="orgTypeFilter"){orgType=e.target.value;renderPublic();return}
 if(e.target.id==="orgSort"){orgSort=e.target.value;renderPublic();return}
 if(e.target.id==="eventSort"){eventSort=e.target.value;renderPublic();return}
});
function render(){renderPublic()}
render();
})();