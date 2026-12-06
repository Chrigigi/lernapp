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
    answer(mod,sub,ok){ try{ const o=load(), d=today(o); const m=d.ans[mod]||(d.ans[mod]={}); const s=m[sub]||(m[sub]=[0,0]); s[0]++; if(ok) s[1]++; save(o); }catch(e){} },
    // rounds: [{t:Zeitstempel, m:modul, s:unterart, ok, n, g:note}]
    round(mod,sub,ok,n,grade){ try{ const o=load(), d=today(o); d.rounds.push({t:Date.now(),m:mod,s:sub,ok:ok,n:n,g:grade}); save(o); }catch(e){} },
    clear(){ try{ localStorage.removeItem(KEY); }catch(e){} }
  };
})();
