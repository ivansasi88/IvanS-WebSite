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


  /* ---------- Animazioni ---------- */
  if(!reduce){
    /* barra di avanzamento della pagina */
    if(window.CSS&&CSS.supports&&CSS.supports('animation-timeline:scroll()')){var pb=d.createElement('div');pb.className='progress';pb.setAttribute('aria-hidden','true');d.body.appendChild(pb)}
    /* titolo della home: le parole salgono una alla volta */
    var h1=d.querySelector('.hero h1');
    if(h1&&!h1.dataset.split){
      var words=h1.textContent.trim().split(/\s+/);h1.setAttribute('aria-label',h1.textContent.trim());
      h1.innerHTML=words.map(function(w,i){return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w.replace(/</g,'&lt;')+'</span></span>'}).join(' ');
      h1.classList.remove('rise');h1.classList.add('words');h1.dataset.split='1';
    }
    /* elementi delle liste che entrano in sequenza */
    d.querySelectorAll('.mosaic,.price-list,.tiers,.steps').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.setProperty('--k',i)})});
    /* foto: leggero movimento che segue il puntatore */
    var ph=d.querySelector('.hero-photo img'),hero=d.querySelector('.hero');
    if(ph&&hero&&matchMedia('(pointer:fine)').matches){
      hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.setProperty('--px',(-x*14).toFixed(1)+'px');ph.style.setProperty('--py',(-y*10).toFixed(1)+'px')});
      hero.addEventListener('pointerleave',function(){ph.style.setProperty('--px','0px');ph.style.setProperty('--py','0px')});
    }
    /* pulsanti principali leggermente "magnetici" */
    if(matchMedia('(pointer:fine)').matches)d.querySelectorAll('.hero .btn,.cta .btn-p').forEach(function(b){
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.25).toFixed(1)+'px)'});
      b.addEventListener('pointerleave',function(){b.style.transform=''});
    });
    /* polvere luminosa nella hero, color champagne come la montatura degli occhiali */
    if(hero&&d.body.dataset.page==='home'){
      var cv=d.createElement('canvas');cv.className='hero-fx';cv.setAttribute('aria-hidden','true');hero.insertBefore(cv,hero.firstChild);
      var ctx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),P=[],run=false,mx=-1e4,my=-1e4,trail=[];
      var light=matchMedia('(prefers-color-scheme: light)');
      function col(a){return light.matches?'rgba(142,116,98,'+a+')':'rgba(201,174,152,'+a+')'}
      function size(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
        var n=Math.round(Math.min(90,W*H/14000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,vx:(Math.random()-.5)*.15,vy:-(Math.random()*.25+.05),a:Math.random()*.5+.15,t:Math.random()*6.28})}
      size();if(window.ResizeObserver)new ResizeObserver(size).observe(hero);
      hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;trail.push({x:mx,y:my,l:1});if(trail.length>26)trail.shift()});
      hero.addEventListener('pointerleave',function(){mx=my=-1e4});
      function frame(){if(!run)return;ctx.clearRect(0,0,W,H);
        for(var i=0;i<P.length;i++){var p=P[i];p.t+=.01;p.x+=p.vx+Math.sin(p.t)*.08;p.y+=p.vy;
          var dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy;if(dd<12000){var f=(12000-dd)/12000*.6;p.x+=dx/Math.sqrt(dd+1)*f;p.y+=dy/Math.sqrt(dd+1)*f}
          if(p.y<-5){p.y=H+5;p.x=Math.random()*W}if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;
          ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle=col(p.a*(.6+.4*Math.sin(p.t*2)));ctx.fill()}
        for(var k=trail.length-1;k>=0;k--){var q=trail[k];q.l-=.045;if(q.l<=0){trail.splice(k,1);continue}
          ctx.beginPath();ctx.arc(q.x,q.y,3*q.l+.5,0,6.283);ctx.fillStyle=col(.22*q.l);ctx.fill()}
        requestAnimationFrame(frame)}
      new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(frame)}else if(!v)run=false}).observe(hero);
      d.addEventListener('visibilitychange',function(){if(d.hidden)run=false;else if(hero.getBoundingClientRect().bottom>0&&!run){run=true;requestAnimationFrame(frame)}});
    }
  }

  /* Anno nel piè di pagina */
  d.querySelectorAll('[data-year]').forEach(function(n){n.textContent=new Date().getFullYear()});
})();
