(()=>{'use strict';
const story=document.getElementById('story');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>new Intl.NumberFormat('de-DE').format(n);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors=[
 ['#d2ff43','210,255,67'],['#b69aff','182,154,255'],['#ff6e9e','255,110,158'],
 ['#6be8d5','107,232,213'],['#ffbd59','255,189,89'],['#b69aff','182,154,255'],
 ['#d2ff43','210,255,67'],['#ff6e9e','255,110,158']
];
const slide=(i,eyebrow,content,cls='')=>{const [tone,rgb]=colors[i%colors.length];return '<section class="slide '+cls+'" style="--tone:'+tone+';--tone-rgb:'+rgb+'"><div class="inner"><div class="eyebrow reveal">'+safe(eyebrow)+'</div>'+content+'</div></section>'};
const h=(a,b='')=>'<h2 class="headline reveal delay-1">'+a+(b?'<br><span class="accent">'+b+'</span>':'')+'</h2>';
const stat=(value,label,caption='',extra='')=>'<div class="stat-item"><div class="stat-number count" data-value="'+safe(value)+'">'+safe(value)+'</div><div class="stat-label">'+label+'</div>'+(caption?'<p class="stat-caption">'+caption+'</p>':'')+'</div>';
function render(data){
 if(!data?.stats)throw Error('Die Statistiken in data.json fehlen.');
 const s=data.stats,required=['newspapers','membersStart','newMembers','membersNow','events','competitions','jjpPlacement','socialPosts','merchItems','editorialPieces','designProjects'];
 if(required.some(k=>s[k]===undefined||s[k]===null))throw Error('In data.json fehlen benötigte Kennzahlen.');
 const pages=[
 slide(0,'MKC PRESENTS · 2026','<div class="hero-mark reveal delay-1">M</div>'+h('UNSER JAHR.','UNSER WRAPPED.')+'<p class="subline reveal delay-2">'+safe(data.tagline)+'</p>','hero'),
 slide(2,'THE COMMUNITY',h('WIR SIND','GEWACHSEN.')+'<div class="stat-pair reveal delay-2">'+stat(s.membersStart,'MITGLIEDER ZU BEGINN')+'<div class="stat-separator" aria-hidden="true"></div>'+stat('+'+fmt(s.newMembers),'NEU DABEI')+'</div><p class="subline reveal delay-3">Heute sind wir '+fmt(s.membersNow)+' Menschen im MKC.</p>'),
 slide(0,'INK ON PAPER',h('GEDRUCKT.','GEMEINSAM.')+'<div class="stat-number count reveal delay-2" data-value="'+s.newspapers+'">'+fmt(s.newspapers)+'</div><div class="stat-label reveal delay-3">ZEITUNGEN</div>'),
 slide(3,'THE CREATIVE DEPARTMENT',h('IDEEN WURDEN','SICHTBAR.')+'<div class="stat-trio reveal delay-2">'+stat(s.editorialPieces,'REDAKTION')+stat(s.designProjects,'LAYOUT & DESIGN')+stat(s.socialPosts,'SOCIAL POSTS')+'</div>'),
 slide(4,'OUT THERE',h('WIR WAREN','ÜBERALL.')+'<div class="stat-trio reveal delay-2">'+stat(s.events,'EVENTS')+stat(s.competitions,'WETTBEWERBE')+stat(s.merchItems,'MERCH-ITEMS')+'</div>'),
 slide(5,'THE BIG MOMENT','<div class="jjp reveal delay-1">'+safe(s.jjpPlacement)+'</div><div class="jjp-label reveal delay-2">JJP · PLATZIERUNG</div><p class="subline reveal delay-3">Ein Ergebnis, das bleibt.</p>'),
 slide(6,'THE MKC FEELING',h('MEHR ALS','ZAHLEN.')+'<div class="moment-list reveal delay-2">'+(data.highlights||[]).map(x=>'<span class="moment">'+safe(x.title)+'</span>').join('')+'</div>'),
 slide(7,'SEE YOU NEXT YEAR',h('DAS NÄCHSTE','KAPITEL WARTET.')+'<p class="subline reveal delay-2">'+safe(data.closing)+'</p>','closing')
 ];
 story.innerHTML=pages.join('');
 const slides=[...story.querySelectorAll('.slide')];
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add('active');entry.target.querySelectorAll('.count[data-value]').forEach(el=>{if(el.dataset.done)return;el.dataset.done='1';const raw=el.dataset.value;if(!/^\+?\d+$/.test(raw)||reduced)return;const prefix=raw.startsWith('+')?'+':'';const target=Number(raw.replace('+',''));const start=performance.now(),duration=900;const tick=now=>{const p=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-p,3);el.textContent=prefix+fmt(Math.round(target*ease));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)})}),{root:story,threshold:.55});
 slides.forEach(el=>observer.observe(el));slides[0]?.classList.add('active');
}
fetch('data.json').then(r=>{if(!r.ok)throw Error('data.json konnte nicht geladen werden');return r.json()}).then(render).catch(error=>{story.innerHTML='<section class="slide"><div class="inner"><div class="eyebrow">MKC WRAPPED</div><h1 class="headline">OH NO.</h1><p class="subline">'+safe(error.message)+'</p></div></section>'});
})();