


/* ---- Card delle app: generate da downloads/manifest.json (aggiornato da GitHub Actions) ---- */
(function(){
  const box=document.getElementById('appsBox');
  const inApp=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|Snapchat|Threads/i.test(navigator.userAgent);

  /* Fatti verificati leggendo gli APK (manifest Android e firma). Aggiornali quando cambia una versione:
     offlineFrom = prima versione senza permesso INTERNET; hidePrevBelow = versioni piu' vecchie con firma diversa,
     non installabili sopra quelle nuove, quindi non vengono proposte come "precedente". */
  const APP_EXTRA={
    'glyvia-emergency':{minAndroid:'8.0',offlineFrom:'0',hidePrevBelow:'2.0.9',
      permissions:'Chiamate telefoniche.',
      notice:'Se hai installato la 2.0.6 o una versione precedente, Android non permette di aggiornare perché la firma è cambiata. Annota i dati della scheda, disinstalla la vecchia app e installa l\'ultima versione.'},
    'glyvia-stock':{minAndroid:'8.0',offlineFrom:'1.6.1',
      permissions:'Fotocamera, notifiche, avvio al riavvio del telefono, servizio in primo piano e sblocco biometrico.'},
    'glyvia-diary':{minAndroid:'8.0',
      permissions:'Internet, notifiche, sblocco biometrico, sveglie esatte, avvio al riavvio del telefono, servizio in primo piano e lettura dei dati salute da Health Connect (solo se li abiliti).'},
    'glyvia-follow':{minAndroid:'8.0',
      permissions:'Internet, fotocamera (per leggere il QR di collegamento) e notifiche.'}
  };

  function h(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
  function ico(id){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','ico');s.setAttribute('aria-hidden','true');const u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','/assets/site/icons.svg#i-'+id);s.appendChild(u);return s}
  function safePath(p){return typeof p==='string'&&/^(downloads|assets)\//.test(p)&&!p.includes('..')&&!/[:\\]/.test(p)?'/'+encodeURI(p):null}
  function size(b){return b<1e6?Math.max(1,Math.round(b/1e3))+' KB':(b/1e6).toFixed(1).replace('.',',')+' MB'}
  function vcmp(a,b){const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<4;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d<0?-1:1}return 0}
  function fdate(s){const d=new Date(s+'T00:00:00');return isNaN(d)?'':d.toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'})}
  function rgb(hex){const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex||'');if(!m)return '164,91,255';let s=m[1];if(s.length===3)s=s.split('').map(c=>c+c).join('');return parseInt(s.slice(0,2),16)+','+parseInt(s.slice(2,4),16)+','+parseInt(s.slice(4,6),16)}
  const toastEl=document.createElement('div');toastEl.setAttribute('role','status');toastEl.setAttribute('aria-live','polite');
  toastEl.className='toast';
  document.body.appendChild(toastEl);let tt;
  function showToast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),1600)}
  function copyText(t,msg){
    const done=()=>showToast(msg||'SHA-256 copiato');
    function legacy(){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){showToast('Copia non riuscita')}a.remove()}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,legacy)}else legacy();
  }
  function dlLink(v,cls,label){
    const href=safePath(v.file);
    if(!href){const s=h('span','btn '+cls,'Presto');s.setAttribute('aria-disabled','true');s.style.opacity='.5';return s}
    const a=h('a','btn '+cls);a.href=href;a.setAttribute('download','');a.append(ico('download'),document.createTextNode(label));return a;
  }

  function card(app){
    const x=APP_EXTRA[app.slug]||{};
    const vs=Array.isArray(app.versions)?app.versions:[];
    const cur=vs[0];
    let prev=vs[1];
    if(prev&&x.hidePrevBelow&&vcmp(prev.version,x.hidePrevBelow)<0)prev=null;
    const tile=h('div','feat app tabpanel');

    const body=h('div','feat-body');
    body.append(h('h3','tile-title',app.title),h('p','tile-sub',app.description||''));

    const meta=h('ul','meta');
    if(cur){
      const li=(t,c)=>meta.appendChild(h('li','pill'+(c?' '+c:''),t));
      li('Versione '+cur.version,'solid');
      if(cur.size)li(size(cur.size));
      if(x.minAndroid)li('Android '+x.minAndroid+'+');
      if(x.offlineFrom!=null&&vcmp(cur.version,x.offlineFrom)>=0)li('Offline');
    }else{meta.appendChild(h('li','pill','In arrivo'))}
    body.appendChild(meta);

    if(x.notice){const n=h('p','notice');n.appendChild(ico('warning'));n.appendChild(h('span',null,x.notice));body.appendChild(n)}

    if(cur){
      body.appendChild(dlLink(cur,'btn-paper','Scarica'));
      if(inApp)body.appendChild(h('p','note','Se il download non parte, apri questa pagina nel browser (Chrome).'));
    }else{
      const s=h('span','btn btn-paper','Presto');s.setAttribute('aria-disabled','true');s.style.opacity='.5';body.appendChild(s);
    }

    const withHash=vs.filter(v=>/^[0-9a-f]{64}$/i.test(v.sha256||''));
    if(prev||withHash.length||x.permissions||(cur&&cur.date)){
      const det=document.createElement('details');
      det.appendChild(h('summary',null,'Versioni, permessi e verifica'));
      if(cur&&cur.date&&fdate(cur.date))det.appendChild(h('p','hint','Versione '+cur.version+' pubblicata il '+fdate(cur.date)+'.'));
      if(x.permissions){const p=h('p','hint');p.append(h('b',null,'Permessi richiesti. '),document.createTextNode(x.permissions));det.appendChild(p)}
      if(prev){
        const pr=h('div','prevrow'),pi=h('div');
        pi.appendChild(h('b',null,'Versione precedente '+prev.version));
        pi.appendChild(h('small',null,size(prev.size)));
        pr.append(pi,dlLink(prev,'btn-ghost','Scarica'));det.appendChild(pr);
      }
      if(withHash.length){
        const hs=h('div','hashes');hs.appendChild(h('p',null,'Verifica integrità (SHA-256)'));
        withHash.forEach(v=>{
          const r=h('div','hash'),c=h('code',null,v.sha256.slice(0,12)+'…'+v.sha256.slice(-8)),b=h('button','copy','Copia');
          c.title=v.sha256;b.type='button';b.setAttribute('aria-label','Copia SHA-256 della versione '+v.version);
          b.addEventListener('click',()=>copyText(v.sha256));
          r.append(h('span',null,'v'+v.version),c,b);hs.appendChild(r);
        });
        det.appendChild(hs);
      }
      body.appendChild(det);
    }

    const art=h('div','feat-art'),fr=h('div','frame'),icon=safePath(app.icon);
    const ph=()=>h('div','appicon-ph',(app.title||'?').trim().charAt(0).toUpperCase());
    if(icon){const im=h('img');im.alt='';im.width=86;im.height=86;im.onerror=()=>im.replaceWith(ph());im.src=icon;fr.appendChild(im)}else fr.appendChild(ph());
    art.appendChild(fr);
    tile.append(body,art);
    return tile;
  }

  function build(apps){
    const wrap=h('div','apptabs'),bar=h('div','tabbar'),tabs=[],panels=[];
    bar.setAttribute('role','tablist');bar.setAttribute('aria-label','App disponibili');
    const slugs=apps.map((a,i)=>/^[\w-]+$/.test(a.slug)?a.slug:'app'+i);
    function select(i,focus,hash){
      tabs.forEach((t,k)=>{const on=k===i;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;panels[k].hidden=!on});
      const t=tabs[i];bar.scrollTo({left:Math.max(0,t.offsetLeft-12),behavior:'smooth'});
      if(focus)t.focus();
      if(hash){try{history.replaceState(null,'','#'+slugs[i])}catch(e){}}
    }
    apps.forEach((a,i)=>{
      const p=card(a);p.id=slugs[i];p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','tab-'+slugs[i]);
      const t=h('button','tab');t.type='button';t.id='tab-'+slugs[i];t.setAttribute('role','tab');t.setAttribute('aria-controls',slugs[i]);
      const ic=h('span','tab-i'),src=safePath(a.icon),ini=(a.title||'?').trim().charAt(0).toUpperCase();
      if(src){const im=h('img');im.alt='';im.width=40;im.height=40;im.onerror=()=>{im.remove();ic.textContent=ini};im.src=src;ic.appendChild(im)}else ic.textContent=ini;
      const v=Array.isArray(a.versions)&&a.versions[0];
      const tx=h('span','tab-t');tx.append(h('b',null,a.title),h('small',null,v?'Versione '+v.version:'In arrivo'));
      t.append(ic,tx);
      t.addEventListener('click',()=>select(i,false,true));
      t.addEventListener('keydown',e=>{const k=e.key,n=tabs.length;let j=null;
        if(k==='ArrowRight')j=(i+1)%n;else if(k==='ArrowLeft')j=(i-1+n)%n;else if(k==='Home')j=0;else if(k==='End')j=n-1;
        if(j!==null){e.preventDefault();select(j,true,true)}});
      tabs.push(t);panels.push(p);bar.appendChild(t);
    });
    wrap.append(bar,...panels);
    const fade=()=>bar.classList.toggle('more',bar.scrollLeft+bar.clientWidth<bar.scrollWidth-4);
    bar.addEventListener('scroll',fade,{passive:true});window.addEventListener('resize',fade);requestAnimationFrame(fade);
    const dd=document.getElementById('dd-apps');
    if(dd){const sep=dd.querySelector('.sep');
      apps.forEach((a,i)=>{
        const li=document.createElement('li'),l=h('a');l.href='#'+slugs[i];
        const ic=h('span','ddi'),src=safePath(a.icon),ini=(a.title||'?').trim().charAt(0).toUpperCase();
        if(src){const im=h('img');im.alt='';im.width=26;im.height=26;im.onerror=()=>{im.remove();ic.textContent=ini};im.src=src;ic.appendChild(im)}else ic.textContent=ini;
        const v=Array.isArray(a.versions)&&a.versions[0];
        l.append(ic,document.createTextNode(a.title||''));if(v)l.appendChild(h('small',null,'v'+v.version));
        l.addEventListener('click',e=>{e.preventDefault();select(i,false,true);wrap.scrollIntoView({behavior:'smooth',block:'start'});window.__closeMenus&&window.__closeMenus()});
        li.appendChild(l);dd.insertBefore(li,sep);
      });
    }
    const want=location.hash.slice(1),w=slugs.indexOf(want);
    select(w>=0?w:0);
    window.addEventListener('hashchange',()=>{const k=slugs.indexOf(location.hash.slice(1));if(k>=0)select(k)});
    if(w>=0)setTimeout(()=>wrap.scrollIntoView({block:'start'}),0);
    return wrap;
  }

  function fail(){
    const m=h('div','app-msg');
    m.append(document.createTextNode('Download momentaneamente non disponibili. '));const tg=h('a',null,'Scrivimi su Telegram');tg.href='https://t.me/ivansasi';tg.rel='noopener';tg.style.textDecoration='underline';m.appendChild(tg);
    const b=h('button',null,'Riprova');b.type='button';b.addEventListener('click',load);m.appendChild(b);
    box.replaceChildren(m);
  }

  function load(){
    const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),10000);
    fetch('/downloads/manifest.json?t='+Date.now(),{cache:'no-store',signal:ctl.signal})
      .then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
      .then(m=>{
        if(!m||!Array.isArray(m.apps))throw new Error('manifest');
        const apps=m.apps.filter(a=>a&&typeof a.slug==='string'&&typeof a.title==='string').sort((a,b)=>(a.order||0)-(b.order||0));
        box.replaceChildren(build(apps));
      })
      .catch(fail)
      .finally(()=>clearTimeout(t));
  }
  if(inApp){const n=document.getElementById('inAppNote');if(n){n.textContent='Sei in un browser interno: se il download non parte, apri la pagina in Chrome. ';const cb=h('button','copy','Copia il link');cb.type='button';cb.addEventListener('click',()=>copyText(location.href,'Link copiato'));n.appendChild(cb)}}
  load();
})();
