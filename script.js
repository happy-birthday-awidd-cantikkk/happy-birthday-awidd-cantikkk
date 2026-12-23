// ====== GANTI BAGIAN INI SAJA ======
const DATA = {
  nama: "Awid Cantik",
  dari: "",
  ucapan: `diantara banyaknya sedih bahkan sempit yang menghampiri awid, semoga awid selalu diberi alasan-alasan kecil yang mampu membangkitkan semangat awid untuk terus memperjuangkan mimpi-mimpi baik awid.

segala lelah, sakit, yang selalu mampu awid hadapi. Semoga awid selalu berterimakasih kepada diri awid yang hebat itu nyakk.

happy birthday awidd sayangg sehat selaluu yaa cantikkk!!🤍🤍💐

~ princess amaa💃🏻`,
  surat: `happy birthday yakk awidd, selamat untuk 19 tahun yang berhasil awid lewatin sejauh ini. makasii yaa karena udah bertahan sama ama sampai detik ini, amaa tau hidup awidd ngga selalu mudah, ada banyak hal yang diam-diam awid simpan sendiri, banyak cape yang ngga pernah awid ceritain ke siapa-siapa, tapi awid masih ada di sini, masih jalan, masih berusaha jadi kuat walaupun kadang dunia terlalu berat buat dipeluk sendirian.

dan amaa bangga banget sama awidd, proud of u more than u know. 19 looks good on u, semoga di umur yang sekarang langkah awid lebih ringan, hati awid lebih tenang, dan semua hal baik pelan-pelan datang tanpa harus awid kejar terlalu keras. semoga apa yang awid semogakan selama ini satu-satu nemuin jalannya buat sampai ke awid.

jangan lupa jaga diri, jangan terlalu sering nyalahin diri sendiri kalau semesta belum berjalan sesuai mau awid yakk awid kan selaluu kuat. somethings take time, and u deserve good things too. amaa selalu suka cara awidd bertahan, cara awidd keliatan baik-baik aja padahal sebenarnya lagi kacau.

terimakasii udah lahir di dunia ini dan jadi seorang sahabat yang pernah bikin amaa ngerasa hidup bisa sehangat itu. walaupun kita sempet asing, ternyata selama itu ama selalu kehilangan seseorang yang berarti bangtt di hidup amaa. mungkin walaupun kita uda ga sedeket dulu yang kemana mana harus berdua, ama gabisa tanpa awid dan awid gabisa tanpa amaa tapi dengan cara itu kita bisa nemuin jati diri kita masing-masing dan asal awid tau walaupun kita udah berjalan di jalan masing-masing tapi do'a amaa masih selalu sama, semoga awid selalu bahagia, selalu dijaga semesta, dan selalu dipeluk hal-hal baik.

amaa belajar kalau seseorang itu pasti akan datang dan pergi tapi amaa selalu anggep awidd ga pernah pergi awidd punya tempat tersendiri di hati ama. dan di umur awid yg ke-19 ini, amaa cuma mau bilang terimakasii yaa udah jadi bagian paling hangat di hidup amaa.

happy birthday for u, the person i can no longer call mine, but still silently pray for every night. happy birthday awidd cantik ❤️‍🩹🤍💐

~ princess amaa💃🏻`,
  lagu: [
    "",            // halaman kado
    "lagu 1.mpeg", // ucapan
    "lagu 3.mpeg", // game
    "lagu 4.mp4",  // make a wish
    "lagu 5.mpeg", // surat
    "lagu 2.mpeg"  // foto
  ],
  jumlahFoto: 20
};
// ===================================

const $ = s => document.querySelector(s);
const halaman = [...document.querySelectorAll('section')];
let kini = 0;
function pindah(i){ halaman[kini].classList.remove('aktif'); kini=i; halaman[i].classList.add('aktif'); }
document.querySelectorAll('.nama').forEach(e=>e.textContent=DATA.nama);
['ucapan','surat','dari'].forEach(k=>$('#'+k).textContent=DATA[k]);

