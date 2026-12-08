// Kachel-Register und Klassen-Einstellungen (localStorage 'lern_cfg_v1', wird von der Sicherung mit erfasst).
// Neue Module: unten in TILES eintragen – sie erscheinen sofort auf der Startseite und in den Einstellungen.
(function(){
  const KEY='lern_cfg_v1';
  const KLASSEN=[1,2,3,4,5,6,7,8,9];
  const TILES=[
    {id:'einmaleins',     icon:'✖️', name:'1×1',                   sub:'Mal & Geteilt rechnen', href:'einmaleins/',     grad:'t1'},
    {id:'verben',         icon:'📚', name:'Unregelmässige Verben', sub:'Karteikarten',          href:'verben/',         grad:'t2'},
    {id:'formen-koerper', icon:'🔷', name:'Formen & Körper',       sub:'Geometrie',             href:'formen-koerper/', grad:'t4'}
  ];
  // Zustand: { klasse:'alle'|1..9, hide:{ kachelId:[Klassen, in denen die Kachel AUS ist] } }
  // Standard: alles sichtbar. Neue Kacheln sind dadurch automatisch für alle Klassen sichtbar.
  function load(){
    try{
      const o=JSON.parse(localStorage.getItem(KEY)||'null');
      if(o&&typeof o==='object'){
        const hide={}; if(o.hide&&typeof o.hide==='object') Object.keys(o.hide).forEach(k=>{ if(Array.isArray(o.hide[k])) hide[k]=o.hide[k].filter(n=>KLASSEN.indexOf(n)>=0); });
        const k=KLASSEN.indexOf(o.klasse)>=0?o.klasse:'alle';
        return {klasse:k,hide};
      }
    }catch(e){}
    return {klasse:'alle',hide:{}};
  }
  function save(c){ try{ localStorage.setItem(KEY,JSON.stringify(c)); }catch(e){} }
  function visible(c,id,klasse){ return klasse==='alle' || (c.hide[id]||[]).indexOf(klasse)<0; }
  window.LernTiles={
    TILES, KLASSEN, load, visible,
    visibleTiles(c){ c=c||load(); return TILES.filter(t=>visible(c,t.id,c.klasse)); },
    setKlasse(k){ const c=load(); c.klasse=(k==='alle')?'alle':Number(k); save(c); },
    // Kachel für eine Klasse ein-/ausschalten
    toggle(id,k){ const c=load(); const a=c.hide[id]||[]; const i=a.indexOf(k); if(i>=0) a.splice(i,1); else a.push(k); c.hide[id]=a; save(c); },
    setAll(id,on){ const c=load(); c.hide[id]=on?[]:KLASSEN.slice(); save(c); }
  };
})();
