/* Ivan Salvatore Nasti - script condiviso (nessuna dipendenza, nessun cookie) */
(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Vecchi indirizzi della home (#apps, #card...) portano alle nuove pagine */
  if(d.body.dataset.page==='home'&&location.hash){
    var h=location.hash.slice(1),map={apps:'/type-1/#apps',diabete:'/type-1/',card:'/type-1/#card','card-t1d':'/type-1/#card-t1d','card-t2d':'/type-1/#card-t2d',link:'/type-1/#link',siti:'/type-1/#siti',servizi:'/servizi/','chi-sono':'/chi-sono/',contatti:'/contatti/',lavori:'/graphic-design/',studio:'/chi-sono/'};
    var to=map[h]||(/^glyvia-[\w-]+$/.test(h)?'/type-1/#'+h:null);
    if(to){location.replace(to);return}
  }

  /* Bordo dell'intestazione dopo lo scroll (IntersectionObserver, niente listener di scroll) */
  var top=d.querySelector('.top'),sent=d.getElementById('sentinel');
  if(top&&sent&&'IntersectionObserver' in window){new IntersectionObserver(function(e){top.classList.toggle('scrolled',!e[0].isIntersecting)}).observe(sent)}

  /* Menu mobile */
  var mb=d.querySelector('.menu-btn'),mn=d.getElementById('mnav');
  if(mb&&mn){
    var use=mb.querySelector('use');
    function set(open){mb.setAttribute('aria-expanded',open);mn.dataset.open=open;mn.hidden=!open;d.body.style.overflow=open?'hidden':'';
      if(use)use.setAttribute('href','/assets/site/icons.svg#i-'+(open?'close':'menu'));mb.setAttribute('aria-label',open?'Chiudi il menu':'Apri il menu')}
    mb.addEventListener('click',function(){set(mb.getAttribute('aria-expanded')!=='true')});
    mn.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){set(false);mb.focus()}});
    matchMedia('(min-width:1101px)').addEventListener('change',function(m){if(m.matches)set(false)});
  }

  /* Comparsa discreta delle sezioni */
  var rv=[].slice.call(d.querySelectorAll('.reveal'));
  if(rv.length){
    if(reduce||!('IntersectionObserver' in window)){rv.forEach(function(n){n.classList.add('in')})}
    else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});rv.forEach(function(n){io.observe(n)});
      setTimeout(function(){rv.forEach(function(n){n.classList.add('in')})},4000)}
  }

  /* Striscia dei reel: si muove da sola, si ferma al passaggio, ferma se riduci le animazioni */
  d.querySelectorAll('.reels[data-auto]').forEach(function(r){
    if(reduce)return;
    var tr=r.querySelector('.reels-track');if(!tr)return;
    [].slice.call(tr.children).forEach(function(li){var c=li.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1});tr.appendChild(c)});
    r.style.setProperty('--dur',(tr.children.length*4)+'s');r.classList.add('auto');
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){tr.style.animationPlayState=e[0].isIntersecting?'':'paused'}).observe(r);
  });

  /* Anteprime animate: MP4 caricati e avviati solo quando sono visibili */
  var clips=[].slice.call(d.querySelectorAll('.clip[data-src]'));
  if(clips.length&&!reduce&&'IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){
      var li=e.target,v=li._v;
      if(e.isIntersecting){
        if(!v){v=d.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';
          v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true;
          v.setAttribute('controlslist','nodownload noremoteplayback');
          v.addEventListener('contextmenu',function(ev){ev.preventDefault()});
          v.addEventListener('playing',function(){var im=li.querySelector('img');if(im)im.style.visibility='hidden'},{once:true});
          v.src=li.dataset.src;li.querySelector('.clipbox').appendChild(v);li._v=v}
        v.play().catch(function(){});
      }else if(v){v.pause()}
    })},{threshold:.35});
    clips.forEach(function(c){cio.observe(c)});
  }

  /* Immagini che non caricano: si nasconde il riquadro invece di mostrare un'icona rotta */
  d.querySelectorAll('img[data-hide-on-error]').forEach(function(im){
    function off(){im.remove()}
    if(im.complete&&im.naturalWidth===0)off();else im.addEventListener('error',off,{once:true});
  });

  /* Anno nel piè di pagina */
  d.querySelectorAll('[data-year]').forEach(function(n){n.textContent=new Date().getFullYear()});
})();