// Foto: tumpukan polaroid. Tulisan di bawah foto boleh diganti
const tulisan = ["bestie since day one ♡","inget ini nggak?","ketawa bareng","favoritku","masa-masa lucu","always us ✿"];
const tumpuk = $('#tumpuk');
for(let i=DATA.jumlahFoto; i>=1; i--){
  const kartu = document.createElement('figure');
  const img = new Image();
  const cap = document.createElement('figcaption');
  const jenis = ['jpeg','jpg','png','JPG'];
  let j = 0;
  img.onerror = () => { if(++j < jenis.length) img.src = `foto/foto (${i}).${jenis[j]}`; };
  img.src = `foto/foto (${i}).${jenis[0]}`;
  img.alt = 'Kenangan ' + i;
  cap.textContent = tulisan[(i-1) % tulisan.length];
  kartu.className = 'polaroid';
  kartu.dataset.no = i;
  kartu.style.setProperty('--miring', ((i*7)%11 - 5) + 'deg');
  kartu.append(img, cap);
  tumpuk.append(kartu);
}
function tulisNomor(){ $('#nomor').textContent = `${tumpuk.lastElementChild.dataset.no} / ${DATA.jumlahFoto} · ketuk fotonya`; }
tulisNomor();
let sibuk = false;
tumpuk.onclick = () => {
  if(sibuk) return;
  sibuk = true;
  const atas = tumpuk.lastElementChild;
  atas.classList.add('terbang');
  setTimeout(() => { tumpuk.prepend(atas); atas.classList.remove('terbang'); tulisNomor(); sibuk = false; }, 450);
};

$('#kado').onclick = () => { $('#musik').hidden = false; pindah(1); };
document.querySelectorAll('.lanjut').forEach(b => b.onclick = () => pindah(kini+1));

// Musik
const audio = new Audio();
audio.loop = true;
let nyala = true, sekarang = "";
function gantiLagu(){
  const file = DATA.lagu[kini];
  if(file && file !== sekarang){ sekarang = file; audio.src = file; }
  if(sekarang && nyala) audio.play().catch(()=>{});
}
document.addEventListener('click', gantiLagu);
$('#musik').onclick = () => {
  nyala = !nyala;
  if(!nyala) audio.pause();
  $('#musik').textContent = nyala ? '🔊 Musik: nyala' : '🔇 Musik: mati';
};

// Game
const arena=$('#arena'), kucing=$('#kucing');
let skor=0, benda=[], jalan=false, hitung=0;
function geser(x){ const r=arena.getBoundingClientRect(); kucing.style.left=Math.max(0,Math.min(r.width-52,x-r.left-26))+'px'; }
arena.onpointermove=arena.onpointerdown=e=>geser(e.clientX);
addEventListener('keydown',e=>{ if(!jalan)return; const d={ArrowLeft:-30,ArrowRight:30}[e.key]; if(d) geser(arena.getBoundingClientRect().left+kucing.offsetLeft+26+d); });
function tulis(){ $('#skor').textContent=`Kue: ${skor} / 10`; }
function loop(){
  if(!jalan)return;
  if(hitung++%45===0){ const s=document.createElement('span'); const bau=Math.random()<.25; s.textContent=bau?'🧦':'🧁'; s.style.left=Math.random()*(arena.clientWidth-40)+'px'; arena.append(s); benda.push({s,y:-40,bau}); }
  benda=benda.filter(b=>{
    b.y+=2.6; b.s.style.top=b.y+'px';
    if(b.y>arena.clientHeight-80 && b.y<arena.clientHeight-30 && Math.abs(b.s.offsetLeft-kucing.offsetLeft-8)<38){
      skor=b.bau?Math.max(0,skor-2):skor+1; kucing.textContent=b.bau?'🙀':'😻'; tulis(); b.s.remove(); return false;
    }
    if(b.y>arena.clientHeight){b.s.remove();return false;}
    return true;
  });
  if(skor>=10){ jalan=false; benda.forEach(b=>b.s.remove()); benda=[]; $('#habisGame').hidden=false; return; }
  requestAnimationFrame(loop);
}
$('#mulai').onclick=()=>{ $('#mulai').hidden=true; skor=0; tulis(); jalan=true; loop(); };

// Lilin
function pasangLilin(){
  $('#lilin').innerHTML=''; $('#terkirim').innerHTML=''; $('#habisWish').disabled=true;
  for(let i=0;i<5;i++){
    const b=document.createElement('button'); b.textContent='🔥'; b.setAttribute('aria-label','Tiup lilin');
    b.onclick=()=>{ b.textContent='💨'; b.disabled=true;
      if([...$('#lilin').children].every(c=>c.disabled)){ $('#terkirim').innerHTML='<div id="lampion">🏮</div><p>Harapanmu sudah terbang. Aamiin!</p>'; $('#habisWish').disabled=false; } };
    $('#lilin').append(b);
  }
}
pasangLilin();
$('#ulang').onclick=()=>{ pindah(0); pasangLilin(); $('#harapan').value=''; $('#mulai').hidden=false; $('#habisGame').hidden=true; skor=0; tulis(); };