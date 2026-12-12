// Kachel-Register und Klassen-Einstellungen (localStorage 'lern_cfg_v1', wird von der Sicherung mit erfasst).
// Neue Module: unten in TILES eintragen – sie erscheinen sofort auf der Startseite und in den Einstellungen.
(function(){
  const KEY='lern_cfg_v1';
  const KLASSEN=[1,2,3,4,5,6,7,8,9];
  // klassen = Vorschlag, für welche Klassen eine Kachel anfangs eingeschaltet ist (in den Einstellungen änderbar).
  // Das ist KEIN geprüfter Lehrplan, sondern nur eine Startannahme.
  const R=(a,b)=>{ const r=[]; for(let i=a;i<=b;i++) r.push(i); return r; };
  const TILES=[
    {id:'einmaleins',     icon:'✖️', name:'1×1',                   sub:'Mal & Geteilt rechnen', href:'einmaleins/',     grad:'t1', klassen:R(2,6)},
    {id:'verben',         icon:'📚', name:'Unregelmässige Verben', sub:'Karteikarten',          href:'verben/',         grad:'t2', klassen:R(3,9), group:'deutsch'},
    {id:'konjugation',    icon:'✍️', name:'Verben konjugieren',    sub:'Präsens & Präteritum',  href:'konjugation/',    grad:'t5', klassen:R(3,9), group:'deutsch'},
    {id:'verben-markieren', icon:'🔍', name:'Verben erkennen',     sub:'Im Text markieren',     href:'verben-markieren/', grad:'t7', klassen:R(3,9), group:'deutsch'},
    {id:'formen-koerper', icon:'🔷', name:'Formen & Körper',       sub:'Geometrie',             href:'formen-koerper/', grad:'t4', klassen:R(1,4)}
  ];
  // Gruppen: Kacheln mit group erscheinen auf der Startseite gesammelt unter einer Gruppenkachel (eigene Unterseite).
  const GROUPS=[{id:'deutsch', icon:'📖', name:'Deutsch', sub:'Verben & mehr', href:'deutsch/', grad:'t6'}];
  // Zustand: { klasse:'alle'|1..9, sel:{ kachelId:[Klassen, in denen die Kachel EIN ist] } }
  // Ohne eigenen Eintrag in sel gilt der Vorschlag (klassen) der Kachel. «Alle Klassen» zeigt immer alles.
  const tileOf=id=>TILES.find(t=>t.id===id);
  function load(){
    try{
      const o=JSON.parse(localStorage.getItem(KEY)||'null');
      if(o&&typeof o==='object'){
        const sel={}; if(o.sel&&typeof o.sel==='object') Object.keys(o.sel).forEach(k=>{ if(Array.isArray(o.sel[k])) sel[k]=o.sel[k].filter(n=>KLASSEN.indexOf(n)>=0); });
        const k=KLASSEN.indexOf(o.klasse)>=0?o.klasse:'alle';
        return {klasse:k,sel};
      }
    }catch(e){}
    return {klasse:'alle',sel:{}};
  }
  function save(c){ try{ localStorage.setItem(KEY,JSON.stringify(c)); }catch(e){} }
  function classes(c,id){ if(c.sel[id]) return c.sel[id]; const t=tileOf(id); return t?t.klassen:KLASSEN; }
  function visible(c,id,klasse){ return klasse==='alle' || classes(c,id).indexOf(klasse)>=0; }
  window.LernTiles={
    TILES, GROUPS, KLASSEN, load, visible, classes,
    visibleTiles(c){ c=c||load(); return TILES.filter(t=>visible(c,t.id,c.klasse)); },
    // Startseite: Kacheln ohne Gruppe + Gruppenkacheln, die mindestens eine sichtbare Kachel enthalten (in Reihenfolge des ersten Auftretens)
    visibleTop(c){ c=c||load(); const out=[], seen={};
      TILES.forEach(t=>{ if(!visible(c,t.id,c.klasse)) return;
        if(!t.group) out.push(t); else if(!seen[t.group]){ seen[t.group]=1; const g=GROUPS.find(x=>x.id===t.group); if(g) out.push(g); else out.push(t); } });
      return out; },
    visibleIn(group,c){ c=c||load(); return TILES.filter(t=>t.group===group&&visible(c,t.id,c.klasse)); },
    groupOf(id){ return GROUPS.find(g=>g.id===id); },
    setKlasse(k){ const c=load(); c.klasse=(k==='alle')?'alle':Number(k); save(c); },
    // Kachel für eine Klasse ein-/ausschalten
    toggle(id,k){ const c=load(); const a=classes(c,id).slice(); const i=a.indexOf(k); if(i>=0) a.splice(i,1); else a.push(k); c.sel[id]=a; save(c); },
    setAll(id,on){ const c=load(); c.sel[id]=on?KLASSEN.slice():[]; save(c); },
    reset(id){ const c=load(); delete c.sel[id]; save(c); }
  };
})();
