(() => {
"use strict";
const KEY="ruangrelawan_tarakan_v8_db";
const SESSION_KEY="ruangrelawan_admin_session";
const $=(s,r=document)=>r.querySelector(s);
const today=()=>new Date().toISOString().slice(0,10);
const after=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const uid=p=>`${p}-${Date.now()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtDate=v=>v?new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(v+"T00:00:00")):"—";
const initials=n=>(n||"?").split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();
function mapQuery(location){return String(location||"Kota Tarakan, Kalimantan Utara").trim()}
function googleMapsEmbedUrl(location){return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(location))}&output=embed`}
function googleMapsSearchUrl(location){return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(location))}`}
function googleMapsDirectionsUrl(location){return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery(location))}`}
function adminMapPreview(location){
 const loc=mapQuery(location);
 return `<div class="admin-map-preview"><iframe title="Pratinjau lokasi kegiatan" src="${googleMapsEmbedUrl(loc)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="admin-map-preview-actions"><a href="${googleMapsSearchUrl(loc)}" target="_blank" rel="noopener noreferrer">Buka Google Maps ↗</a><a href="${googleMapsDirectionsUrl(loc)}" target="_blank" rel="noopener noreferrer">Petunjuk arah ↗</a></div><p>Pratinjau berdasarkan alamat atau nama lokasi. Tambahkan patokan yang lebih spesifik agar titik lokasi lebih akurat.</p></div>`
}
function seed(){
 return {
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
  attendance:[{id:"att-1",eventId:"evt-3",userId:"vol-1",date:after(-3),status:"Hadir"},{id:"att-2",eventId:"evt-3",userId:"vol-2",date:after(-3),status:"Hadir"}],
  contributions:[{id:"con-1",taskId:"task-3",eventId:"evt-3",userId:"vol-1",activity:"Mendampingi distribusi paket pangan",date:after(-3),hours:3,note:"Membantu distribusi paket pangan di Juata Laut."}],
  certificates:[]
 };
}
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
let db;
function load(){
 try{const raw=localStorage.getItem(KEY);db=raw?JSON.parse(raw):seed()}catch(e){db=seed()}
 db.org ||= seed().org;db.users ||= [];db.events ||= [];db.applications ||= [];db.tasks ||= [];db.attendance ||= [];db.contributions ||= [];db.certificates ||= [];
 if(!db.users.some(u=>u.role==="admin"))db.users.unshift(seed().users[0]);
 save();
}
function save(){localStorage.setItem(KEY,JSON.stringify(db))}
function toast(msg,error=false){const host=$("#adminToast");const n=document.createElement("div");n.className="toast"+(error?" error":"");n.textContent=msg;host.appendChild(n);setTimeout(()=>n.remove(),3200)}
function userById(id){return db.users.find(u=>u.id===id)}
function eventById(id){return db.events.find(e=>e.id===id)}
function eventName(id){return eventById(id)?.title||"Kegiatan tidak tersedia"}
function userName(id){return userById(id)?.name||"Relawan tidak ditemukan"}
function acceptedForEvent(id){return db.applications.filter(a=>a.eventId===id&&a.status==="Diterima")}
let adminUser=null,activePage="overview",searchTerm="";
const menu=[
 ["overview","▦","Ringkasan"],
 ["events","◷","Kelola Kegiatan"],
 ["applications","▤","Pendaftaran"],
 ["volunteers","♧","Data Relawan"],
 ["attendance","✓","Kehadiran"],
 ["reports","▥","Laporan"],
 ["settings","⚙","Pengaturan Organisasi"]
];
const titles=Object.fromEntries(menu.map(x=>[x[0],x[2]]));
function renderLogin(){
 $("#adminApp").innerHTML=`<main class="admin-login-wrap"><section class="admin-login-card">
  <div class="admin-brand"><span class="admin-brand-mark">RR</span><span>RuangRelawan Tarakan<small style="display:block;font-size:10px;color:#7e91b0;font-weight:600;margin-top:3px">PORTAL ADMINISTRATOR</small></span></div>
  <h1>Masuk ke portal admin</h1>
  <form id="adminLoginForm">
   <div class="field"><label>Email administrator</label><input name="email" type="email" autocomplete="username" required placeholder="admin@ruangrelawan.test"></div>
   <div class="field"><label>Password</label><input name="password" type="password" autocomplete="current-password" required placeholder="Masukkan password"></div>
   <button class="btn btn-primary" type="submit">Masuk</button>
  </form>
  <div class="admin-note admin-demo"><strong>Akun demo</strong><br>admin@ruangrelawan.test · admin123</div>
  <div class="admin-login-foot"><a href="index.html">Kembali ke beranda</a></div>
 </section></main>`;
}
function shell(content){
 return `<div class="admin-shell"><aside class="admin-sidebar">
  <div class="admin-brand"><span class="admin-brand-mark">RR</span><span>RuangRelawan Tarakan<small>ADMINISTRATOR</small></span></div>
  <nav class="admin-side-nav">${menu.map(([id,ic,label])=>`<button data-admin-page="${id}" class="${activePage===id?"active":""}"><span>${ic}</span>${label}</button>`).join("")}</nav>
  <div class="admin-sidebar-bottom"><strong>${esc(adminUser?.name||"Administrator")}</strong>${esc(adminUser?.email||"")}<button class="btn btn-outline btn-sm" data-admin-action="logout">Keluar</button></div>
 </aside><main class="admin-main">
  <header class="admin-topbar"><div class="admin-breadcrumb">RuangRelawan Tarakan / <strong>${titles[activePage]||"Ringkasan"}</strong></div><div class="admin-top-actions"><span style="font-size:10px;color:#7285a5">Administrator</span><span class="admin-avatar">${initials(adminUser?.name)}</span></div></header>
  <section class="admin-content">${content}</section>
 </main></div>`;
}
function heading(kicker,title,desc,action=""){return `<div class="admin-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`}
function status(s){
 let c="";if(["Diterima","Hadir","Selesai","Dibuka"].includes(s))c="good";if(["Ditolak","Tidak Hadir","Ditutup"].includes(s))c="bad";
 return `<span class="admin-status ${c}">${esc(s)}</span>`;
}
function stat(label,value,note){return `<article class="admin-stat"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`}
function overviewPage(){
 const pending=db.applications.filter(a=>a.status==="Menunggu Verifikasi").length;
 const volunteers=db.users.filter(u=>u.role==="volunteer").length;
 const open=db.events.filter(e=>e.status==="Dibuka").length;
 const completed=db.tasks.filter(t=>t.status==="Selesai").length;
 const latest=[...db.applications].sort((a,b)=>(b.submittedAt||"").localeCompare(a.submittedAt||"")).slice(0,6);
 const upcoming=[...db.events].sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
 return `${heading("RINGKASAN ORGANISASI","Dashboard Administrator","Pantau aktivitas organisasi dan tindak lanjut pendaftaran relawan.",`<button class="btn btn-primary" data-admin-action="add-event">＋ Buat Kegiatan</button>`)}
 <div class="admin-stats">${stat("Pendaftar menunggu",pending,"Perlu diverifikasi")}${stat("Relawan terdaftar",volunteers,"Akun relawan")}${stat("Kegiatan dibuka",open,"Menerima pendaftar")}${stat("Tugas selesai",completed,"Tugas tercatat")}</div>
 <div class="admin-grid">
  <section class="admin-panel"><div class="admin-panel-head"><div><h2>Pendaftaran Terbaru</h2><p>Calon relawan yang baru mengirim pendaftaran.</p></div><button class="text-link" data-admin-page="applications">Kelola →</button></div>
   <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>RELAWAN</th><th>KEGIATAN</th><th>TANGGAL</th><th>STATUS</th></tr></thead><tbody>
   ${latest.length?latest.map(a=>`<tr><td><strong>${esc(userName(a.userId))}</strong></td><td>${esc(eventName(a.eventId))}</td><td>${fmtDate(a.submittedAt)}</td><td>${status(a.status)}</td></tr>`).join(""):`<tr><td colspan="4">Belum ada pendaftaran.</td></tr>`}
   </tbody></table></div>
  </section>
  <section class="admin-panel"><div class="admin-panel-head"><div><h2>Agenda Kegiatan</h2><p>Daftar agenda organisasi.</p></div><button class="text-link" data-admin-page="events">Lihat semua →</button></div>
   ${upcoming.map(e=>`<div style="padding:11px 0;border-bottom:1px solid #edf1f8"><strong style="font-size:11px;color:#234477">${esc(e.title)}</strong><div style="font-size:9px;color:#8092ad;margin-top:5px">${fmtDate(e.date)} · ${esc(e.location)}</div></div>`).join("")}
  </section>
 </div>`;
}
function eventFormModal(id=null){
 const e=id?eventById(id):null;
 const initialMap=e?.mapLocation||"";
 const previewLocation=initialMap||e?.location||"";
 modal(e?"Edit Kegiatan":"Buat Kegiatan","FORM KEGIATAN",`<form id="adminEventForm" data-edit-id="${id||""}">
  <div class="admin-form-grid">
   <div class="admin-field full"><label>Nama kegiatan *</label><input name="title" required maxlength="100" value="${esc(e?.title||"")}"></div>
   <div class="admin-field"><label>Kategori *</label><select name="category" required><option value="">Pilih kategori</option>${["Lingkungan","Pendidikan","Sosial","Kesehatan","Lainnya"].map(c=>`<option ${e?.category===c?"selected":""}>${c}</option>`).join("")}</select></div>
   <div class="admin-field"><label>Tanggal *</label><input type="date" name="date" required value="${esc(e?.date||"")}" min="${today()}"></div>
   <div class="admin-field"><label>Waktu *</label><input type="time" name="time" required value="${esc(e?.time||"09:00")}"></div>
   <div class="admin-field"><label>Kuota relawan *</label><input type="number" name="quota" min="1" max="500" required value="${e?.quota||20}"></div>
   <div class="admin-field full"><label>Wilayah kegiatan di Kota Tarakan *</label><select name="location" id="adminEventLocation" required><option value="">Pilih lokasi</option>${TARAKAN_LOCATIONS.map(loc=>`<option ${e?.location===loc?"selected":""}>${esc(loc)}</option>`).join("")}</select></div>
   <div class="admin-field full"><label>Alamat lengkap / patokan lokasi (disarankan)</label><input name="mapLocation" id="adminEventMapLocation" value="${esc(initialMap)}" placeholder="Contoh: Pantai Amal, dekat pintu masuk utama, Tarakan Timur"></div>
   <div class="admin-field full"><div id="adminEventMapPreview">${previewLocation?adminMapPreview(previewLocation):"<div class=\"admin-map-empty\">Pilih wilayah dan isi patokan lokasi untuk melihat peta.</div>"}</div></div>
   <div class="admin-field full"><label>Keterampilan yang dibutuhkan</label><input name="skills" value="${esc(e?.skills||"")}"></div>
   <div class="admin-field full"><label>Deskripsi kegiatan *</label><textarea name="description" required>${esc(e?.description||"")}</textarea></div>
   <div class="admin-field"><label>Status</label><select name="status"><option ${!e||e.status==="Dibuka"?"selected":""}>Dibuka</option><option ${e?.status==="Ditutup"?"selected":""}>Ditutup</option><option ${e?.status==="Selesai"?"selected":""}>Selesai</option></select></div>
  </div>
  <div class="admin-modal-actions"><button type="button" class="btn btn-light" data-admin-action="close-modal">Batal</button><button class="btn btn-primary" type="submit">Simpan Kegiatan</button></div>
 </form>`,id);
 const updatePreview=()=>{
  const selected=$("#adminEventLocation")?.value||"";
  const detail=$("#adminEventMapLocation")?.value.trim()||"";
  const target=detail||selected;
  const host=$("#adminEventMapPreview");
  if(host)host.innerHTML=target?adminMapPreview(target):"<div class=\"admin-map-empty\">Pilih wilayah dan isi patokan lokasi untuk melihat peta.</div>";
 };
 ["#adminEventLocation","#adminEventMapLocation"].forEach(sel=>$(sel)?.addEventListener("change",updatePreview));
}
function eventsPage(){
 let list=[...db.events].sort((a,b)=>a.date.localeCompare(b.date));
 if(searchTerm)list=list.filter(e=>`${e.title} ${e.category} ${e.location}`.toLowerCase().includes(searchTerm));
 return `${heading("MANAJEMEN PROGRAM","Kelola Kegiatan","Buat, ubah, tutup, atau hapus kegiatan yang berlokasi di Kota Tarakan.",`<button class="btn btn-primary" data-admin-action="add-event">＋ Tambah Kegiatan</button>`)}
 <div class="admin-panel"><div class="admin-toolbar"><input class="admin-search" id="adminSearch" placeholder="Cari nama kegiatan, kategori, atau lokasi..." value="${esc(searchTerm)}"><select class="admin-select" id="eventStatusFilter"><option>Semua Status</option>${["Dibuka","Ditutup","Selesai"].map(x=>`<option>${x}</option>`).join("")}</select></div>
 <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>NAMA KEGIATAN</th><th>KATEGORI</th><th>TANGGAL</th><th>KUOTA</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>
 ${list.length?list.map(e=>`<tr><td><strong>${esc(e.title)}</strong><div style="font-size:9px;color:#8797b0;margin-top:4px">${esc(e.location)}</div></td><td>${esc(e.category)}</td><td>${fmtDate(e.date)}</td><td>${acceptedForEvent(e.id).length}/${e.quota}</td><td>${status(e.status)}</td><td><div class="admin-action-row"><a class="btn btn-light admin-btn-sm" href="${googleMapsSearchUrl(e.mapLocation||e.location)}" target="_blank" rel="noopener noreferrer">⌖ Peta</a><button class="btn btn-outline admin-btn-sm" data-admin-action="edit-event" data-id="${e.id}">Edit</button><button class="btn btn-light admin-btn-sm" data-admin-action="toggle-event" data-id="${e.id}">${e.status==="Dibuka"?"Tutup":"Buka"}</button><button class="btn btn-light admin-btn-sm" data-admin-action="delete-event" data-id="${e.id}">Hapus</button></div></td></tr>`).join(""):`<tr><td colspan="6">Belum ada kegiatan.</td></tr>`}
 </tbody></table></div></div>`;
}
function applicationsPage(){
 let list=[...db.applications].sort((a,b)=>(b.submittedAt||"").localeCompare(a.submittedAt||""));
 if(searchTerm)list=list.filter(a=>`${userName(a.userId)} ${eventName(a.eventId)} ${a.status}`.toLowerCase().includes(searchTerm));
 return `${heading("SELEKSI RELAWAN","Pendaftaran Kegiatan","Tinjau data dan motivasi calon relawan, lalu tentukan status pendaftaran.")}
 <div class="admin-panel"><div class="admin-toolbar"><input class="admin-search" id="adminSearch" placeholder="Cari nama relawan atau kegiatan..." value="${esc(searchTerm)}"></div>
 <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>KODE</th><th>RELAWAN</th><th>KEGIATAN</th><th>TANGGAL DAFTAR</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>
 ${list.length?list.map(a=>`<tr><td>${esc(a.code||a.id)}</td><td><strong>${esc(userName(a.userId))}</strong></td><td>${esc(eventName(a.eventId))}</td><td>${fmtDate(a.submittedAt)}</td><td>${status(a.status)}</td><td><div class="admin-action-row"><button class="btn btn-outline admin-btn-sm" data-admin-action="view-application" data-id="${a.id}">Detail</button>${a.status==="Menunggu Verifikasi"?`<button class="btn btn-primary admin-btn-sm" data-admin-action="accept-application" data-id="${a.id}">Terima</button><button class="btn btn-light admin-btn-sm" data-admin-action="reject-application" data-id="${a.id}">Tolak</button>`:""}</div></td></tr>`).join(""):`<tr><td colspan="6">Belum ada pendaftaran.</td></tr>`}
 </tbody></table></div></div>`;
}
function volunteersPage(){
 let list=db.users.filter(u=>u.role==="volunteer");
 if(searchTerm)list=list.filter(u=>`${u.name} ${u.email} ${u.city} ${(u.skills||[]).join(" ")}`.toLowerCase().includes(searchTerm));
 return `${heading("DATA ANGGOTA","Data Relawan","Lihat profil singkat relawan yang sudah membuat akun.")}
 <div class="admin-panel"><div class="admin-toolbar"><input class="admin-search" id="adminSearch" placeholder="Cari nama, email, domisili, atau keterampilan..." value="${esc(searchTerm)}"></div>
 <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>NAMA RELAWAN</th><th>EMAIL</th><th>TELEPON</th><th>DOMISILI</th><th>MINAT / KETERAMPILAN</th><th>BERGABUNG</th></tr></thead><tbody>
 ${list.length?list.map(u=>`<tr><td><strong>${esc(u.name)}</strong></td><td>${esc(u.email)}</td><td>${esc(u.phone||"—")}</td><td>${esc(u.city||"—")}</td><td>${esc((u.skills||[]).join(", ")||"—")}</td><td>${fmtDate(u.joinedAt)}</td></tr>`).join(""):`<tr><td colspan="6">Belum ada relawan.</td></tr>`}
 </tbody></table></div></div>`;
}
function attendancePage(){
 const accepted=db.applications.filter(a=>a.status==="Diterima");
 return `${heading("PELAKSANAAN PROGRAM","Kehadiran Relawan","Catat kehadiran relawan yang telah diterima dalam suatu kegiatan.")}
 <div class="admin-panel"><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>RELAWAN</th><th>KEGIATAN</th><th>TANGGAL</th><th>STATUS KEHADIRAN</th><th>AKSI</th></tr></thead><tbody>
 ${accepted.length?accepted.map(a=>{const r=db.attendance.find(x=>x.eventId===a.eventId&&x.userId===a.userId);const st=r?.status||"Belum Dicatat";return `<tr><td><strong>${esc(userName(a.userId))}</strong></td><td>${esc(eventName(a.eventId))}</td><td>${fmtDate(eventById(a.eventId)?.date)}</td><td>${status(st)}</td><td><div class="admin-action-row"><button class="btn btn-primary admin-btn-sm" data-admin-action="attendance" data-event="${a.eventId}" data-user="${a.userId}" data-status="Hadir">Hadir</button><button class="btn btn-light admin-btn-sm" data-admin-action="attendance" data-event="${a.eventId}" data-user="${a.userId}" data-status="Tidak Hadir">Tidak Hadir</button></div></td></tr>`}).join(""):`<tr><td colspan="5">Belum ada relawan yang diterima.</td></tr>`}
 </tbody></table></div></div>`;
}
function reportsPage(){
 const volunteers=db.users.filter(u=>u.role==="volunteer").length;
 const accepted=db.applications.filter(a=>a.status==="Diterima").length;
 const hours=db.contributions.reduce((n,c)=>n+Number(c.hours||0),0);
 return `${heading("REKAPITULASI","Laporan Kegiatan","Ringkasan data kegiatan, relawan, pendaftaran, dan kontribusi.")}
 <div class="admin-report-cards"><div class="admin-report-card"><strong>${db.events.length}</strong><span>Total kegiatan</span></div><div class="admin-report-card"><strong>${volunteers}</strong><span>Relawan terdaftar</span></div><div class="admin-report-card"><strong>${accepted}</strong><span>Pendaftaran diterima</span></div><div class="admin-report-card"><strong>${hours}</strong><span>Total jam kontribusi</span></div><div class="admin-report-card"><strong>${db.attendance.filter(a=>a.status==="Hadir").length}</strong><span>Catatan kehadiran</span></div><div class="admin-report-card"><strong>${db.certificates.length}</strong><span>Sertifikat diterbitkan</span></div></div>
 <div class="admin-panel"><div class="admin-panel-head"><div><h2>Ekspor Data</h2><p>Unduh data kegiatan, relawan, pendaftaran, dan kontribusi dalam format CSV.</p></div><button class="btn btn-primary" data-admin-action="export-csv">Unduh Laporan CSV ↓</button></div><div class="admin-note">File CSV dapat dibuka menggunakan Microsoft Excel atau aplikasi spreadsheet lainnya.</div></div>`;
}
function settingsPage(){
 const o=db.org||{};
 return `${heading("PENGATURAN","Profil Organisasi","Perbarui informasi organisasi yang ditampilkan pada website publik.")}
 <div class="admin-panel"><form id="adminOrgForm"><div class="admin-form-grid">
  <div class="admin-field full"><label>Nama organisasi</label><input name="name" required value="${esc(o.name||"")}"></div>
  <div class="admin-field"><label>Email kontak</label><input name="email" type="email" required value="${esc(o.email||"")}"></div>
  <div class="admin-field"><label>Nomor telepon</label><input name="phone" required value="${esc(o.phone||"")}"></div>
  <div class="admin-field full"><label>Wilayah layanan</label><input name="city" required value="Kota Tarakan, Kalimantan Utara" readonly></div>
  <div class="admin-field full"><label>Deskripsi organisasi</label><textarea name="about">${esc(o.about||"")}</textarea></div>
 </div><div class="admin-modal-actions"><button class="btn btn-primary" type="submit">Simpan Profil Organisasi</button></div></form></div>`;
}
function renderPage(){
 const pages={overview:overviewPage,events:eventsPage,applications:applicationsPage,volunteers:volunteersPage,attendance:attendancePage,reports:reportsPage,settings:settingsPage};
 $("#adminApp").innerHTML=shell((pages[activePage]||overviewPage)());
}
function render(){if(adminUser)renderPage();else renderLogin()}
function modal(title,kicker,body,id=""){
 $("#adminModal").innerHTML=`<div class="admin-modal-backdrop" id="adminModalBackdrop"><section class="admin-modal-card" role="dialog" aria-modal="true"><div class="admin-modal-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div><button class="icon-btn" data-admin-action="close-modal">×</button></div>${body}</section></div>`;
 $("#adminModalBackdrop").addEventListener("click",e=>{if(e.target.id==="adminModalBackdrop")closeModal()});
}
function closeModal(){$("#adminModal").innerHTML=""}
function viewApplication(id){
 const a=db.applications.find(x=>x.id===id);if(!a)return;
 const u=userById(a.userId);
 modal("Detail Pendaftaran","INFORMASI CALON RELAWAN",`<div class="admin-note"><strong>${esc(u?.name||"")}</strong><br>${esc(u?.email||"")} · ${esc(u?.phone||"")}<br>Domisili: ${esc(u?.city||"—")}<br>Minat: ${esc((u?.skills||[]).join(", ")||"—")}</div><h3 style="font:800 13px Manrope;color:#1c3d75;margin:18px 0 8px">${esc(eventName(a.eventId))}</h3><p style="font-size:11px;color:#617797;line-height:1.7">${esc(a.motivation||"Tidak ada motivasi yang dicantumkan.")}</p><div class="admin-modal-actions"><button class="btn btn-light" data-admin-action="close-modal">Tutup</button>${a.status==="Menunggu Verifikasi"?`<button class="btn btn-light" data-admin-action="reject-application" data-id="${a.id}">Tolak</button><button class="btn btn-primary" data-admin-action="accept-application" data-id="${a.id}">Terima Pendaftaran</button>`:""}</div>`);
}
function closeAppModalAndRender(page=activePage){closeModal();activePage=page;renderPage()}
function exportCsv(){
 const rows=[["Tanggal","Relawan","Kegiatan","Aktivitas","Jam","Catatan"],...db.contributions.map(c=>[c.date,userName(c.userId),eventName(c.eventId),c.activity,c.hours,c.note||""])];
 const csv=rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
 const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="laporan-ruangrelawan.csv";a.click();URL.revokeObjectURL(url);toast("Laporan CSV berhasil diunduh.");
}
function action(name,el){
 const id=el.dataset.id;
 if(name==="logout"){sessionStorage.removeItem(SESSION_KEY);adminUser=null;activePage="overview";render();return}
 if(name==="close-modal"){closeModal();return}
 if(name==="add-event"){eventFormModal();return}
 if(name==="edit-event"){eventFormModal(id);return}
 if(name==="delete-event"){
  const e=eventById(id);if(!e)return;
  if(!confirm(`Hapus kegiatan "${e.title}"? Pendaftaran terkait juga akan dihapus.`))return;
  db.events=db.events.filter(x=>x.id!==id);db.applications=db.applications.filter(x=>x.eventId!==id);db.tasks=db.tasks.filter(x=>x.eventId!==id);db.attendance=db.attendance.filter(x=>x.eventId!==id);db.contributions=db.contributions.filter(x=>x.eventId!==id);save();renderPage();toast("Kegiatan berhasil dihapus.");return;
 }
 if(name==="toggle-event"){const e=eventById(id);if(e){e.status=e.status==="Dibuka"?"Ditutup":"Dibuka";save();renderPage();toast("Status kegiatan diperbarui.")}return}
 if(name==="view-application"){viewApplication(id);return}
 if(name==="accept-application"||name==="reject-application"){
  const a=db.applications.find(x=>x.id===id);if(!a)return;
  a.status=name==="accept-application"?"Diterima":"Ditolak";a.reviewNote=name==="accept-application"?"Pendaftaran diterima oleh administrator.":"Pendaftaran belum dapat diterima.";
  save();closeAppModalAndRender("applications");toast(name==="accept-application"?"Pendaftar diterima.":"Pendaftar ditolak.");return;
 }
 if(name==="attendance"){
  let r=db.attendance.find(x=>x.eventId===el.dataset.event&&x.userId===el.dataset.user);
  if(r){r.status=el.dataset.status;r.date=eventById(el.dataset.event)?.date||today()}
  else db.attendance.push({id:uid("att"),eventId:el.dataset.event,userId:el.dataset.user,date:eventById(el.dataset.event)?.date||today(),status:el.dataset.status});
  save();renderPage();toast("Kehadiran diperbarui.");return;
 }
 if(name==="export-csv"){exportCsv();return}
}
document.addEventListener("click",e=>{
 const act=e.target.closest("[data-admin-action]");
 if(act){e.preventDefault();action(act.dataset.adminAction,act);return}
 const nav=e.target.closest("[data-admin-page]");
 if(nav){activePage=nav.dataset.adminPage;searchTerm="";renderPage();return}
});
document.addEventListener("submit",e=>{
 if(e.target.id==="adminLoginForm"){
  e.preventDefault();const f=new FormData(e.target);const email=String(f.get("email")).trim().toLowerCase();
  const user=db.users.find(u=>u.role==="admin"&&u.email.toLowerCase()===email&&u.password===f.get("password"));
  if(!user){toast("Email atau password administrator tidak sesuai.",true);return}
  adminUser=user;sessionStorage.setItem(SESSION_KEY,user.id);renderPage();toast(`Selamat datang, ${user.name}.`);return;
 }
 if(e.target.id==="adminEventForm"){
  e.preventDefault();const f=new FormData(e.target);const id=e.target.dataset.editId;
  const data={title:String(f.get("title")).trim(),category:f.get("category"),date:f.get("date"),time:f.get("time"),quota:Number(f.get("quota")),location:String(f.get("location")).trim(),mapLocation:String(f.get("mapLocation")||"").trim(),skills:String(f.get("skills")).trim(),description:String(f.get("description")).trim(),status:f.get("status"),organizer:db.org.name,createdAt:today()};
  if(!data.title||!data.date||!data.location||!data.description||data.quota<1){toast("Lengkapi semua data wajib.",true);return}
  if(id){Object.assign(eventById(id),data)}else db.events.push({id:uid("evt"),...data});
  save();closeModal();activePage="events";renderPage();toast(id?"Kegiatan diperbarui.":"Kegiatan berhasil ditambahkan.");return;
 }
 if(e.target.id==="adminOrgForm"){
  e.preventDefault();const f=new FormData(e.target);db.org={name:String(f.get("name")).trim(),email:String(f.get("email")).trim(),phone:String(f.get("phone")).trim(),city:String(f.get("city")).trim(),about:String(f.get("about")).trim()};save();renderPage();toast("Profil organisasi diperbarui.");return;
 }
});
document.addEventListener("input",e=>{
 if(e.target.id==="adminSearch"){searchTerm=e.target.value.toLowerCase().trim();const p=e.target.selectionStart;renderPage();const n=$("#adminSearch");if(n){n.focus();n.setSelectionRange(p,p)}}
});
document.addEventListener("change",e=>{
 if(e.target.id==="eventStatusFilter"){
  const statusFilter=e.target.value;let rows=[...db.events].filter(x=>statusFilter==="Semua Status"||x.status===statusFilter);
  const tbody=$(".admin-table tbody");if(tbody)tbody.innerHTML=rows.map(x=>`<tr><td><strong>${esc(x.title)}</strong><div style="font-size:9px;color:#8797b0;margin-top:4px">${esc(x.location)}</div></td><td>${esc(x.category)}</td><td>${fmtDate(x.date)}</td><td>${acceptedForEvent(x.id).length}/${x.quota}</td><td>${status(x.status)}</td><td><div class="admin-action-row"><button class="btn btn-outline admin-btn-sm" data-admin-action="edit-event" data-id="${x.id}">Edit</button><button class="btn btn-light admin-btn-sm" data-admin-action="toggle-event" data-id="${x.id}">${x.status==="Dibuka"?"Tutup":"Buka"}</button><button class="btn btn-light admin-btn-sm" data-admin-action="delete-event" data-id="${x.id}">Hapus</button></div></td></tr>`).join("")||`<tr><td colspan="6">Tidak ada kegiatan pada status ini.</td></tr>`;
 }
});
function init(){
 load();
 const sessionId=sessionStorage.getItem(SESSION_KEY);
 adminUser=db.users.find(u=>u.id===sessionId&&u.role==="admin")||null;
 render();
}
init();
})();