// Gemeinsames Lernprotokoll für alle Module (liegt im localStorage dieses Browsers).
// Jedes Modul meldet nur:  LernLog.answer(modul, unterart, richtig)  und  LernLog.round(modul, unterart, ok, anzahl, note)
// Die Lernübersicht liest alles von hier – neue Module müssen dort nur (optional) einen Namen/Farbe bekommen.
(function(){
  const KEY='lern_log_v1', KEEP_DAYS=90;
  const pad=n=>String(n).padStart(2,'0');
  function dayKey(d){ d=d||new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
  function load(){
    try{ const o=JSON.parse(localStorage.getItem(KEY)||'null'); if(o&&o.days&&typeof o.days==='object') return o; }catch(e){}
    return {days:{}};
  }
  function save(o){
    try{
      const limit=dayKey(new Date(Date.now()-KEEP_DAYS*864e5));
      Object.keys(o.days).forEach(k=>{ if(k<limit) delete o.days[k]; });
      localStorage.setItem(KEY,JSON.stringify(o));
    }catch(e){}
  }
  function today(o){ const k=dayKey(); return o.days[k]||(o.days[k]={ans:{},rounds:[]}); }
  window.LernLog={
    dayKey, load,
    // ans: {modul:{unterart:[beantwortet, richtig]}}
    // ok: true/false oder Punkte (1 / 0.5 / 0)
    answer(mod,sub,ok){ try{ const o=load(), d=today(o); const m=d.ans[mod]||(d.ans[mod]={}); const s=m[sub]||(m[sub]=[0,0]); s[0]++; s[1]+= ok===true?1 : ok===false?0 : (Number(ok)||0); save(o); }catch(e){} },
    // rounds: [{t:Zeitstempel, m:modul, s:unterart, ok, n, g:note}]
    round(mod,sub,ok,n,grade){ try{ const o=load(), d=today(o); d.rounds.push({t:Date.now(),m:mod,s:sub,ok:ok,n:n,g:grade}); save(o); }catch(e){} },
    clear(){ try{ localStorage.removeItem(KEY); }catch(e){} },

    // ── Sicherung ──────────────────────────────────────
    // Gesichert werden alle localStorage-Einträge mit diesen Präfixen (neue Module: Präfix hier ergänzen):
    //   dv_ = Verben (Stapel), em_ = 1×1 (Highscores), lern_ = Lernprotokoll
    exportAll(){
      const data={};
      for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(allowed(k)) data[k]=localStorage.getItem(k); }
      return MAGIC+toB64(JSON.stringify({v:1,saved:new Date().toISOString(),data}));
    },
    // prüft einen Sicherungscode, ohne etwas zu verändern → {saved, count} oder {error}
    inspect(code){ const r=parse(code); return r.error?r:{saved:r.saved,count:Object.keys(r.data).length}; },
    // spielt eine Sicherung ein und ersetzt dabei den bisherigen Stand → {ok,count} oder {error}
    importAll(code){
      const r=parse(code); if(r.error) return r;
      try{
        const old=[]; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(allowed(k)) old.push(k); }
        old.forEach(k=>localStorage.removeItem(k));
        Object.keys(r.data).forEach(k=>localStorage.setItem(k,r.data[k]));
      }catch(e){ return {error:'Speichern auf diesem Gerät nicht möglich.'}; }
      return {ok:true,count:Object.keys(r.data).length};
    }
  };

  const PREFIXES=['dv_','em_','lern_'], MAGIC='LERNAPP1:';
  const allowed=k=>typeof k==='string' && PREFIXES.some(p=>k.indexOf(p)===0);
  function toB64(str){
    // UTF-8 → Base64 (Base64, damit iPad-Notizen keine Anführungszeichen „verschönern“)
    const bytes=new TextEncoder().encode(str); let bin='';
    for(let i=0;i<bytes.length;i+=8192) bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
    return btoa(bin);
  }
  function fromB64(b64){ const bin=atob(b64); return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0))); }
  function parse(code){
    const bad={error:'Das ist keine gültige Sicherung. Bitte den ganzen Text einfügen.'};
    try{
      let c=String(code||'').replace(/\s+/g,'');
      const i=c.indexOf(MAGIC); if(i<0) return bad;
      // Text vor dem Code ignorieren; wurde der Code mehrfach eingefügt, zählt nur der erste
      c=c.slice(i); const j=c.indexOf(MAGIC,MAGIC.length); if(j>0) c=c.slice(0,j);
      // unsichtbare/fremde Zeichen (z.B. vom iPad-Einfügen) entfernen, nur Base64-Zeichen behalten
      const b64=c.slice(MAGIC.length).replace(/[^A-Za-z0-9+\/=]/g,'');
      const o=JSON.parse(fromB64(b64));
      if(!o||o.v!==1||!o.data||typeof o.data!=='object') return bad;
      const data={};
      Object.keys(o.data).forEach(k=>{ if(allowed(k)&&typeof o.data[k]==='string'&&o.data[k].length<2e6) data[k]=o.data[k]; });
      return {saved:o.saved,data};
    }catch(e){ return bad; }
  }
})();
