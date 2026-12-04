(()=>{'use strict';
const story=document.getElementById('story');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>new Intl.NumberFormat('de-DE').format(n);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors=[['#d2ff43','210,255,67'],['#b69aff','182,154,255'],['#ff6e9e','255,110,158'],['#6be8d5','107,232,213'],['#ffbd59','255,189,89'],['#b69aff','182,154,255'],['#d2ff43','210,255,67'],['#ff6e9e','255,110,158']];
const slide=(i,eyebrow,content,cls='')=>{const [tone,rgb]=colors[i%colors.length];return '<section class="slide '+cls+'" style="--tone:'+tone+';--tone-rgb:'+rgb+'"><div class="inner"><div class="eyebrow reveal">'+safe(eyebrow)+'</div>'+content+'</div></section>'};
const h=(a,b='')=>'<h2 class="headline reveal delay-1">'+a+(b?'<br><span class="accent">'+b+'</span>':'')+'</h2>';
const stat=(value,label,caption='')=>'<div class="stat-number count reveal delay-2" data-value="'+safe(value)+'">'+safe(value)+'</div><div class="stat-label reveal delay-3">'+safe(label)+'</div>'+(caption?'<p class="stat-caption reveal delay-3">'+safe(caption)+'</p>':'');
const metric=(i,eyebrow,title,value,label,caption='')=>slide(i,eyebrow,h(title),stat(value,label,caption),'stat-slide');
function render(data){
 if(!data?.stats)throw Error('Die Statistiken in data.json fehlen.');
 const s=data.stats,required=['newspapers','membersStart','newMembers','membersNow','events','competitions','jjpPlacement','socialPosts','merchItems','editorialPieces','designProjects'];
 if(required.some(k=>s[k]===undefined||s[k]===null))throw Error('In data.json fehlen benötigte Kennzahlen.');
 const pages=[
 slide(0,'MKC · JAHRESRÜCKBLICK 2026','<div class="hero-mark reveal delay-1">M</div>'+h('UNSER JAHR.','UNSER WRAPPED.')+'<p class="subline reveal delay-2">'+safe(data.tagline)+'</p>','hero'),
 metric(1,'GEMEINSCHAFT','So viele waren wir am Anfang.',s.membersStart,'MITGLIEDER ZU JAHRESBEGINN'),
 metric(2,'NEUE GESICHTER','Und wir sind weiter gewachsen.','+'+fmt(s.newMembers),'NEUE MITGLIEDER'),
 metric(3,'HEUTE','Mittlerweile sind wir eine größere Runde.',s.membersNow,'MITGLIEDER HEUTE'),
 metric(0,'AUSGABE','Eine Menge Papier. Noch mehr Geschichten.',s.newspapers,'ZEITUNGEN GEDRUCKT'),
 metric(4,'REDAKTION','Geschichten, die es auf die Seite geschafft haben.',s.editorialPieces,'REDAKTIONELLE BEITRÄGE'),
 metric(5,'GESTALTUNG','Aus Ideen wurde ein fertiges Layout.',s.designProjects,'DESIGNPROJEKTE'),
 metric(6,'SOCIAL MEDIA','Auch online war einiges los.',s.socialPosts,'SOCIAL-MEDIA-POSTS'),
 metric(7,'UNTERWEGS','Wir haben Menschen zusammengebracht.',s.events,'VERANSTALTUNGEN'),
 metric(1,'AUF DEM PRÜFSTAND','Wir haben uns der Herausforderung gestellt.',s.competitions,'WETTBEWERBE'),
 metric(2,'MERCH','Ein Stück MKC zum Mitnehmen.',s.merchItems,'MERCH-ITEMS'),
 slide(5,'EIN BESONDERER MOMENT','<div class="jjp reveal delay-1">'+safe(s.jjpPlacement)+'</div><div class="jjp-label reveal delay-2">JJP · PLATZIERUNG</div><p class="subline reveal delay-3">Ein Ergebnis, das bleibt.</p>'),
 slide(6,'WAS BLEIBT','<h2 class="headline reveal delay-1">MEHR ALS<br><span class="accent">ZAHLEN.</span></h2><div class="moment-list reveal delay-2">'+(data.highlights||[]).map(x=>'<span class="moment">'+safe(x.title)+'</span>').join('')+'</div>'),
 slide(7,'BIS ZUM NÄCHSTEN JAHR',h('DAS NÄCHSTE','KAPITEL WARTET.')+'<p class="subline reveal delay-2">'+safe(data.closing)+'</p>','closing')
 ];
 story.innerHTML=pages.join('');
 const slides=[...story.querySelectorAll('.slide')];
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  entry.target.classList.add('active');
  entry.target.querySelectorAll('.count[data-value]').forEach(el=>{
   if(el.dataset.done)return;
   el.dataset.done='1';
   const raw=el.dataset.value;
   if(!/^\+?\d+$/.test(raw)||reduced)return;
   const prefix=raw.startsWith('+')?'+':'';
   const target=Number(raw.replace('+',''));
   const start=performance.now(),duration=850;
   const tick=now=>{const p=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-p,3);el.textContent=prefix+fmt(Math.round(target*ease));if(p<1)requestAnimationFrame(tick)};
   requestAnimationFrame(tick);
  });
 }),{root:story,threshold:.55});
 slides.forEach(el=>observer.observe(el));slides[0]?.classList.add('active');
}
fetch('data.json').then(r=>{if(!r.ok)throw Error('data.json konnte nicht geladen werden');return r.json()}).then(render).catch(error=>{story.innerHTML='<section class="slide"><div class="inner"><div class="eyebrow">MKC WRAPPED</div><h1 class="headline">OH NO.</h1><p class="subline">'+safe(error.message)+'</p></div></section>'});
})();